import { test, expect } from '@playwright/test';

test('EPAM client work link is visible after opening Services', async ({ page }) => {
  await page.goto('https://www.epam.com/', { waitUntil: 'domcontentloaded' });

  const servicesMenu = page.getByRole('button', { name: 'Services' });
  if (await servicesMenu.isVisible().catch(() => false)) {
    await servicesMenu.hover();
  } else {
    await page.getByRole('link', { name: 'Services' }).hover();
  }

  await page.getByRole('link', { name: /Explore Our Client Work/i }).click();

  await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
});
