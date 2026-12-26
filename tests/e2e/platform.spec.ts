import { expect, test } from '@playwright/test';

test.describe('SARISA Robotics & Sarisa Sai Dinesh Platform E2E Verification', () => {
  test('portal hero starts closed, travels >100px reversibly on scroll, renders GitHub portrait, resume & 0 console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page).toHaveTitle(/Sarisa Sai Dinesh/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-preview\.png/);

    // Fixed 58px Navigation check
    const header = page.locator('header').first();
    const headerBox = await header.boundingBox();
    expect(headerBox?.height).toBe(58);
    await expect(page.getByRole('link', { name: /DINESH SARISA/i })).toBeVisible();
    await expect(page.getByRole('link', { name: 'UAS Stack', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Workbench', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Explore', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Book / License', exact: true })).toBeVisible();

    // Portal starts CLOSED (panels meeting at center, X=0)
    const closedShift = await page.evaluate(() => {
      const pL = document.getElementById('portal-panel-left');
      return pL ? Math.abs(pL.getBoundingClientRect().left) : -1;
    });
    expect(closedShift).toBe(0);

    // Measure > 100px portal travel across the first 700px of scroll + verify reversal
    await page.evaluate(() => window.scrollTo(0, 700));
    await page.waitForTimeout(120);
    const openMetrics = await page.evaluate(() => {
      const pL = document.getElementById('portal-panel-left');
      const pR = document.getElementById('portal-panel-right');
      const wL = document.getElementById('portal-word-left');
      const wR = document.getElementById('portal-word-right');
      const leftTravel = pL ? Math.abs(pL.getBoundingClientRect().left) : 0;
      const rightTravel = pR ? Math.abs(pR.getBoundingClientRect().left - window.innerWidth * 0.485) : 0;
      const wordGap = wL && wR ? wR.getBoundingClientRect().left - wL.getBoundingClientRect().right : 0;
      return { leftTravel, rightTravel, wordGap };
    });
    expect(openMetrics.leftTravel).toBeGreaterThan(100);
    expect(openMetrics.wordGap).toBeGreaterThan(80);

    // Reversible scroll back to 0 closes the portal again
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(120);
    const reclosedLeft = await page.evaluate(() => {
      const pL = document.getElementById('portal-panel-left');
      return pL ? Math.abs(pL.getBoundingClientRect().left) : -1;
    });
    expect(reclosedLeft).toBe(0);

    // Statement fold, portrait, roster & resume experience checks
    await expect(page.locator('#statement-portrait img')).toHaveAttribute('src', '/images/dinesh-portrait-dark.jpg');
    await expect(page.getByText(/Autonomous flight stacks for/i)).toBeVisible();
    await expect(page.getByRole('cell', { name: /Arka Aerospace/i }).first()).toBeVisible();
    await expect(page.getByRole('cell', { name: /Skye Air Mobility/i }).first()).toBeVisible();
    await expect(page.getByRole('cell', { name: /GNA University/i }).first()).toBeVisible();
    await expect(page.getByText(/Open source \(OSI\)/i)).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test('throwable card deck cycles cleanly via keyboard ArrowRight / ArrowLeft and links to UAS docs', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const deck = page.getByRole('region', { name: /SARISA Autonomy Stack and Field Systems Card Deck/i });
    await deck.scrollIntoViewIfNeeded();
    await expect(page.getByTestId('deck-counter')).toHaveText('01 / 06');

    await deck.focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(300);
    await expect(page.getByTestId('deck-counter')).toHaveText('02 / 06');
    await expect(page.getByRole('heading', { name: 'X-Terminator (IDEX)' })).toBeVisible();

    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(300);
    await expect(page.getByTestId('deck-counter')).toHaveText('01 / 06');

    await deck.getByRole('link', { name: /Open Stack Docs/i }).click();
    await page.waitForURL(/\/resources\/uas-common-core\//);
    await expect(page.getByRole('heading', { name: 'UAS_Common_Core', exact: true })).toBeVisible();
  });

  test('reduced motion renders uncovered portal immediately without hidden blocks', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/', { waitUntil: 'networkidle' });
    const panelLeftX = await page.evaluate(() => {
      const pL = document.getElementById('portal-panel-left');
      return pL ? Math.abs(pL.getBoundingClientRect().left) : 0;
    });
    expect(panelLeftX).toBeGreaterThan(200);
    const statementOpacity = await page.locator('#statement h2').evaluate((el) => getComputedStyle(el).opacity);
    expect(Number(statementOpacity)).toBe(1);
    await ctx.close();
  });

  test('Explore supports URL-synced filters, clear all, mobile bottom sheet filters, and Compare tray', async ({ page }) => {
    await page.goto('/explore/', { waitUntil: 'networkidle' });
    await page.locator('#explorer-search-query').fill('uas');
    await expect(page.getByRole('button', { name: /Save view/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Export JSON/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Clear all \(/i })).toBeVisible();
    await expect(page).toHaveURL(/q=uas/);

    const compareBtns = page.getByRole('button', { name: /^Compare$/i });
    await compareBtns.nth(0).click();
    await compareBtns.nth(0).click();
    await expect(page.getByText(/Compare \(2\/4\)/i)).toBeVisible();

    await page.setViewportSize({ width: 375, height: 812 });
    await page.getByRole('button', { name: /Filters/i }).click();
    await expect(page.getByRole('dialog', { name: 'Filter robotics resources' })).toBeVisible();
    await page.getByRole('button', { name: /Done \(/i }).click();
    await expect(page.getByRole('dialog', { name: 'Filter robotics resources' })).toBeHidden();
  });

  test('Resource detail, About CV, and Compare workflows operate cleanly', async ({ page }) => {
    await page.goto('/resources/uas-common-core/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'UAS_Common_Core', exact: true })).toBeVisible();
    await expect(page.getByText('What This Stack Does').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /How-To Blog/i }).first()).toBeVisible();

    await page.goto('/resources/px4-autopilot/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'PX4 Autopilot', exact: true })).toBeVisible();
    await expect(page.getByText('Runtime Prereq · BSD-3-Clause').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Install' })).toBeVisible();
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);

    await page.goto('/about/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Sarisa Sai Dinesh', exact: true })).toBeVisible();
    await expect(page.getByText(/X-Terminator \(IDEX\)/i)).toBeVisible();
    await expect(page.getByText(/SAE INDIA AUTONOM 2021/i).first()).toBeVisible();

    await page.goto('/compare/?items=px4-autopilot', { waitUntil: 'networkidle' });
    await expect(page.getByRole('link', { name: 'PX4 Autopilot' }).first()).toBeVisible();
    await page.getByRole('button', { name: 'Core vs Multi-Rotor vs VTOL' }).click();
    await expect(page.locator('thead').getByText('UAS_Common_Core')).toBeVisible();
    const diffBtn = page.getByRole('button', { name: 'Show differences only' });
    await diffBtn.click();
    await expect(diffBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('Discover & Workbench compute tools cleanly without errors', async ({ page }) => {
    await page.goto('/discover/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Architecture Builder/i })).toBeVisible();

    await page.goto('/workbench/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Robotics Engineering Workbench/i })).toBeVisible();
    await page.getByRole('tab', { name: /Compat Matrix & Dockerfile/i }).click();
    await expect(page.locator('pre').filter({ hasText: 'FROM ros:jazzy-ros-base' })).toBeVisible();
    await page.getByRole('tab', { name: /UAV Thrust/i }).click();
    await expect(page.getByText('Thrust-to-Weight Ratio', { exact: true })).toBeVisible();
    await page.getByRole('tab', { name: /3D Frame Viewer/i }).click();
    await expect(page.getByText(/3D TF Kinematics Viewer/i)).toBeVisible();
  });

  test('All key public, SaaS, resume, guide, architecture, case-study, and SEO routes return 200 with zero mobile overflow', async ({ page }) => {
    const routes = [
      '/', '/blog/', '/getting-started/', '/domains/', '/domains/air/',
      '/paths/', '/changelog/',
      '/explore/', '/projects/', '/software/', '/simulators/', '/ai-robotics/',
      '/aerial-robotics/', '/hardware/', '/datasets/', '/research/', '/workbench/',
      '/resources/uas-common-core/', '/resources/uas-multirotor-autonomy-stack/', '/resources/uas-fixed-wing-autonomy-stack/', '/resources/uas-vtol-autonomy-stack/', '/resources/uas-custom-frame-autonomy-stack/',
      '/collections/uas-engineering-autonomy-suite/', '/collections/open-source-uav-software-stack/', '/architectures/uas-engineering-modular-flight-suite/',
      '/architectures/gps-denied-px4-uav-autonomy/',
      '/guides/uas-common-core-ned-enu-bridge-architecture/', '/guides/uas-multirotor-gnss-denied-and-swarm-roadmap/', '/guides/uas-vtol-transition-manager-safety-envelope/',
      '/tutorials/', '/learning-paths/', '/learning-paths/getting-started-with-ros2/', '/learning-paths/building-an-autonomous-uav-with-px4/', '/collections/',
      '/guides/px4-offboard-ros2-architecture/',
      '/community/', '/verification/', '/architectures/', '/case-studies/',
      '/case-studies/px4-offboard-ned-enu-attitude-hazard/', '/account/', '/discover/',
      '/compare/', '/about/', '/submit/', '/docs/', '/contact/',
      '/hub-index.json', '/llms.txt', '/robots.txt', '/sitemap.xml', '/sitemap-index.xml'
    ];
    for (const r of routes) {
      const resp = await page.goto(r, { waitUntil: 'domcontentloaded' });
      expect(resp?.status(), `Route ${r} status`).toBe(200);
    }

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1);
    expect(overflow).toBe(false);

    const menuBtn = page.getByRole('button', { name: 'Toggle navigation menu' });
    await menuBtn.click();
    await expect(page.locator('#mobile-nav-drawer')).toBeVisible();
  });
});
