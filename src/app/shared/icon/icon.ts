import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'whatsapp'
  | 'instagram'
  | 'arrow-right'
  | 'arrow-down'
  | 'pin'
  | 'laptop'
  | 'leaf'
  | 'run'
  | 'sun'
  | 'heart'
  | 'heart-fill'
  | 'calendar'
  | 'plate'
  | 'mail'
  | 'clock'
  | 'chat'
  | 'sparkle';

/** Ícones SVG inline, nítidos (currentColor, tamanho inteiro em px). Sempre decorativos. */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[style.--icon-size.px]': 'size()' },
  styles: `
    :host {
      display: inline-flex;
      width: var(--icon-size, 24px);
      height: var(--icon-size, 24px);
      flex: none;
    }
    svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }
    .line {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `,
  template: `
    @switch (name()) {
      @case ('whatsapp') {
        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
          <path
            d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01Zm-7.01 15.24h-.01a8.23 8.23 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.23.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z"
          />
        </svg>
      }
      @case ('instagram') {
        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
          <path
            d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.67.66 1.34 1.08 2.13 1.38.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z"
          />
        </svg>
      }
      @case ('arrow-right') {
        <svg viewBox="0 0 24 24" focusable="false"><path class="line" d="M4 12h15m-6-6 6 6-6 6" /></svg>
      }
      @case ('arrow-down') {
        <svg viewBox="0 0 24 24" focusable="false"><path class="line" d="M12 4v15m-6-6 6 6 6-6" /></svg>
      }
      @case ('pin') {
        <svg viewBox="0 0 24 24" focusable="false">
          <path class="line" d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21Z" />
          <circle class="line" cx="12" cy="9.5" r="2.5" />
        </svg>
      }
      @case ('laptop') {
        <svg viewBox="0 0 24 24" focusable="false">
          <rect class="line" x="4" y="5" width="16" height="11" rx="1.5" />
          <path class="line" d="M2 19h20M10 8.5l4 2.5-4 2.5v-5Z" />
        </svg>
      }
      @case ('leaf') {
        <svg viewBox="0 0 24 24" focusable="false">
          <path class="line" d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15" />
          <path class="line" d="M5 19c3-4 6-7 10-9" />
        </svg>
      }
      @case ('run') {
        <svg viewBox="0 0 24 24" focusable="false">
          <circle class="line" cx="15" cy="4.5" r="1.8" />
          <path class="line" d="m7 21 3.5-6 3 2.5V22M9 11l3-3.5 3 3 3 1M12 7.5l-1.5 5.5 3 2.5M6 10l3-2.5" />
        </svg>
      }
      @case ('sun') {
        <svg viewBox="0 0 24 24" focusable="false">
          <circle class="line" cx="12" cy="12" r="4" />
          <path class="line" d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
        </svg>
      }
      @case ('heart') {
        <svg viewBox="0 0 24 24" focusable="false">
          <path class="line" d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20Z" />
        </svg>
      }
      @case ('heart-fill') {
        <svg viewBox="0 0 24 24" fill="currentColor" focusable="false">
          <path d="M12 21s-8.5-5.1-8.5-11.4A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 8.5 3c0 6.3-8.5 11.4-8.5 11.4Z" />
        </svg>
      }
      @case ('calendar') {
        <svg viewBox="0 0 24 24" focusable="false">
          <rect class="line" x="3.5" y="5" width="17" height="15" rx="2" />
          <path class="line" d="M3.5 9.5h17M8 3v4M16 3v4M8 13.5h2M14 13.5h2M8 16.5h2" />
        </svg>
      }
      @case ('plate') {
        <svg viewBox="0 0 24 24" focusable="false">
          <circle class="line" cx="12" cy="12" r="8.5" />
          <circle class="line" cx="12" cy="12" r="5" />
          <path class="line" d="M10 10.5c1-1.5 3-1.5 4 0" />
        </svg>
      }
      @case ('mail') {
        <svg viewBox="0 0 24 24" focusable="false">
          <rect class="line" x="3" y="5.5" width="18" height="13" rx="2" />
          <path class="line" d="m3.5 7 8.5 6 8.5-6" />
        </svg>
      }
      @case ('clock') {
        <svg viewBox="0 0 24 24" focusable="false">
          <circle class="line" cx="12" cy="12" r="8.5" />
          <path class="line" d="M12 7.5V12l3 2" />
        </svg>
      }
      @case ('chat') {
        <svg viewBox="0 0 24 24" focusable="false">
          <path class="line" d="M4 18.5V6.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8l-4 2Z" />
          <path class="line" d="M8 9h8M8 12.5h5" />
        </svg>
      }
      @case ('sparkle') {
        <svg viewBox="0 0 24 24" focusable="false">
          <path class="line" d="M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Z" />
        </svg>
      }
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
  readonly size = input(24);
}
