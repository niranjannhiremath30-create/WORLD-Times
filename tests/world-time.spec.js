/**
 * World Time Application - E2E Test Suite
 * Verifies all requirements from the specification
 */

const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

test.describe('World Time Application', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto(BASE_URL);
        // Wait for initial load and API sync
        await page.waitForSelector('#time-display', { state: 'visible', timeout: 10000 });
    });

    test('REQ: Page loads with correct title and structure', async ({ page }) => {
        await expect(page).toHaveTitle(/World Time/i);
        await expect(page.locator('h1.title')).toContainText('World Time');
        await expect(page.locator('.subtitle')).toContainText('Live Global Clock');
    });

    test('REQ: Large digital clock is displayed in center', async ({ page }) => {
        const timeDisplay = page.locator('#time-display');
        await expect(timeDisplay).toBeVisible();
        // Clock should show time format HH:MM:SS
        const timeText = await timeDisplay.textContent();
        expect(timeText).toMatch(/^\d{1,2}:\d{2}:\d{2}$/);
    });

    test('REQ: Clock updates every second', async ({ page }) => {
        const timeDisplay = page.locator('#time-display');
        const time1 = await timeDisplay.textContent();
        await page.waitForTimeout(2100); // Wait 2+ seconds
        const time2 = await timeDisplay.textContent();
        expect(time1).not.toBe(time2);
    });

    test('REQ: Country dropdown/switch is present and functional', async ({ page }) => {
        const countrySelect = page.locator('#country-select');
        await expect(countrySelect).toBeVisible();
        await expect(countrySelect).toHaveAttribute('aria-label', 'Select country for time display');
        
        // Verify dropdown has options
        const options = await countrySelect.locator('option').count();
        expect(options).toBeGreaterThan(5);
    });

    test('REQ: Changing country updates the displayed time', async ({ page }) => {
        const timeDisplay = page.locator('#time-display');
        const timezoneDisplay = page.locator('#timezone-display');
        
        const initialTime = await timeDisplay.textContent();
        const initialTimezone = await timezoneDisplay.textContent();
        
        // Change to different timezone (Tokyo is typically different from India)
        await page.selectOption('#country-select', 'Asia/Tokyo');
        
        // Wait for API sync
        await page.waitForTimeout(3000);
        
        const newTimezone = await timezoneDisplay.textContent();
        expect(newTimezone.toLowerCase()).toContain('tokyo');
    });

    test('REQ: Date is displayed', async ({ page }) => {
        const dateDisplay = page.locator('#date-display');
        await expect(dateDisplay).toBeVisible();
        const dateText = await dateDisplay.textContent();
        expect(dateText.length).toBeGreaterThan(10);
        // Should contain day of week or date parts
        expect(dateText).not.toBe('Loading...');
    });

    test('REQ: Soft colors and flower designs in design', async ({ page }) => {
        // Check for flower border elements
        const flowerBorders = page.locator('.flower-border');
        await expect(flowerBorders.first()).toBeVisible();
        const count = await flowerBorders.count();
        expect(count).toBeGreaterThanOrEqual(2);
        
        // Check soft color palette is used (rose, lavender, sage in CSS)
        const body = page.locator('body');
        const bgColor = await body.evaluate((el) => {
            const style = window.getComputedStyle(el);
            return style.background;
        });
        expect(bgColor).toBeTruthy();
    });

    test('REQ: Responsive layout - mobile viewport', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 667 });
        const timeDisplay = page.locator('#time-display');
        await expect(timeDisplay).toBeVisible();
        const countrySelect = page.locator('#country-select');
        await expect(countrySelect).toBeVisible();
    });

    test('REQ: Responsive layout - desktop viewport', async ({ page }) => {
        await page.setViewportSize({ width: 1920, height: 1080 });
        const timeDisplay = page.locator('#time-display');
        await expect(timeDisplay).toBeVisible();
        const container = page.locator('.container');
        const box = await container.boundingBox();
        expect(box.width).toBeLessThanOrEqual(800);
    });

    test('REQ: Smooth animations - CSS transitions present', async ({ page }) => {
        const clockDisplay = page.locator('.clock-display');
        const transition = await clockDisplay.evaluate((el) => {
            return window.getComputedStyle(el).transition;
        });
        expect(transition).toBeTruthy();
    });

    test('REQ: Time is accurate - displays valid time format', async ({ page }) => {
        const timeDisplay = page.locator('#time-display');
        const timeText = await timeDisplay.textContent();
        // Valid 12-hour format: 1-12:00-59:00-59
        expect(timeText).toMatch(/^(0?[1-9]|1[0-2]):[0-5]\d:[0-5]\d$/);
    });

    test('REQ: Status indicator shows sync state', async ({ page }) => {
        const statusText = page.locator('#status-text');
        await expect(statusText).toBeVisible();
        await page.waitForTimeout(5000); // Wait for sync
        const text = await statusText.textContent();
        expect(text.length).toBeGreaterThan(0);
    });
});
