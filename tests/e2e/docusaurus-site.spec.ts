import { test, expect } from '@playwright/test';

test.describe('Docusaurus Site Escalidraw Integration', () => {
  test('renders inline diagram on /docs/intro', async ({ page }) => {
    await page.goto('./docs/intro');

    const container = page.locator('.escalidraw-container');
    await expect(container).toBeVisible();

    const svg = container.locator('svg');
    await expect(svg).toBeVisible();
    await expect(svg).toHaveAttribute('viewBox', /.+/);

    const paths = svg.locator('path');
    await expect(paths.first()).toBeVisible();
    expect(await paths.count()).toBeGreaterThan(0);
  });

  test('renders imported file diagram on /docs/diagrams/file-import', async ({ page }) => {
    await page.goto('./docs/diagrams/file-import');

    const container = page.locator('.escalidraw-container');
    await expect(container).toBeVisible();

    const svg = container.locator('svg');
    await expect(svg).toBeVisible();
    await expect(svg).toHaveAttribute('viewBox', /.+/);

    const paths = svg.locator('path');
    await expect(paths.first()).toBeVisible();
    expect(await paths.count()).toBeGreaterThan(0);
  });

  test('toggles dark mode and preserves diagram visibility', async ({ page }) => {
    await page.goto('./docs/intro');

    const container = page.locator('.escalidraw-container');
    await expect(container).toBeVisible();
    const svg = container.locator('svg');
    await expect(svg).toBeVisible();

    const themeToggle = page.locator('.navbar button[class*="toggleButton"], .navbar button[aria-label*="dark and light"]').first();
    await expect(themeToggle).toBeVisible();

    // Toggle to dark mode
    await themeToggle.click();
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(container).toBeVisible();
    await expect(svg).toBeVisible();

    // Toggle back to light mode
    await themeToggle.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(container).toBeVisible();
    await expect(svg).toBeVisible();
  });

  test('preserves file-imported diagram visibility across color mode toggle', async ({ page }) => {
    await page.goto('./docs/diagrams/file-import');

    const container = page.locator('.escalidraw-container');
    await expect(container).toBeVisible();
    const svg = container.locator('svg');
    await expect(svg).toBeVisible();

    const themeToggle = page.locator('.navbar button[class*="toggleButton"], .navbar button[aria-label*="dark and light"]').first();
    await expect(themeToggle).toBeVisible();

    await themeToggle.click();
    const html = page.locator('html');
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(container).toBeVisible();
    await expect(svg).toBeVisible();

    await themeToggle.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(container).toBeVisible();
    await expect(svg).toBeVisible();
  });

  test('renders complex diagrams and multiple shapes on /docs/diagrams/shapes-and-styles', async ({ page }) => {
    await page.goto('./docs/diagrams/shapes-and-styles');

    const containers = page.locator('.escalidraw-container');
    await expect(containers.first()).toBeVisible();

    const count = await containers.count();
    expect(count).toBeGreaterThanOrEqual(5);

    // Verify SVGs and paths are rendered inside containers
    for (let i = 0; i < count; i++) {
      const container = containers.nth(i);
      const svg = container.locator('svg');
      await expect(svg).toBeVisible();
      await expect(svg).toHaveAttribute('viewBox', /.+/);
      expect(await svg.locator('path').count()).toBeGreaterThan(0);
    }
  });
});
