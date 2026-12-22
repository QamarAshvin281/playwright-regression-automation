
import { test, expect } from '@playwright/test';

test.describe('Homepage Regression Tests', () => {

    // REG-001: Verify homepage title
    test('REG-001: Verify homepage title', async ({ page }) => {
        await page.goto('https://playwright.dev/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await expect(page).toHaveTitle(/Playwright/);
    });

    // REG-002: Verify Get Started button is visible
    test('REG-002: Verify Get Started button is visible', async ({ page }) => {
        await page.goto('https://playwright.dev/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await expect(
            page.getByRole('link', { name: 'Get started' })
        ).toBeVisible();
    });

    // REG-003: Verify Get Started navigation
    test('REG-003: Verify Get Started navigation', async ({ page }) => {
        await page.goto('https://playwright.dev/', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await page.getByRole('link', { name: 'Get started' }).click();

        await expect(page).toHaveURL(/.*intro/);
    });

    // REG-004: Verify user can fill in registration form
    test('REG-004: Verify user can fill in registration form', async ({ page }) => {
        await page.goto('https://demoqa.com/automation-practice-form', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await page.getByPlaceholder('First Name').fill('Qamar');
        await page.getByPlaceholder('Last Name').fill('Tester');
        await page.getByPlaceholder('name@example.com').fill('qamar@test.com');
        await page.getByText('Male', { exact: true }).click();
        await page.getByText('Sports', { exact: true }).click();

        await expect(page.getByPlaceholder('First Name')).toHaveValue('Qamar');
        await expect(page.getByPlaceholder('Last Name')).toHaveValue('Tester');
        await expect(page.getByPlaceholder('name@example.com')).toHaveValue('qamar@test.com');
        await expect(page.locator('#gender-radio-1')).toBeChecked();
        await expect(page.locator('#hobbies-checkbox-1')).toBeChecked();
    });

    // REG-005: Verify required field validation
    test('REG-005: Verify required field validation', async ({ page }) => {
        await page.goto('https://demoqa.com/automation-practice-form', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await page.getByRole('button', { name: 'Submit' }).click();

        await expect(page.locator('#firstName')).toHaveCSS(
            'border-color',
            'rgb(220, 53, 69)'
        );
    });

    // REG-006: Verify successful form submission
    test('REG-006: Verify successful form submission', async ({ page }) => {
        await page.goto('https://demoqa.com/automation-practice-form', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await page.getByPlaceholder('First Name').fill('Qamar');
        await page.getByPlaceholder('Last Name').fill('Tester');
        await page.locator('#userEmail').fill('qamar@test.com');
        await page.locator('#gender-radio-1').click({ force: true });
        await page.locator('#userNumber').fill('1234567890');

        await page.getByRole('button', { name: 'Submit' }).click();

        await expect(
            page.getByText('Thanks for submitting the form')
        ).toBeVisible();
    });

    // REG-007: Verify submitted form details
    test('REG-007: Verify submitted form details', async ({ page }) => {
        await page.goto('https://demoqa.com/automation-practice-form', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await page.getByPlaceholder('First Name').fill('Qamar');
        await page.getByPlaceholder('Last Name').fill('Tester');
        await page.locator('#userEmail').fill('qamar@test.com');
        await page.locator('#gender-radio-1').click({ force: true });
        await page.locator('#userNumber').fill('1234567890');

        await page.getByRole('button', { name: 'Submit' }).click();

        await expect(page.locator('.modal-content')).toContainText('Qamar Tester');
        await expect(page.locator('.modal-content')).toContainText('qamar@test.com');
        await expect(page.locator('.modal-content')).toContainText('Male');
        await expect(page.locator('.modal-content')).toContainText('1234567890');
    });

    // REG-008: Verify form data is retained after submission
    test('REG-008: Verify form data is retained after submission', async ({ page }) => {
        await page.goto('https://demoqa.com/automation-practice-form', {
            waitUntil: 'domcontentloaded',
            timeout: 60000
        });

        await page.getByPlaceholder('First Name').fill('Qamar');
        await page.getByPlaceholder('Last Name').fill('Tester');
        await page.locator('#userEmail').fill('qamar@test.com');
        await page.locator('#gender-radio-1').click({ force: true });
        await page.locator('#userNumber').fill('1234567890');

        await page.getByRole('button', { name: 'Submit' }).click();

        await page.getByRole('button', { name: 'Close' }).click();

        await expect(page.locator('#firstName')).toHaveValue('Qamar');
        await expect(page.locator('#lastName')).toHaveValue('Tester');
        await expect(page.locator('#userEmail')).toHaveValue('qamar@test.com');
        await expect(page.locator('#userNumber')).toHaveValue('1234567890');
    });

});
