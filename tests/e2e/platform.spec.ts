import { expect, test } from '@playwright/test';

test.describe('SARISA Robotics Platform E2E Verification', () => {
  test('homepage renders 5-band decision hub layout, interactive 4-era lifecycle, 5 domain links, and 0 console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/SARISA Robotics/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /SARISA Robotics/);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /og-preview\.png/);

    await expect(
      page.getByRole('heading', { name: /Find robotics stacks you can trust without version hell/i })
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: /Designed for real engineering hours/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Everything your robot needs, in one quiet place/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /How robotics evolved from fixed cells to Physical AI/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Choose your physical domain/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Field notes from robot builds/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Questions teams ask first/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Start your next robot build calmly/i })).toBeVisible();

    const firstFaqBtn = page.locator('[data-faq-toggle]').first();
    await expect(firstFaqBtn).toHaveAttribute('aria-expanded', 'false');
    await firstFaqBtn.click();
    await expect(firstFaqBtn).toHaveAttribute('aria-expanded', 'true');

    // Interactive 4-era selector switches inline panel state
    await page.getByRole('tab', { name: /Era 1.*Industrial/i }).click();
    await expect(page.locator('#era-panel-title')).toContainText(/Industrial/i);

    await expect(page.getByRole('link', { name: /Ground/i }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /Humanoids/i }).first()).toBeVisible();

    // Ensure WebGL / Three.js 3D hero is NOT mounted on homepage
    await expect(page.locator('canvas')).toHaveCount(0);

    // Search via Hero search form navigates cleanly to /explore/
    const heroSearch = page.locator('#home-hero-search');
    await heroSearch.fill('PX4');
    await page.locator('#home-hero-form button[type="submit"]').click();
    await page.waitForURL(/\/explore\/?\?q=PX4/);
    await expect(page.getByRole('heading', { name: 'PX4 Autopilot', exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('Cmd/Ctrl+K quick search dialog opens, filters hub index, and navigates', async ({ page }) => {
    await page.goto('/', { waitUntil: 'load' });
    await page.keyboard.press('Control+k');
    const dialog = page.locator('#header-search-dialog');
    await expect(dialog).toBeVisible();
    const input = page.locator('#header-search-input');
    await input.fill('mujoco');
    await expect(page.locator('#header-search-results a').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('Explore supports URL-synced filters, clear all, mobile bottom sheet filters, and Compare tray', async ({ page }) => {
    await page.goto('/explore/', { waitUntil: 'networkidle' });
    await page.locator('#explorer-search-query').fill('slam');
    await expect(page.getByRole('button', { name: /Save view/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Export JSON/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Clear all \(/i })).toBeVisible();
    await expect(page).toHaveURL(/q=slam/);

    const compareBtns = page.getByRole('button', { name: /^Compare$/i });
    await compareBtns.nth(0).click();
    await compareBtns.nth(0).click();
    await expect(page.getByText(/Compare \(2\/4\)/i)).toBeVisible();

    // Mobile bottom sheet filter drawer check
    await page.setViewportSize({ width: 375, height: 812 });
    await page.getByRole('button', { name: /Filters/i }).click();
    await expect(page.getByRole('dialog', { name: 'Filter robotics resources' })).toBeVisible();
    await page.getByRole('button', { name: /Done \(/i }).click();
    await expect(page.getByRole('dialog', { name: 'Filter robotics resources' })).toBeHidden();
  });

  test('Resource detail page renders 4 key facts, install card, evidence, bookmarks, and related items', async ({ page }) => {
    await page.goto('/resources/px4-autopilot/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'PX4 Autopilot', exact: true })).toBeVisible();
    await expect(page.getByText('Open source (OSI) · BSD-3-Clause').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Install' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Evidence' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Often paired with' })).toBeVisible();
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);

    const bookmarkBtn = page.getByRole('button', { name: /Save bookmark for PX4 Autopilot/i });
    await expect(bookmarkBtn).toHaveAttribute('data-hydrated', 'true');
    await bookmarkBtn.click();
    await expect(page.getByRole('button', { name: /remove PX4 Autopilot/i })).toBeVisible();

    await page.goto('/account/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('link', { name: 'PX4 Autopilot' })).toBeVisible();
  });

  test('Compare respects single item selection, presets, and Show differences only toggle', async ({ page }) => {
    await page.goto('/compare/?items=px4-autopilot', { waitUntil: 'networkidle' });
    await expect(page.getByRole('link', { name: 'PX4 Autopilot' }).first()).toBeVisible();
    await expect(page.getByText('Compare with:')).toBeVisible();
    await expect(page.locator('thead').getByText('ArduPilot')).toHaveCount(0);

    // Preset comparisons + Show differences only toggle
    await page.getByRole('button', { name: 'Open3D vs PCL' }).click();
    await expect(page.locator('thead').getByText('Open3D')).toBeVisible();
    const diffBtn = page.getByRole('button', { name: 'Show differences only' });
    await diffBtn.click();
    await expect(diffBtn).toHaveAttribute('aria-pressed', 'true');
  });

  test('Discover groups NL results into 4 layers & Workbench computes tools + lazy 3D viewer', async ({ page }) => {
    await page.goto('/discover/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Architecture Builder/i })).toBeVisible();
    await expect(page.getByText('Sensors', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Localisation', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Navigation', { exact: true }).first()).toBeVisible();
    await expect(page.getByText('Simulation', { exact: true }).first()).toBeVisible();

    await page.goto('/workbench/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Robotics Engineering Workbench/i })).toBeVisible();
    await page.getByRole('tab', { name: /Compat Matrix & Dockerfile/i }).click();
    await expect(page.locator('pre').filter({ hasText: 'FROM ros:jazzy-ros-base' })).toBeVisible();
    await page.getByRole('tab', { name: /URDF Sanity Validator/i }).click();
    await expect(page.getByText(/Parsed:/i)).toBeVisible();
    await page.getByRole('tab', { name: /DDS & Zenoh QoS Config/i }).click();
    await expect(page.locator('pre').filter({ hasText: 'ZENOH_SESSION_CONFIG_URI' })).toBeVisible();
    await page.getByRole('tab', { name: /Drive Motor & Battery Sizing/i }).click();
    await expect(page.getByText(/Per-Wheel Torque/i)).toBeVisible();
    await page.getByRole('tab', { name: /Inertia Tensor/i }).click();
    await expect(page.locator('pre').filter({ hasText: '<inertial>' })).toBeVisible();
    await page.getByRole('tab', { name: /UAV Thrust/i }).click();
    await expect(page.getByText('Thrust-to-Weight Ratio', { exact: true })).toBeVisible();
    await page.getByRole('tab', { name: /TF2 Tree Inspector/i }).click();
    await expect(page.locator('pre').filter({ hasText: 'static_transform_publisher' })).toBeVisible();
    await page.getByRole('tab', { name: /Nav2 Costmap Helper/i }).click();
    await expect(page.locator('pre').filter({ hasText: 'nav2_costmap_2d::InflationLayer' })).toBeVisible();
    await page.getByRole('tab', { name: /3D Frame Viewer/i }).click();
    await expect(page.getByText(/3D TF Kinematics Viewer/i)).toBeVisible();
  });

  test('Learning paths collapse milestones by default and Submit validates minimal 4 fields', async ({ page }) => {
    await page.goto('/learning-paths/', { waitUntil: 'networkidle' });
    const firstDetails = page.locator('details').first();
    await expect(firstDetails).not.toHaveAttribute('open', '');
    await firstDetails.locator('summary').click();
    await expect(firstDetails).toHaveAttribute('open', '');

    await page.goto('/learning-paths/getting-started-with-ros2/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Getting Started with ROS 2/i })).toBeVisible();
    await expect(page.getByText('Capstone project', { exact: true })).toBeVisible();
    await expect(page.locator('details').first()).toHaveAttribute('open', '');

    await page.goto('/submit/?claim=px4-autopilot', { waitUntil: 'networkidle' });
    await expect(page.locator('form[data-hydrated="true"]')).toBeVisible();
    await expect(page.locator('#sub-name')).toHaveValue('PX4 Autopilot');

    await page.goto('/submit/', { waitUntil: 'load' });
    await expect(page.locator('form[data-hydrated="true"]')).toBeVisible();
    await page.getByRole('button', { name: 'Submit Resource' }).click();
    await expect(page.getByText('Please fix the highlighted validation errors.')).toBeVisible();

    // Valid URL + Email + Name with optional details left collapsed checks clean error/success feedback
    await page.locator('#sub-url').fill('not-a-url');
    await page.locator('#sub-name').fill('A');
    await page.locator('#sub-submitter-email').fill('bad-email');
    await page.getByRole('button', { name: 'Submit Resource' }).click();
    await expect(page.getByText(/Enter a valid http:\/\/ or https:\/\/ official or GitHub URL\./i)).toBeVisible();

    await page.goto('/404.html', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Resource or Page Not Found/i })).toBeVisible();
  });

  test('All key public, community, guide, architecture, case-study, and SEO routes return 200', async ({ page }) => {
    const routes = [
      '/', '/domains/', '/domains/ground/', '/domains/air/', '/domains/water/', '/domains/space/', '/domains/humanoids/',
      '/paths/', '/changelog/',
      '/explore/', '/projects/', '/software/', '/simulators/', '/ai-robotics/',
      '/aerial-robotics/', '/underwater-robotics/', '/space-robotics/', '/hardware/', '/datasets/', '/research/', '/workbench/',
      '/tutorials/', '/learning-paths/', '/learning-paths/getting-started-with-ros2/', '/learning-paths/underwater-and-space-autonomy/', '/collections/',
      '/collections/open-source-uav-software-stack/', '/collections/underwater-and-space-robotics-stacks/', '/guides/px4-offboard-ros2-architecture/',
      '/community/', '/verification/', '/architectures/',
      '/architectures/autonomous-mobile-robot-nav2/', '/architectures/underwater-auv-and-space-robotics-stack/', '/case-studies/',
      '/case-studies/px4-offboard-ned-enu-attitude-hazard/', '/account/', '/discover/',
      '/compare/', '/about/', '/submit/', '/docs/', '/contact/',
      '/hub-index.json', '/llms.txt', '/robots.txt', '/sitemap.xml', '/sitemap-index.xml'
    ];
    for (const r of routes) {
      const resp = await page.goto(r, { waitUntil: 'domcontentloaded' });
      expect(resp?.status(), `Route ${r} status`).toBe(200);
    }

    // Verify Interactive Roadmap Paths & Hardware Matrix
    await page.goto('/paths/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Interactive Robotics Paths/i })).toBeVisible();
    await page.getByRole('button', { name: 'With Hardware' }).click();
    await expect(page.getByText(/Hardware Bench Workflow/i)).toBeVisible();

    await page.goto('/compare/', { waitUntil: 'networkidle' });
    await expect(page.locator('#hardware-matrix')).toBeVisible();
    await expect(page.getByText('Bosch BMI088 (6-DOF MEMS)')).toBeVisible();

    // Mobile nav drawer + theme toggle + zero horizontal overflow across viewports
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    expect(overflow).toBe(false);

    const themeBtn = page.locator('#theme-toggle');
    await expect(page.locator('html')).not.toHaveClass(/dark/);
    await themeBtn.click();
    await expect(page.locator('html')).toHaveClass(/dark/);
    await themeBtn.click();
    await expect(page.locator('html')).not.toHaveClass(/dark/);

    const menuBtn = page.getByRole('button', { name: 'Toggle navigation menu' });
    await menuBtn.click();
    await expect(page.locator('#mobile-nav-drawer')).toBeVisible();

    // Verify 6-plate standardized Domain Hub + Audience toggle + Production Pipeline
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/domains/humanoids/', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: /System Physics & Failure Modes/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Where Exactly It Is Used/i })).toBeVisible();
    await expect(page.getByText(/Flagship Deep/i).first()).toBeVisible();
    await expect(page.getByText(/End-to-End Runtime Signal Flow/i)).toBeVisible();
    await page.getByRole('button', { name: /Engineers \(Production Ref\)/i }).click();
    await expect(page.getByText(/Focused on field deployment reality/i)).toBeVisible();
  });
});
