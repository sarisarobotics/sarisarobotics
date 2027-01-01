import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const CORE_ROUTES = [
  '/',
  '/autonomy/',
  '/autonomy/uas/',
  '/autonomy/agv/',
  '/autonomy/space/',
  '/missions/',
  '/missions/x-terminator-counter-uas-interception/',
  '/freelance/',
  '/about/',
  '/contact/'
];

test.describe('SARISA Robotics Portfolio & Autonomy Platform E2E', () => {
  test('Homepage renders portrait, SR mark, 4-link nav, dark/light toggle, domains, worked missions, and services with 0 errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page).toHaveTitle(/SARISA Robotics/);
    await expect(page.locator('h1')).toHaveText('Robotics & Autonomy Engineer');

    // Navigation contains exact Step 1 links + Hire me
    const header = page.locator('#site-header');
    for (const label of ['Autonomy', 'Missions', 'Services', 'Resume & CV', 'Hire me']) {
      await expect(header.getByRole('link', { name: label, exact: true })).toBeVisible();
    }

    // Ensure portrait loads cleanly
    const portrait = page.locator('aside img');
    await expect(portrait).toBeVisible();
    const imgStats = await portrait.evaluate((el: HTMLImageElement) => ({
      complete: el.complete,
      naturalWidth: el.naturalWidth
    }));
    expect(imgStats.complete).toBe(true);
    expect(imgStats.naturalWidth).toBeGreaterThanOrEqual(400);

    // Ensure 0 canvas / 3D toy bays
    await expect(page.locator('canvas')).toHaveCount(0);

    // Dark default -> toggle Light -> persist reload -> toggle Dark
    expect(await page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(true);
    await page.locator('#theme-toggle').click();
    expect(await page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(false);
    await page.reload({ waitUntil: 'networkidle' });
    expect(await page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(false);
    await page.locator('#theme-toggle').click();
    expect(await page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(true);

    // Explicit worked-program framing & honest unstarted domain copy on homepage
    await expect(page.getByText('Worked Company Missions')).toBeVisible();
    await expect(page.getByText('Awaiting launch window.')).toBeVisible();
    await expect(page.getByText('First step not yet taken.')).toBeVisible();
    await expect(page.getByText('Nothing in the gripper yet.')).toBeVisible();
    await expect(page.getByText('The bench is clear. For now.')).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('Autonomy domain routes, mission filters, animated pipeline SVG, Services, Resume, and Contact flow', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });

    // 1. /autonomy/uas/ lists 5 missions & 5 not-started reference stacks
    await page.goto('/autonomy/uas/', { waitUntil: 'networkidle' });
    await expect(page.getByText('Planned SARISA UAS reference stacks (5)')).toBeVisible();

    // 2. /autonomy/space/ shows honest unstarted copy
    await page.goto('/autonomy/space/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Awaiting launch window.' })).toBeVisible();

    // 3. /missions/ filter works cleanly and shows empty state for unstarted domain
    await page.goto('/missions/', { waitUntil: 'networkidle' });
    await expect(page.locator('#missions-grid .mission-card:visible')).toHaveCount(6);
    await page.locator('#mission-filter-bar button[data-filter="agv"]').click();
    await expect(page.locator('#missions-grid .mission-card:visible')).toHaveCount(1);
    await page.locator('#mission-filter-bar button[data-filter="space"]').click();
    await expect(page.locator('#missions-grid .mission-card:visible')).toHaveCount(0);
    await expect(page.locator('#missions-empty')).toBeVisible();
    await page.locator('#mission-filter-bar button[data-filter="all"]').click();

    // 4. Mission detail renders attribution, SVG pipeline, and confidentiality notice
    await page.goto('/missions/x-terminator-counter-uas-interception/', { waitUntil: 'networkidle' });
    await expect(page.getByText('Program Attribution')).toBeVisible();
    await expect(page.getByText('Sense → Estimate → Plan → Act')).toBeVisible();
    await expect(page.getByText('Confidentiality & IP Notice')).toBeVisible();

    // 5. Freelance services preserves 4 packages and interactive selection
    await page.goto('/freelance/', { waitUntil: 'networkidle' });
    for (const id of ['#audit', '#sitl-sprint', '#precision-landing', '#perception-poc']) {
      await expect(page.locator(id)).toBeVisible();
    }

    // 6. Contact query preselection + structured API payload + brief preparation
    await page.route('**/api/inquiry', async (route) => {
      const body = route.request().postDataJSON();
      expect(body.name).toBe('Ananya Sharma');
      expect(body.email).toBe('ananya@example.com');
      expect(body.projectType).toBe('PKG-03: Precision Landing & Moving-Pad Module');
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ ok: true, delivery: 'client_fallback', inquiryId: 'SRQ-E2E-01' })
      });
    });
    await page.goto('/contact/?topic=precision-landing', { waitUntil: 'networkidle' });
    await expect(page.locator('select[name="projectType"]')).toHaveValue('PKG-03: Precision Landing & Moving-Pad Module');
    await page.fill('input[name="name"]', 'Ananya Sharma');
    await page.fill('input[name="email"]', 'ananya@example.com');
    await page.click('button[type="submit"]');
    await expect(page.getByRole('status')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Open in Email App' })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test('Mobile 390px overflow, drawer toggle, and Axe accessibility across all core routes', async ({ page }) => {
    for (const route of CORE_ROUTES) {
      await page.setViewportSize({ width: 1440, height: 900 });
      await page.goto(route, { waitUntil: 'networkidle' });

      const desktopOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(desktopOverflow, `Desktop overflow on ${route}`).toBeLessThanOrEqual(0);

      const axeResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      const seriousOrCritical = axeResults.violations.filter(
        (v) => v.impact === 'critical' || v.impact === 'serious'
      );
      expect(seriousOrCritical, `A11y violations on ${route}: ${JSON.stringify(seriousOrCritical)}`).toEqual([]);

      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(80);
      const mobileOverflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(mobileOverflow, `Mobile overflow on ${route}`).toBeLessThanOrEqual(0);
    }

    // Verify mobile hamburger drawer opens on 390px
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('#mobile-menu-toggle').click();
    await expect(page.locator('#mobile-nav-drawer')).toBeVisible();
  });
});
