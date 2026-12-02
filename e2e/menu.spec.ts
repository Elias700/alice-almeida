import { expect, test, type Page } from '@playwright/test';

const isMobile = (page: Page) => (page.viewportSize()?.width ?? 0) < 992;

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  // espera a hidratação (o botão do menu só reage depois dela)
  await page.waitForFunction(() => (window as unknown as { __aaReady?: boolean }).__aaReady === true);
});

test.describe('menu mobile', () => {
  test.beforeEach(({ page }) => {
    test.skip(!isMobile(page), 'menu mobile só abaixo de 992px');
  });

  test('abre e fecha pelo botão, que nunca some', async ({ page }) => {
    const toggle = page.locator('#menu-toggle');
    const panel = page.locator('#menu-panel');

    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(panel).toBeVisible();
    await expect(panel).toHaveAttribute('role', 'dialog');
    await expect(panel).toHaveAttribute('aria-modal', 'true');
    await expect(page.locator('html')).toHaveClass(/menu-open/);
    // o botão continua visível e clicável acima do painel
    await expect(toggle).toBeVisible();
    await expect(toggle).toContainText('Fechar');
    const hit = await toggle.evaluate((el) => {
      const r = el.getBoundingClientRect();
      const top = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      return !!top && el.contains(top);
    });
    expect(hit).toBe(true);

    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
    await expect(page.locator('html')).not.toHaveClass(/menu-open/);
  });

  test('fecha com Esc e devolve o foco ao botão', async ({ page }) => {
    const toggle = page.locator('#menu-toggle');
    await toggle.click();
    await expect(page.locator('#menu-panel')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(toggle).toBeFocused();
  });

  test('o foco fica preso entre o botão e o painel', async ({ page }) => {
    await page.locator('#menu-toggle').click();
    await expect(page.locator('#menu-panel')).toBeVisible();
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press('Tab');
      const inside = await page.evaluate(() => {
        const a = document.activeElement;
        return !!a && (a.id === 'menu-toggle' || !!document.getElementById('menu-panel')?.contains(a));
      });
      expect(inside).toBe(true);
    }
  });

  test('link fecha o menu e rola até a seção certa', async ({ page }) => {
    await page.locator('#menu-toggle').click();
    await page.locator('#menu-panel').getByRole('link', { name: /Consultas/ }).click();
    await expect(page.locator('#menu-toggle')).toHaveAttribute('aria-expanded', 'false');
    const section = page.locator('#consultas');
    await expect
      .poll(async () => Math.round((await section.boundingBox())?.y ?? 9999), { timeout: 5000 })
      .toBeLessThan(140);
    await expect(section).toBeFocused();
  });

  test('clique fora (no fundo do painel) fecha', async ({ page }) => {
    await page.locator('#menu-toggle').click();
    const panel = page.locator('#menu-panel');
    await expect(panel).toBeVisible();
    await page.waitForTimeout(900); // espera o painel terminar de abrir
    // área vazia à direita do primeiro link
    const link = (await panel.locator('.menu__link').first().boundingBox())!;
    const box = (await panel.boundingBox())!;
    await page.mouse.click(box.width - 16, link.y + link.height / 2);
    await expect(page.locator('#menu-toggle')).toHaveAttribute('aria-expanded', 'false');
  });

  test('redimensionar fecha o menu', async ({ page }) => {
    await page.locator('#menu-toggle').click();
    await expect(page.locator('#menu-panel')).toBeVisible();
    await page.setViewportSize({ width: 430, height: 932 });
    await expect(page.locator('#menu-toggle')).toHaveAttribute('aria-expanded', 'false');
  });

  test('botão flutuante some com o menu aberto', async ({ page }) => {
    await page.evaluate(() => window.scrollTo({ top: window.innerHeight * 1.6, behavior: 'instant' }));
    const fab = page.locator('[data-cta="whatsapp-flutuante"]');
    await expect(fab).toHaveClass(/is-visible/);
    // rolar para cima mostra o header (ele some ao rolar para baixo)
    await page.evaluate(() => window.scrollBy({ top: -120, behavior: 'instant' }));
    await expect(page.locator('#menu-toggle')).toBeInViewport();
    await page.locator('#menu-toggle').click();
    await expect(fab).not.toHaveClass(/is-visible/);
  });
});

test.describe('navegação desktop', () => {
  test.beforeEach(({ page }) => {
    test.skip(isMobile(page), 'só no desktop');
  });

  test('sem botão de menu; âncora rola até a seção e move o foco', async ({ page }) => {
    await expect(page.locator('#menu-toggle')).toBeHidden();
    await page.locator('nav[aria-label="Principal"]').getByRole('link', { name: 'Dúvidas' }).click();
    const section = page.locator('#duvidas');
    await expect
      .poll(async () => Math.round((await section.boundingBox())?.y ?? 9999), { timeout: 6000 })
      .toBeLessThan(160);
    await expect(section).toBeFocused();
  });
});
