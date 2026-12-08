import { expect, test, type Page } from '@playwright/test';

const languageNavigation = (page: Page) => page.locator('.govuk-language-navigation');

test.describe('Language navigation', () => {
  test('should switch the current page to Welsh and back to English', async ({ page }) => {
    await page.goto('/child-safety?lang=en');

    await expect(languageNavigation(page).locator('[aria-current="true"]')).toHaveText('ENG');
    await expect(languageNavigation(page).getByRole('link', { name: 'CYM' })).toHaveAttribute('href', '?lang=cy');

    await languageNavigation(page).getByRole('link', { name: 'CYM' }).click();

    await expect(page).toHaveURL(/\/child-safety\?lang=cy$/);
    await expect(page.locator('h1')).toHaveText("A yw'r plant erioed wedi bod mewn perygl?");
    await expect(languageNavigation(page).locator('[aria-current="true"]')).toHaveText('CYM');
    await expect(languageNavigation(page).getByRole('link', { name: 'ENG' })).toHaveAttribute('href', '?lang=en');

    await languageNavigation(page).getByRole('link', { name: 'ENG' }).click();

    await expect(page).toHaveURL(/\/child-safety\?lang=en$/);
    await expect(page.locator('h1')).toHaveText('Have the children ever been at risk?');
    await expect(languageNavigation(page).locator('[aria-current="true"]')).toHaveText('ENG');
  });
});
