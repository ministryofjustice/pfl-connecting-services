import { test, expect } from '@playwright/test';

import {
  startJourney,
  selectDomesticAbuseOption,
  selectContactChildArrangementsOption,
  selectAgreeOnChildArrangementsOption,
  selectHelpToAgreeOnChildArrangementsOption,
  selectChildSafetyOption,
  continueFromChildSafetyHelp
} from './fixtures/test-helpers';

test.describe('Parenting Plan', () => {

  test.beforeEach(async ({ page }) => {
    await startJourney(page);
    await selectChildSafetyOption(page, 'No')
    await selectDomesticAbuseOption(page, 'No');
    await selectContactChildArrangementsOption(page, 'I can contact them directly')
    await selectAgreeOnChildArrangementsOption(page, 'Yes, we agree on some or most things')
  });
  
  test('should display the page with correct url and title', async ({ page }) => {
    await expect(page).toHaveURL(/parenting-plan/);
    await expect(page.locator('h1')).toContainText('Explore: Making a parenting plan');
  });

  test('should display "Why this could be right for you" section', async ({ page }) => {

    await expect(page.locator('#main-content h2').first()).toHaveText('Why this could be right for you');
    await expect(page.locator('text=You do not have to go to court or do any official paperwork if you and your ex-partner agree about child arrangements.')).toBeVisible();
  });

  test('should display "Important things to consider" section', async ({ page }) => {

    await expect(page.locator('text=Important things to consider')).toBeVisible();
    await expect(page.locator('text=No court:')).toBeVisible();
    await expect(page.locator('text=No cost:')).toBeVisible();
    await expect(page.locator('text=Easy to review and change:')).toBeVisible();
    await expect(page.locator('text=Make it legally binding:')).toBeVisible();
  });

  test('should display "Next step: Make a plan" section', async ({ page }) => {

    await expect(page.locator('text=Next step: Make a plan')).toBeVisible();
    await expect(page.locator('text=where your children will live')).toBeVisible();
    await expect(page.locator('text=when they spend time with each parent')).toBeVisible();
  });

  test('should display "Other ways to agree" section', async ({ page }) => {

    await expect(page.locator('text=Other ways to agree without going to court')).toBeVisible();
    await expect(page.locator('h3:has-text("Mediation")')).toBeVisible();
  });

  test('should display mediation voucher inset text', async ({ page }) => {
    const insetText = page.locator('.govuk-inset-text');
    await expect(insetText).toBeVisible();
    await expect(insetText).toContainText('voucher worth up to £500');
    const voucherLink = page.locator('#cost-inset-parenting-plan a');
    await expect(voucherLink).toHaveAttribute('href', 'https://www.gov.uk/guidance/family-mediation-voucher-scheme');
  });

  test('should display help and support table with services', async ({ page }) => {

    await expect(page.locator('text=Help and support')).toBeVisible();
    await expect(page.locator('.govuk-summary-list')).toContainText('Advicenow');
    await expect(page.locator('.govuk-summary-list')).toContainText('Cafcass');
    await expect(page.locator('.govuk-summary-list')).toContainText('Cafcass Cymru');
  });

  test('should display related content section', async ({ page }) => {

    const relatedContent = page.locator('.govuk-grid-column-one-third');
    await expect(relatedContent).toContainText('Related content');
    await expect(relatedContent).toContainText('Making child arrangements if you divorce or separate');
    await expect(relatedContent).toContainText('Propose a child arrangements plan');
    await expect(relatedContent).toContainText('Child maintenance');
    await expect(relatedContent).toContainText('Parental rights and responsibilities');
  });

  test('should display Exit this page button', async ({ page }) => {

    await expect(page.locator('text=Exit this page')).toBeVisible();
  });

  test('should display Print this page button', async ({ page }) => {

    await expect(page.locator('button:has-text("Print this page")')).toBeVisible();
  });

  test('should have Advice Now link pointing to correct URL', async ({ page }) => {

    const adviceNowLink = page.locator('a:has-text("Advicenow")');
    await expect(adviceNowLink).toHaveAttribute('href', 'https://www.advicenow.org.uk/get-help/family-and-children/child-arrangements');
  });

  test('should have Cafcass link pointing to correct URL', async ({ page }) => {

    const cafcassLink = page.locator('a:has-text("Children and Family Court Advisory and Support Service (Cafcass)")');
    await expect(cafcassLink).toHaveAttribute('href', 'https://www.cafcass.gov.uk/parent-carer-or-family-member/my-family-involved-private-law-proceedings/resources-help-you-make-arrangements-are-your-childs-best-interests/how-parenting-plan-can-help');
  });

  test('should have Cafcass Cymru link pointing to correct URL', async ({ page }) => {

    const cafcassCymruLink = page.locator('a:has-text("Cafcass Cymru")');
    await expect(cafcassCymruLink).toHaveAttribute('href', 'https://www.gov.wales/parenting-plan-cafcass-cymru');
  });

  test('should have related content links pointing to correct URLs', async ({ page }) => {

    const makingArrangementsLink = page.locator('a:has-text("Making child arrangements if you divorce or separate")');
    await expect(makingArrangementsLink).toHaveAttribute('href', 'https://www.gov.uk/looking-after-children-divorce');

    const proposeAPlanLink = page.locator('.govuk-grid-column-one-third a:has-text("Propose a child arrangements plan")');
    await expect(proposeAPlanLink).toHaveAttribute('href', 'https://www.gov.uk/looking-after-children-divorce/make-child-arrangements-plan');

    const childMaintenanceLink = page.locator('a:has-text("Child maintenance")');
    await expect(childMaintenanceLink).toHaveAttribute('href', 'https://www.gov.uk/child-maintenance-service');

    const parentalRightsLink = page.locator('a:has-text("Parental rights and responsibilities")');
    await expect(parentalRightsLink).toHaveAttribute('href', 'https://www.gov.uk/parental-rights-responsibilities');
  });

  test('should have mediation link pointing to internal mediation page', async ({ page }) => {

    const mediationLink = page.locator('a:has-text("Explore: Mediation")');
    await expect(mediationLink).toHaveAttribute('href', '/mediation');
  });
});

test.describe('Parenting Plan, Conditional Warning messages', () => {
  test('should display warning text when accessed directly', async ({ page }) => {
    await page.goto('/parenting-plan');

    await expect(page.locator('h1')).toHaveText('Explore: Making a parenting plan');
    await expect(page.locator('.govuk-warning-text')).toBeVisible();
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'It may not be appropriate for you to make child arrangements directly',
    );
  });

  test('should display warning text on parenting plan, when user selected "Yes" for domestic abuse', async ({ page }) => {
    await startJourney(page);
    await selectChildSafetyOption(page, 'No');

    // Domestic abuse question - select Yes
    await selectDomesticAbuseOption(page, 'Yes');

    await page.getByRole('button', { name: 'Continue' }).click();
    await selectContactChildArrangementsOption(page, 'I can contact them directly')
    await selectAgreeOnChildArrangementsOption(page, 'Yes, we agree on some or most things')

    // Should be on parenting plan page with warning text visible
    await expect(page.locator('h1')).toHaveText('Explore: Making a parenting plan');
    await expect(page.locator('.govuk-warning-text')).toBeVisible();
    await expect(page.locator('.govuk-warning-text')).toContainText('It may not be appropriate for you to make child arrangements directly');
  });

  test('should not display warning text on parenting plan, when user selected "No" for domestic abuse', async ({ page }) => {
    await startJourney(page);
    await selectChildSafetyOption(page, 'No');

    // Domestic abuse question - select No
    await selectDomesticAbuseOption(page, 'No');

    await page.getByRole('button', { name: 'Continue' }).click();
    await selectContactChildArrangementsOption(page, 'I can contact them directly')
    await selectAgreeOnChildArrangementsOption(page, 'Yes, we agree on some or most things')

    // Should be on parenting plan page without warning text
    await expect(page.locator('h1')).toHaveText('Explore: Making a parenting plan');
    await expect(page.locator('.govuk-warning-text')).not.toBeVisible();
  });

  test('should display warning text on parenting plan, when user selected "I\'m not sure" for domestic abuse', async ({ page }) => {
    await startJourney(page)
    await selectChildSafetyOption(page, 'No')

    // Domestic abuse question - select I'm not sure
    await selectDomesticAbuseOption(page, 'I\'m not sure')

    await page.getByRole('button', { name: 'Continue' }).click();
    await selectContactChildArrangementsOption(page, 'I can contact them directly')
    await selectAgreeOnChildArrangementsOption(page, 'Yes, we agree on some or most things')

    // Should be on parenting plan page with warning text visible
    await expect(page.locator('h1')).toHaveText('Explore: Making a parenting plan');
    await expect(page.locator('.govuk-warning-text')).toBeVisible();
    await expect(page.locator('.govuk-warning-text')).toContainText('It may not be appropriate for you to make child arrangements directly');
  });

  test('should display warning text on parenting plan, when user selected "Yes" for child safety question', async ({ page }) => {
    await startJourney(page)

    // Child safety question - select Yes
    await selectChildSafetyOption(page, 'Yes')
    await continueFromChildSafetyHelp(page);

    await selectDomesticAbuseOption(page, 'No')

    await selectContactChildArrangementsOption(page, 'I can contact them directly')
    await selectAgreeOnChildArrangementsOption(page, 'Yes, we agree on some or most things')

    // Should be on parenting plan page with warning text visible
    await expect(page.locator('h1')).toHaveText('Explore: Making a parenting plan');
    await expect(page.locator('.govuk-warning-text')).toBeVisible();
    await expect(page.locator('.govuk-warning-text')).toContainText('It may not be appropriate for you to make child arrangements directly');
  });

  test('should not display warning text on parenting plan, when user selected "No" for child safety question', async ({ page }) => {
    await startJourney(page)

    // Child safety question - select No
    await selectChildSafetyOption(page, 'No')

    await selectDomesticAbuseOption(page, 'No')

    await selectContactChildArrangementsOption(page, 'I can contact them directly')
    await selectAgreeOnChildArrangementsOption(page, 'Yes, we agree on some or most things')

    // Should be on parenting plan page with warning text visible
    await expect(page.locator('h1')).toHaveText('Explore: Making a parenting plan');
    await expect(page.locator('.govuk-warning-text')).not.toBeVisible();
  });

  test('should display warning text on parenting plan, when user selected "I\'m not sure" for child safety question', async ({ page }) => {
    await startJourney(page)

    // Child safety question - select I'm not sure
    await selectChildSafetyOption(page, 'I\'m not sure')
    await continueFromChildSafetyHelp(page);

    await selectDomesticAbuseOption(page, 'No')

    await selectContactChildArrangementsOption(page, 'I can contact them directly')
    await selectAgreeOnChildArrangementsOption(page, 'Yes, we agree on some or most things')

    // Should be on parenting plan page with warning text visible
    await expect(page.locator('h1')).toHaveText('Explore: Making a parenting plan');
    await expect(page.locator('.govuk-warning-text')).toBeVisible();
    await expect(page.locator('.govuk-warning-text')).toContainText('It may not be appropriate for you to make child arrangements directly');
  });
});

test.describe('should display explore making a parenting plan through different journey flows.', () => {
  test('should display explore making a parenting plan when parent and ex-partner want a plan they can follow themselves for child arrangements', async ({ page }) => {
    await startJourney(page);
    await selectChildSafetyOption(page, 'No')
    await selectDomesticAbuseOption(page, 'No');
    await selectContactChildArrangementsOption(page, 'I can contact them directly')
    await selectAgreeOnChildArrangementsOption(page, 'No, we do not agree')
    await selectHelpToAgreeOnChildArrangementsOption(page, 'A plan we can follow ourselves');
    await expect(page).toHaveURL(/parenting-plan/);
    await expect(page.locator('h1')).toContainText('Explore: Making a parenting plan');
  });
});