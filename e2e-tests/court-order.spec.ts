import { test, expect } from '@playwright/test';

import {
  startJourney,
  selectChildSafetyOption,
  continueFromChildSafetyHelp,
  continueToCourtOrder,
  selectDomesticAbuseOption,
  selectContactChildArrangementsOption,
  selectAgreeOnChildArrangementsOption,
  selectHelpToAgreeOnChildArrangementsOption,
  selectOtherOptions,
} from './fixtures/test-helpers';

test.describe('Court Order Page', () => {
  test.beforeEach(async ({ page }) => {
    await startJourney(page);
    await selectChildSafetyOption(page, 'No');
    await selectDomesticAbuseOption(page, 'No');
    await continueToCourtOrder(page);
  });

  test('should display the page with correct url and title', async ({ page }) => {
    await expect(page).toHaveURL(/court-order/);
    await expect(page.locator('h1')).toContainText('Explore: Applying for a court order');
  });

  test('should display "Why this could be right for you" section', async ({ page }) => {
    await expect(page.locator('#main-content h2').first()).toHaveText('Why this could be right for you');
    await expect(page.locator('.govuk-list--bullet').first()).toContainText(
      'you cannot agree, even after trying options such as',
    );
    await expect(page.locator('.govuk-list--bullet').first()).toContainText('domestic abuse or you or the children');
    await expect(page.locator('.govuk-list--bullet').first()).toContainText('contact your ex-partner');
    await expect(page.locator('.govuk-list--bullet').first()).toContainText(
      'consent order to consider making your parenting plan',
    );
  });

  test('should display "Important things to consider" section', async ({ page }) => {
    await expect(page.locator('text=Important things to consider')).toBeVisible();
    await expect(page.locator('text=Mediation Information and Assessment Meeting (MIAM):')).toBeVisible();
    await expect(
      page.locator('text=Find a mediator who can provide a MIAM on the Family Mediation Council website'),
    ).toBeVisible();
    await expect(page.locator('text=Cost:')).toBeVisible();
    await expect(page.locator('text=Time:')).toBeVisible();
  });

  test('should display "Other ways to agree" section', async ({ page }) => {
    await expect(page.locator('h2:has-text("Other ways to agree without going to court")')).toBeVisible();
    await expect(page.locator('h3:has-text("Mediation")')).toBeVisible();
    await expect(page.locator('h3:has-text("Other options to explore")')).toBeVisible();
  });

  test('should display mediation voucher inset text', async ({ page }) => {
    const insetText = page.locator('.govuk-inset-text');
    await expect(insetText).toBeVisible();
    await expect(insetText).toContainText('voucher worth up to £500');
    const voucherLink = page.locator('#cost-inset-court-order a');
    await expect(voucherLink).toHaveAttribute('href', 'https://www.gov.uk/guidance/family-mediation-voucher-scheme');
  });

  test('should display help and support table with services', async ({ page }) => {
    await expect(page.locator('text=Help and support')).toBeVisible();
    await expect(page.locator('.govuk-summary-list')).toContainText('Advicenow');
    await expect(page.locator('.govuk-summary-list')).toContainText('Cafcass');
    await expect(page.locator('.govuk-summary-list')).toContainText('LawWorks');
    await expect(page.locator('.govuk-summary-list')).toContainText('NACCC');
  });

  test('should display related content section', async ({ page }) => {
    const relatedContent = page.locator('.govuk-grid-column-one-third');
    await expect(relatedContent).toContainText('Related content');
    await expect(relatedContent).toContainText('Propose a child arrangements plan');
    await expect(relatedContent).toContainText('Apply for a court order');
    await expect(relatedContent).toContainText('Parental rights and responsibilities');
  });

  test('should display Exit this page button', async ({ page }) => {
    await expect(page.locator('text=Exit this page')).toBeVisible();
  });

  test('should display Print this page button', async ({ page }) => {
    await expect(page.locator('button:has-text("Print this page")')).toBeVisible();
  });

  test('should have Advicenow link pointing to correct URL', async ({ page }) => {
    const adviceNowLink = page.locator('a:has-text("Advicenow")');
    await expect(adviceNowLink).toHaveAttribute(
      'href',
      'https://www.advicenow.org.uk/get-help/family-and-children/child-arrangements/what-do-you-apply-family-court-about-your-children',
    );
  });

  test('should have Cafcass link pointing to correct URL', async ({ page }) => {
    const cafcassLink = page.locator('a:has-text("Children and Family Court Advisory and Support Service (Cafcass)")');
    await expect(cafcassLink).toHaveAttribute(
      'href',
      'https://www.cafcass.gov.uk/parent-carer-or-family-member/my-family-involved-private-law-proceedings/court-process-and-what-expect',
    );
  });

  test('should have LawWorks link pointing to correct URL', async ({ page }) => {
    const lawWorksLink = page.locator('a:has-text("LawWorks")');
    await expect(lawWorksLink).toHaveAttribute('href', 'https://www.lawworks.org.uk/legal-advice-individuals');
  });

  test('should have National Association of Child Contact Centres (NACCC) link pointing to correct URL', async ({
    page,
  }) => {
    const nacccLink = page.locator('a:has-text("National Association of Child Contact Centres (NACCC)")');
    await expect(nacccLink).toHaveAttribute('href', 'https://naccc.org.uk/for-parents/types-of-contact/');
  });

  test('should have related content links pointing to correct URLs', async ({ page }) => {
    const relatedContent = page.locator('.govuk-grid-column-one-third');

    const proposeChildArrangementsPlanLink = relatedContent.locator('a:has-text("Propose a child arrangements plan")');
    await expect(proposeChildArrangementsPlanLink).toHaveAttribute(
      'href',
      'https://www.gov.uk/looking-after-children-divorce/make-child-arrangements-plan',
    );

    const applyForOrderLink = relatedContent.locator('a:has-text("Apply for a court order")');
    await expect(applyForOrderLink).toHaveAttribute(
      'href',
      'https://www.gov.uk/looking-after-children-divorce/apply-for-court-order',
    );

    const parentalRightsLink = relatedContent.locator('a:has-text("Parental rights and responsibilities")');
    await expect(parentalRightsLink).toHaveAttribute('href', 'https://www.gov.uk/parental-rights-responsibilities');
  });

  test('should have mediation link pointing to internal mediation page', async ({ page }) => {
    const mediationLink = page.locator('a:has-text("Explore: Mediation")');
    await expect(mediationLink).toHaveAttribute('href', '/mediation');
  });
});

test.describe('should display explore court order through different journey flows.', () => {
  test.beforeEach(async ({ page }) => {
    await startJourney(page);
    await selectChildSafetyOption(page, 'No');
    await selectDomesticAbuseOption(page, 'No');
    await selectContactChildArrangementsOption(page, 'I can contact them directly');
  });

  test('should display explore a court order when parent and ex-partner need someone else to make a decision on child arrangements', async ({
    page,
  }) => {
    await selectAgreeOnChildArrangementsOption(page, 'No, we do not agree');
    await selectHelpToAgreeOnChildArrangementsOption(
      page,
      'We cannot agree – someone else needs to make a decision for us',
    );

    await expect(page).toHaveURL(/court-order/);
    await expect(page.locator('h1')).toContainText('Explore: Applying for a court order');
  });

  test('should display explore a court order when parent and ex-partner have tried one or more other options', async ({
    page,
  }) => {
    await selectAgreeOnChildArrangementsOption(page, 'No, we do not agree');
    await selectHelpToAgreeOnChildArrangementsOption(page, 'Someone else to guide our conversations');
    await selectOtherOptions(page, 'Yes, we have tried mediation or a similar method');

    await expect(page).toHaveURL(/court-order/);
    await expect(page.locator('h1')).toContainText('Explore: Applying for a court order');
  });

  test('should display explore a court order when parent and ex-partner have not discussed child arrangements and need someone else to make a decision on child arrangements', async ({
    page,
  }) => {
    await selectAgreeOnChildArrangementsOption(page, 'We have not discussed it yet');
    await selectHelpToAgreeOnChildArrangementsOption(
      page,
      'We cannot agree – someone else needs to make a decision for us',
    );

    await expect(page).toHaveURL(/court-order/);
    await expect(page.locator('h1')).toContainText('Explore: Applying for a court order');
  });

  test('should display explore a court order when parent and ex-partner have not discussed child arrangements and have tried one or more other options', async ({
    page,
  }) => {
    await selectAgreeOnChildArrangementsOption(page, 'We have not discussed it yet');
    await selectHelpToAgreeOnChildArrangementsOption(page, 'Someone else to guide our conversations');
    await selectOtherOptions(page, 'Yes, we have tried mediation or a similar method');

    await expect(page).toHaveURL(/court-order/);
    await expect(page.locator('h1')).toContainText('Explore: Applying for a court order');
  });
});

test.describe('Court Order, Conditional Warning messages', () => {
  test('should display warning text when accessed directly', async ({ page }) => {
    await page.goto('/court-order');

    await expect(page.locator('h1')).toHaveText('Explore: Applying for a court order');
    await expect(page.locator('.govuk-warning-text')).toBeVisible();
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'You do not have to go to a MIAM if you can show there is a risk:',
    );
  });

  test('should display warning text on explore a court order, when user selected "Yes" for domestic abuse', async ({
    page,
  }) => {
    await startJourney(page);
    await selectChildSafetyOption(page, 'No');

    // Domestic abuse question - select Yes
    await selectDomesticAbuseOption(page, 'Yes');

    await page.getByRole('button', { name: 'Continue' }).click();
    await continueToCourtOrder(page);

    // Should be on explore a court order page with warning text visible
    await expect(page.locator('h1')).toHaveText('Explore: Applying for a court order');
    await expect(page.locator('.govuk-warning-text')).toBeVisible();
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'You do not have to go to a MIAM if you can show there is a risk:',
    );
    await expect(page.locator('.govuk-warning-text')).toContainText('to your life, freedom, physical safety or home');
    await expect(page.locator('.govuk-warning-text')).toContainText('of harm to a child');
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'that a child would be unlawfully taken from the UK, or a risk that a child who is currently outside England and Wales will be unlawfully held',
    );
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'If any of these apply, you may be able to apply for an urgent court hearing about child arrangements',
    );
  });

  test('should not display warning text on explore a court order, when user selected "No" for domestic abuse', async ({
    page,
  }) => {
    await startJourney(page);
    await selectChildSafetyOption(page, 'No');

    // Domestic abuse question - select No
    await selectDomesticAbuseOption(page, 'No');

    await continueToCourtOrder(page);

    // Should be on explore a court order page without warning text
    await expect(page.locator('h1')).toHaveText('Explore: Applying for a court order');
    await expect(page.locator('.govuk-warning-text')).not.toBeVisible();
  });

  test('should display warning text on explore a court order, when user selected "I\'m not sure" for domestic abuse', async ({
    page,
  }) => {
    await startJourney(page);
    await selectChildSafetyOption(page, 'No');

    // Domestic abuse question - select I'm not sure
    await selectDomesticAbuseOption(page, "I'm not sure");

    await page.getByRole('button', { name: 'Continue' }).click();
    await continueToCourtOrder(page);

    // Should be on explore a court order page with warning text visible
    await expect(page.locator('h1')).toHaveText('Explore: Applying for a court order');
    await expect(page.locator('.govuk-warning-text')).toBeVisible();
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'You do not have to go to a MIAM if you can show there is a risk:',
    );
    await expect(page.locator('.govuk-warning-text')).toContainText('to your life, freedom, physical safety or home');
    await expect(page.locator('.govuk-warning-text')).toContainText('of harm to a child');
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'that a child would be unlawfully taken from the UK, or a risk that a child who is currently outside England and Wales will be unlawfully held',
    );
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'If any of these apply, you may be able to apply for an urgent court hearing about child arrangements',
    );
  });

  test('should display warning text on explore a court order, when user selected "No" for child safety question', async ({
    page,
  }) => {
    await startJourney(page);

    // Child safety question - select No
    await selectChildSafetyOption(page, 'No');

    // Domestic abuse question - select No
    await selectDomesticAbuseOption(page, 'No');

    await continueToCourtOrder(page);

    // Should be on explore a court order page with warning text visible
    await expect(page.locator('h1')).toHaveText('Explore: Applying for a court order');
    await expect(page.locator('.govuk-warning-text')).not.toBeVisible();
  });

  test('should not display warning text on explore a court order, when user selected "No" for child safety question', async ({
    page,
  }) => {
    await startJourney(page);

    // Child safety question - select No
    await selectChildSafetyOption(page, 'No');

    await selectDomesticAbuseOption(page, 'No');

    await continueToCourtOrder(page);

    // Should be on explore a court order page without warning text
    await expect(page.locator('h1')).toHaveText('Explore: Applying for a court order');
    await expect(page.locator('.govuk-warning-text')).not.toBeVisible();
  });

  test('should display warning text on explore a court order, when user selected "I\'m not sure" for child safety question', async ({
    page,
  }) => {
    await startJourney(page);

    // Child safety question - select I'm not sure
    await selectChildSafetyOption(page, "I'm not sure");
    await continueFromChildSafetyHelp(page);

    await selectDomesticAbuseOption(page, 'No');

    await continueToCourtOrder(page);

    // Should be on explore a court order page with warning text visible
    await expect(page.locator('h1')).toHaveText('Explore: Applying for a court order');
    await expect(page.locator('.govuk-warning-text')).toBeVisible();
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'You do not have to go to a MIAM if you can show there is a risk:',
    );
    await expect(page.locator('.govuk-warning-text')).toContainText('to your life, freedom, physical safety or home');
    await expect(page.locator('.govuk-warning-text')).toContainText('of harm to a child');
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'that a child would be unlawfully taken from the UK, or a risk that a child who is currently outside England and Wales will be unlawfully held',
    );
    await expect(page.locator('.govuk-warning-text')).toContainText(
      'If any of these apply, you may be able to apply for an urgent court hearing about child arrangements',
    );
  });
});
