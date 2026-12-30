import { expect, test } from '@playwright/test';

test.describe('SARISA Robotics & Sarisa Sai Dinesh Platform E2E Verification', () => {
  test('hero studio profile, light/dark toggle, unclipped bottom full name, Mission Archive modal & 0 console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page).toHaveTitle(/Sarisa Sai Dinesh/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-preview\.png/);

    // Fixed 58px Navigation check + full name + Theme toggle
    const header = page.locator('header').first();
    const headerBox = await header.boundingBox();
    expect(headerBox?.height).toBe(58);
    await expect(page.getByRole('link', { name: /SARISA SAI DINESH/i })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Services', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Missions', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'UAS Stack', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Workbench', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Explore', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Hire for UAV project', exact: true })).toBeVisible();
    await expect(page.locator('#theme-toggle')).toBeVisible();

    // Verify Light / Dark toggle switches cleanly, persists, and keeps Hero showcase metrics dark-contrasted in Light mode
    const initiallyDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    expect(initiallyDark).toBe(true);
    await page.locator('#theme-toggle').click();
    await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(false);
    const autopilotTileContrast = await page.getByText('PX4 · ArduPilot', { exact: true }).evaluate((el) => ({
      color: getComputedStyle(el).color,
      bg: getComputedStyle(el.parentElement!).backgroundColor
    }));
    expect(autopilotTileContrast.color).toBe('rgb(241, 236, 228)');
    expect(autopilotTileContrast.bg).not.toBe('rgb(245, 247, 251)');
    expect(autopilotTileContrast.bg).not.toBe('rgb(255, 255, 255)');
    await page.reload({ waitUntil: 'networkidle' });
    expect(await page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(false);
    await page.locator('#theme-toggle').click();
    await expect.poll(() => page.evaluate(() => document.documentElement.classList.contains('dark'))).toBe(true);

    // Hero showcases clean studio portrait with NO 3D UAV Twin tab and NO SIM PREVIEW overlay
    const portrait = page.locator('#commander-studio-portrait');
    await expect(portrait).toBeVisible();
    const portraitStats = await portrait.evaluate((el) => ({
      src: el.getAttribute('src') || '',
      naturalWidth: (el as HTMLImageElement).naturalWidth,
      complete: (el as HTMLImageElement).complete
    }));
    expect(portraitStats.src).toContain('/images/dinesh-portrait-dark.jpg');
    expect(portraitStats.complete).toBe(true);
    expect(portraitStats.naturalWidth).toBeGreaterThanOrEqual(480);

    await expect(page.getByText('3+ YRS', { exact: true })).toBeVisible();
    await expect(page.getByText('4 IDEX', { exact: true })).toBeVisible();
    await expect(page.getByText('AIR 4', { exact: true })).toBeVisible();
    await expect(page.getByText('ROS · ROS 2', { exact: true })).toBeVisible();
    await expect(page.getByText(/3D UAV Twin/i)).toHaveCount(0);
    await expect(page.getByText(/SIM PREVIEW/i)).toHaveCount(0);

    // Storyboard sections: proof-bar -> services-strip -> missions -> engagement -> statement -> workbench-briefing
    await expect(page.locator('#proof-bar')).toBeVisible();
    await expect(page.locator('#services-strip')).toBeVisible();
    await expect(page.locator('#engagement')).toBeVisible();
    await page.locator('#workbench-briefing').scrollIntoViewIfNeeded();
    await expect(page.locator('#workbench-briefing h2')).toBeVisible();

    // Footer renders complete full name without horizontal clipping & uses <p> not <h2> column titles
    const footerName = page.locator('#footer-full-name');
    await footerName.scrollIntoViewIfNeeded();
    await expect(footerName).toHaveText('SARISA SAI DINESH');
    await expect(page.locator('footer h2')).toHaveCount(0);
    const footerBox = await footerName.boundingBox();
    expect(footerBox).not.toBeNull();
    expect(footerBox!.x).toBeGreaterThanOrEqual(0);
    expect(footerBox!.x + footerBox!.width).toBeLessThanOrEqual(1440);

    // Mission Archive filtering & accessible pipeline modal
    const missionsSection = page.locator('#missions');
    await missionsSection.scrollIntoViewIfNeeded();
    await page.getByRole('tab', { name: 'BVLOS Delivery', exact: true }).click();
    await expect(page.getByRole('heading', { name: /Autonomous BVLOS Delivery, 4G Telemetry & Docking/i })).toBeVisible();
    await page.getByRole('tab', { name: 'ALL', exact: true }).click();
    await page.getByRole('button', { name: /Inspect Pipeline/i }).first().click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText(/Autonomy Signal Chain/i)).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();

    // Resume experience rows & no false OSI labels or sensitive legacy wording
    await expect(page.getByText(/Arka Aerospace/i).first()).toBeVisible();
    await expect(page.getByText(/Skye Air Mobility/i).first()).toBeVisible();
    await expect(page.getByText(/GNA University/i).first()).toBeVisible();
    await expect(page.getByText(/Open source \(OSI\)/i)).toHaveCount(0);
    await expect(page.getByText(/Kamikazi/i)).toHaveCount(0);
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

  test('reduced motion renders content immediately without hidden reveal blocks', async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await ctx.newPage();
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('#commander-studio-portrait')).toBeVisible();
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

  test('Freelance intake, contact topic preselection, case-study diagrams, hydration & heading rules work cleanly', async ({ page }) => {
    // 1. /aerial-robotics/ and /explore/ must have 0 console/pageerrors (React #418 fixed), single h1, and #multirotor-modules anchor
    for (const checkRoute of ['/aerial-robotics/', '/explore/', '/tutorials/']) {
      const routeErrors: string[] = [];
      const onPageErr = (err: Error) => routeErrors.push(err.message);
      const onConsole = (msg: { type(): string; text(): string }) => {
        if (msg.type() === 'error') routeErrors.push(msg.text());
      };
      page.on('pageerror', onPageErr);
      page.on('console', onConsole);
      await page.goto(checkRoute, { waitUntil: 'networkidle' });
      const h1Count = await page.locator('h1').count();
      expect(h1Count, `Single h1 on ${checkRoute}`).toBe(1);
      expect(routeErrors, `Zero console errors on ${checkRoute}`).toEqual([]);
      page.off('pageerror', onPageErr);
      page.off('console', onConsole);
    }

    await page.goto('/aerial-robotics/', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#multirotor-modules')).toBeVisible();

    // 2. /freelance/ packages come before inquiry-form, OfferCatalog JSON-LD, Discuss on Call default, and submission
    await page.goto('/freelance/', { waitUntil: 'networkidle' });
    await expect(page.locator('#audit')).toBeVisible();
    await expect(page.locator('#sitl-sprint')).toBeVisible();
    await expect(page.locator('#precision-landing')).toBeVisible();
    await expect(page.locator('#perception-poc')).toBeVisible();
    await expect(page.locator('#perception-poc')).toContainText('Onboard Edge Vision & GStreamer Pipeline');
    const pkgTop = await page.locator('#packages').evaluate((el) => el.getBoundingClientRect().top);
    const formTop = await page.locator('#inquiry-form').evaluate((el) => el.getBoundingClientRect().top);
    expect(pkgTop).toBeLessThan(formTop);
    await expect(page.locator('select[name="budgetRange"]')).toHaveValue('Discuss on Call');
    const ldText = await page.locator('script[type="application/ld+json"]').first().textContent();
    expect(ldText).toContain('OfferCatalog');

    await page.locator('input[name="name"]').fill('Arjun Rao');
    await page.locator('input[name="email"]').fill('arjun@uav-client.example');
    await page.locator('button[type="submit"]').click();
    await expect(page.getByText(/Brief Prepared · Ref SRQ-/i)).toBeVisible({ timeout: 10000 });
    await expect(page.getByRole('link', { name: 'Open in Email App' })).toHaveAttribute(
      'href',
      /^mailto:sarisasaidinesh2536@gmail\.com\?subject=/
    );

    // 3. /contact/?topic=sitl-sprint preselects unified PKG-02 value, neutral optional defaults, and has tel: link
    await page.goto('/contact/?topic=sitl-sprint', { waitUntil: 'networkidle' });
    await expect(page.locator('select[name="projectType"]')).toHaveValue('PKG-02: Gazebo + PX4/ArduPilot SITL Sprint');
    await expect(page.locator('select[name="budgetRange"]')).toHaveValue('Discuss on Call');
    await expect(page.locator('select[name="airframe"]')).toHaveValue('Not specified yet (Discuss on Call)');
    await expect(page.locator('select[name="autopilot"]')).toHaveValue('Not specified yet (Discuss on Call)');
    await expect(page.locator('a[href^="tel:+91"]').first()).toBeVisible();

    // 4. /404.html renders direct hire & services recovery links
    await page.goto('/404.html', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('link', { name: /View services/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Send project brief/i })).toBeVisible();

    // 5. Header and liquid-glass card retain unprefixed backdrop-filter blur in Chrome
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const glassEffects = await page.evaluate(() => {
      const hdr = document.getElementById('site-header');
      const card = document.querySelector('#proof-bar .glass');
      return {
        headerBlur: hdr ? getComputedStyle(hdr).backdropFilter : '',
        cardBlur: card ? getComputedStyle(card).backdropFilter : ''
      };
    });
    expect(glassEffects.headerBlur).toContain('blur(');
    expect(glassEffects.cardBlur).toContain('blur(');

    // 6. Mission Case Study renders evidence badge, contribution, and inline SVG signal-chain diagram
    await page.goto('/case-studies/x-terminator-counter-uas-interception/', { waitUntil: 'domcontentloaded' });
    await expect(page.getByText('IAF Flight Demo').first()).toBeVisible();
    await expect(page.locator('svg[role="img"]').first()).toBeVisible();

    // 7. Noindex on utility/stub pages
    for (const noindexRoute of ['/submit/', '/account/', '/community/', '/space-robotics/', '/underwater-robotics/']) {
      await page.goto(noindexRoute, { waitUntil: 'domcontentloaded' });
      const robotsContent = await page.locator('meta[name="robots"]').getAttribute('content');
      expect(robotsContent, `noindex on ${noindexRoute}`).toContain('noindex');
    }
  });

  test('All key public, SaaS, resume, guide, architecture, case-study, and SEO routes return 200 with zero mobile overflow', async ({ page }) => {
    const routes = [
      '/', '/freelance/', '/blog/', '/getting-started/', '/domains/', '/domains/air/',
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
      '/case-studies/x-terminator-counter-uas-interception/', '/case-studies/elastic-copter-moving-deck-precision-landing/',
      '/case-studies/px4-offboard-ned-enu-attitude-hazard/', '/account/', '/discover/',
      '/compare/', '/about/', '/submit/', '/docs/', '/contact/',
      '/Sarisa_Sai_Dinesh_Resume.pdf',
      '/hub-index.json', '/llms.txt', '/robots.txt', '/sitemap.xml', '/sitemap-index.xml'
    ];
    for (const r of routes) {
      const resp = await page.goto(r, { waitUntil: 'domcontentloaded' });
      expect(resp?.status(), `Route ${r} status`).toBe(200);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    const mobileCheckRoutes = [
      '/',
      '/freelance/',
      '/contact/',
      '/resources/uas-common-core/',
      '/resources/uas-custom-frame-autonomy-stack/',
      '/resources/uas-fixed-wing-autonomy-stack/',
      '/resources/uas-multirotor-autonomy-stack/',
      '/resources/px4-autopilot/',
      '/case-studies/x-terminator-counter-uas-interception/',
      '/guides/px4-offboard-ros2-architecture/',
      '/architectures/uas-engineering-modular-flight-suite/',
      '/collections/uas-engineering-autonomy-suite/',
      '/docs/'
    ];
    for (const mobileRoute of mobileCheckRoutes) {
      await page.goto(mobileRoute, { waitUntil: 'domcontentloaded' });
      const metrics = await page.evaluate(() => ({
        docSw: document.documentElement.scrollWidth,
        bodySw: document.body.scrollWidth,
        mainSw: document.querySelector('main')?.scrollWidth || 0
      }));
      expect(metrics.docSw, `doc scrollWidth on ${mobileRoute}`).toBeLessThanOrEqual(391);
      expect(metrics.bodySw, `body scrollWidth on ${mobileRoute}`).toBeLessThanOrEqual(391);
      expect(metrics.mainSw, `main scrollWidth on ${mobileRoute}`).toBeLessThanOrEqual(391);
    }

    await page.goto('/', { waitUntil: 'networkidle' });
    const menuBtn = page.getByRole('button', { name: 'Toggle navigation menu' });
    await menuBtn.click();
    await expect(page.locator('#mobile-nav-drawer')).toBeVisible();
  });
});
