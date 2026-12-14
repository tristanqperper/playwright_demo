import { expect, test } from '@playwright/test';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

test.describe('UI navigation @ui @regression', () => {
  test('navigates between the home and details pages @ui_navigation', async ({ page }) => {
    const homePageUrl = pathToFileURL(resolve(__dirname, 'fixtures', 'home.html')).href;

    await page.goto(homePageUrl);
    await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible();

    await page.getByRole('link', { name: 'View details' }).click();
    await expect(page).toHaveURL(/details\.html$/);
    await expect(page.getByRole('heading', { name: 'Details' })).toBeVisible();

    await page.getByRole('link', { name: 'Back to home' }).click();
    await expect(page).toHaveURL(/home\.html$/);
    await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible();
  });
});
