import { DOCUMENT, DestroyRef, Injectable, NgZone, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import type { gsap as Gsap } from 'gsap';
import type { ScrollTrigger as ScrollTriggerType } from 'gsap/ScrollTrigger';
import type { SplitText as SplitTextType } from 'gsap/SplitText';
import type Lenis from 'lenis';

export interface AnimLib {
  gsap: typeof Gsap;
  ScrollTrigger: typeof ScrollTriggerType;
  SplitText: typeof SplitTextType;
}

/** Media queries compartilhadas (mesmo breakpoint do clone: 992px). */
export const MQ = {
  /** Desktop com mouse e sem movimento reduzido: pins, tilt, magnético, Lenis. */
  desktop: '(min-width: 992px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
} as const;

/** Condições para gsap.matchMedia(): mobile = movimento permitido e não-desktop. */
export const MM_CONDITIONS = {
  desktop: MQ.desktop,
  reduce: MQ.reduce,
} as const;

export interface MmFlags {
  desktop: boolean;
  reduce: boolean;
}

type Cleanup = void | (() => void);

/**
 * Inicializa GSAP + ScrollTrigger + SplitText + CustomEase e Lenis (só desktop),
 * sempre fora da zona do Angular e só no navegador. As diretivas usam `run()`,
 * que cria um gsap.context() por elemento e chama ctx.revert() ao destruir.
 */
@Injectable({ providedIn: 'root' })
export class ScrollAnimationService {
  private readonly zone = inject(NgZone);
  private readonly doc = inject(DOCUMENT);
  readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private libPromise: Promise<AnimLib> | null = null;
  /** Abre na primeira interação (ou após ~5s ocioso); as diretivas esperam por ele. */
  private openGate!: () => void;
  private readonly gate = new Promise<void>((resolve) => (this.openGate = resolve));
  private revealObserver: IntersectionObserver | null = null;
  private refreshTimer: ReturnType<typeof setTimeout> | null = null;
  lenis: Lenis | null = null;

  matches(query: string): boolean {
    return this.isBrowser && window.matchMedia(query).matches;
  }

  get reducedMotion(): boolean {
    return this.matches(MQ.reduce);
  }

  get isDesktop(): boolean {
    return this.matches(MQ.desktop);
  }

  /** Chamado uma vez pelo App depois da primeira renderização no navegador. */
  init(): void {
    if (!this.isBrowser) return;
    this.zone.runOutsideAngular(() => {
      // GSAP/Lenis carregam na primeira interação (ou depois de ~5s ociosos): não
      // disputam com a hidratação nem com o LCP. O hero anima só com CSS e os
      // reveals de entrada usam IntersectionObserver, então nada espera por isso.
      const events = ['scroll', 'wheel', 'touchstart', 'pointerdown', 'pointermove', 'keydown'] as const;
      let started = false;
      const start = () => {
        if (started) return;
        started = true;
        events.forEach((e) => window.removeEventListener(e, start));
        this.openGate();
        void this.lib().then(() => {
          this.doc.fonts?.ready.then(() => this.refresh());
          if (this.doc.readyState === 'complete') this.refresh();
          else window.addEventListener('load', () => this.refresh(), { once: true });
        });
      };
      events.forEach((e) => window.addEventListener(e, start, { passive: true, once: true }));
      // página aberta já rolada (ex.: link com #secao): começa logo
      if (window.scrollY > 0) start();
      const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
      setTimeout(() => (w.requestIdleCallback ? w.requestIdleCallback(start, { timeout: 1500 }) : start()), 5000);
    });
  }

  lib(): Promise<AnimLib> {
    if (!this.libPromise) this.libPromise = this.load();
    return this.libPromise;
  }

  private async load(): Promise<AnimLib> {
    const [{ gsap }, { ScrollTrigger }, { SplitText }, { CustomEase }] = await Promise.all([
      import('gsap'),
      import('gsap/ScrollTrigger'),
      import('gsap/SplitText'),
      import('gsap/CustomEase'),
    ]);
    gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);

    // Easings do clone, com entradas mais curtas (AGENTS.md §4)
    CustomEase.create('aaOut', '0.25,1,0.5,1');
    CustomEase.create('aaInOut', '0.75,0,0.25,1');
    CustomEase.create('aaIn', '0.5,0,0.75,0');
    gsap.defaults({ ease: 'aaOut', duration: 0.8 });
    ScrollTrigger.config({ ignoreMobileResize: true });

    if (this.isDesktop) {
      const { default: LenisCtor } = await import('lenis');
      const lenis = new LenisCtor({
        duration: 1.05,
        smoothWheel: true,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
      this.lenis = lenis;
    }

    (window as unknown as { __aaAnim?: boolean }).__aaAnim = true;
    return { gsap, ScrollTrigger, SplitText };
  }

  /**
   * Roda uma animação ligada a um elemento. `setup` roda dentro de um gsap.context()
   * escopado ao host; tudo é revertido quando o DestroyRef dispara.
   */
  run(host: HTMLElement, destroyRef: DestroyRef, setup: (lib: AnimLib) => Cleanup): void {
    if (!this.isBrowser) return;
    let destroyed = false;
    let revert: (() => void) | null = null;
    destroyRef.onDestroy(() => {
      destroyed = true;
      revert?.();
    });
    this.zone.runOutsideAngular(() => {
      void this.gate.then(() => this.lib()).then((lib) => {
        if (destroyed) return;
        let cleanup: Cleanup;
        const ctx = lib.gsap.context(() => {
          cleanup = setup(lib);
        }, host);
        revert = () => {
          if (typeof cleanup === 'function') cleanup();
          ctx.revert();
        };
        this.refresh();
      });
    });
  }

  /** Reveal de entrada barato (IntersectionObserver + classe .is-in, transição em CSS). */
  observeReveal(el: Element, destroyRef: DestroyRef): void {
    if (!this.isBrowser) return;
    // sem IO, ou elemento que já ficou para trás (seção hidratada depois de passar): mostra direto
    if (!('IntersectionObserver' in window) || el.getBoundingClientRect().bottom < 0) {
      el.classList.add('is-in');
      return;
    }
    if (!this.revealObserver) {
      this.revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              this.revealObserver?.unobserve(entry.target);
            }
          }
        },
        // ≈ ScrollTrigger start "top 85%"
        { rootMargin: '0px 0px -15% 0px', threshold: 0 },
      );
    }
    this.revealObserver.observe(el);
    destroyRef.onDestroy(() => this.revealObserver?.unobserve(el));
  }

  /** Rola até um elemento compensando o header fixo e move o foco para ele. */
  scrollToElement(target: HTMLElement, focus = true): void {
    if (!this.isBrowser) return;
    // No desktop o Lenis assume a rolagem: se ainda não carregou, espera por ele
    // (criar o Lenis no meio de uma rolagem nativa a interromperia).
    if (this.isDesktop && !this.lenis) {
      this.openGate();
      void this.lib().then(() => this.scrollToElement(target, focus));
      return;
    }
    const header = parseFloat(getComputedStyle(this.doc.documentElement).getPropertyValue('--header-h')) || 80;
    const offset = -(header + 8);
    const done = () => {
      if (!focus) return;
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    };
    if (this.lenis) {
      // O Lenis já soma o scroll-padding-top do <html> (altura do header).
      // Se o layout mudar durante a rolagem (pins sendo criados), corrige o destino uma vez.
      const lenis = this.lenis;
      let retried = false;
      const settle = () => {
        const off = Math.abs(target.getBoundingClientRect().top - (header + 12));
        if (off > 24 && !retried) {
          retried = true;
          lenis.scrollTo(target, { offset: 0, duration: 0.6, onComplete: settle });
          return;
        }
        done();
      };
      lenis.scrollTo(target, { offset: 0, duration: 1.1, onComplete: settle });
    } else {
      const behavior: ScrollBehavior = this.reducedMotion ? 'auto' : 'smooth';
      const go = (b: ScrollBehavior) =>
        window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: b });
      go(behavior);
      // foco imediato não interrompe o scroll suave nativo (preventScroll)
      done();
      // Seções que hidratam no caminho disparam ScrollTrigger.refresh(), que interrompe a
      // rolagem suave nativa. Acompanha por até 3s: se a página parar fora do destino,
      // corrige. Qualquer gesto do visitante cancela a correção.
      const inputs = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
      let cancelled = false;
      const cancel = () => (cancelled = true);
      inputs.forEach((e) => window.addEventListener(e, cancel, { passive: true, once: true }));
      const startedAt = performance.now();
      let lastY = -1;
      const check = () => {
        if (cancelled) return;
        const y = window.scrollY;
        if (y === lastY && Math.abs(target.getBoundingClientRect().top + offset) > 24) go('auto');
        lastY = y;
        if (performance.now() - startedAt < 3000) setTimeout(check, 200);
        else inputs.forEach((e) => window.removeEventListener(e, cancel));
      };
      setTimeout(check, 250);
    }
  }

  stopScroll(): void {
    this.lenis?.stop();
  }

  startScroll(): void {
    this.lenis?.start();
  }

  refresh(): void {
    if (!this.isBrowser || !this.libPromise) return;
    if (this.refreshTimer) clearTimeout(this.refreshTimer);
    this.refreshTimer = setTimeout(() => {
      void this.libPromise?.then(({ ScrollTrigger }) => ScrollTrigger.refresh());
    }, 120);
  }
}
