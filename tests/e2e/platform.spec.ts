import { expect, test } from '@playwright/test';

test.describe('SARISA Robotics Platform E2E Verification', () => {
  test('homepage renders hero, search, categories, aerial spotlight, SEO metadata, and zero console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page).toHaveTitle(/SARISA Robotics/);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /sarisarobotics\.pages\.dev/);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /SARISA Robotics/);

    await expect(page.getByRole('heading', { name: /Verified Open Stacks for ROS 2, Aerial & Physical AI/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Explore Robotics Categories' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Aerial Robotics & UAS Ecosystem' })).toBeVisible();

    // Interactive 3D Robotics Kinematics Inspector + Manual Joint Sliders
    await page.getByRole('tab', { name: '6-DOF Arm' }).click();
    await expect(page.getByText(/MoveIt 2 · ros2_control/)).toBeVisible();
    await page.getByLabel('Joint 1 Base Yaw').fill('45');
    await expect(page.getByText(/J1 45°/)).toBeVisible();
    await page.getByRole('tab', { name: 'AMR Rover' }).click();
    await expect(page.getByText(/Nav2 · SLAM Toolbox/)).toBeVisible();
    await expect(page.getByRole('button', { name: /Copy ROS2 TF CLI/i })).toBeVisible();
    await page.getByRole('button', { name: /Pause 3D simulation motion/i }).click();
    await expect(page.getByRole('button', { name: /Resume 3D simulation motion/i })).toBeVisible();

    // Interactive Hugging-Face-style Robotics Hub Registry Switcher + Verified OSI Only toggle
    await page.getByRole('tab', { name: /Models & VLA/i }).click();
    await expect(page.getByRole('link', { name: /openvla\/openvla/i })).toBeVisible();
    await page.getByRole('button', { name: /Verified OSI Only/i }).click();
    await page.getByRole('tab', { name: /Simulators/i }).click();
    await expect(page.getByRole('link', { name: /Genesis-Embodied-AI\/genesis-world/i })).toBeVisible();

    await page.getByPlaceholder('Search robotics projects, tools, frameworks, simulators...').fill('Nav2');
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    await expect(page).toHaveURL(/\/explore\/?\?q=Nav2/);
    await expect(page.getByRole('link', { name: /Nav2 \(ROS 2 Navigation Framework\)/i })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('multi-filter search and natural-language intent detection work on /explore', async ({ page }) => {
    await page.goto('/explore', { waitUntil: 'networkidle' });
    await page.locator('#explorer-search-query').fill('open source mobile robot ROS2 Jazzy Gazebo');
    await expect(page.getByRole('button', { name: 'Apply Smart Filters' })).toBeVisible();
    await page.getByRole('button', { name: 'Apply Smart Filters' }).click();
    await expect(page.getByText(/verified resource/i)).toBeVisible();

    await page.locator('#explorer-search-query').fill('nonexistent-robot-package-xyz');
    await expect(page.getByText('No matching robotics resources found')).toBeVisible();
    await expect(page.getByRole('button', { name: /Remove Query/i })).toBeVisible();
    await page.getByRole('button', { name: 'Clear all filters' }).click();
    await expect(page.getByText('No matching robotics resources found')).toBeHidden();

    const compareBtns = page.getByRole('button', { name: '+ Compare' });
    await compareBtns.nth(0).click();
    await compareBtns.nth(0).click();
    await expect(page.getByText(/COMPARE TRAY \(2\/4\)/i)).toBeVisible();
  });

  test('resource detail page shows verified metadata, AI brief disclaimer, bookmarks, and complementary stacks', async ({ page }) => {
    await page.goto('/resources/px4-autopilot', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { level: 1, name: 'PX4 Autopilot', exact: true })).toBeVisible();
    await expect(page.getByText('OSI-Approved (BSD-3-Clause)').first()).toBeVisible();
    await expect(page.getByText('Generated Engineering Summary (derived from verified metadata)')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Complementary Stack Pairings' })).toBeVisible();
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);

    // Bookmark persistence across /resources -> /account
    const bookmarkBtn = page.getByRole('button', { name: 'Bookmark PX4 Autopilot' });
    await expect(bookmarkBtn).toHaveAttribute('data-hydrated', 'true');
    await bookmarkBtn.click();
    await expect(page.getByRole('button', { name: 'Remove PX4 Autopilot from bookmarks' })).toBeVisible();

    await page.goto('/account', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Saved Bookmarks \(1\)/ })).toBeVisible();
    await expect(page.getByRole('link', { name: 'PX4 Autopilot' })).toBeVisible();

    // Create and verify local personal collection
    await page.getByPlaceholder('Collection title (e.g., My Quadrotor Autonomy Stack)').fill('UAV Test Stack');
    await page.getByRole('button', { name: 'Save Collection' }).click();
    await expect(page.getByRole('heading', { name: 'UAV Test Stack' })).toBeVisible();

    // Unverified license case clearly distinguished
    await page.goto('/resources/pixhawk-hardware');
    await expect(page.getByText('No explicit LICENSE file verified upstream').first()).toBeVisible();
  });

  test('Phase 5 intelligent discovery (/discover) and comparator (/compare) work end-to-end', async ({ page }) => {
    await page.goto('/discover', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Intelligent Discovery/i })).toBeVisible();
    await expect(page.getByText(/Interpreted Technical Constraints/i)).toBeVisible();

    await page.getByRole('button', { name: 'Architecture Builder & Stack BOM' }).click();
    await expect(page.getByRole('heading', { name: /Autonomy, Navigation & Flight Control/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Copy ros2\.repos BOM/i })).toBeVisible();

    await page.getByRole('button', { name: 'Project Learning Roadmap' }).click();
    await expect(page.getByText(/Generated Learning Roadmap/i)).toBeVisible();

    await page.goto('/compare', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Robotics Project & Stack Comparator/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /Diffs Highlighted/i })).toBeVisible();
    await page.getByRole('button', { name: 'Simulators (Gazebo vs MuJoCo vs Webots vs Isaac Sim)' }).click();
    await expect(page.getByRole('link', { name: 'MuJoCo', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Webots', exact: true })).toBeVisible();
  });

  test('all directory, community, guide, collection, and SEO routes return 200', async ({ page }) => {
    for (const path of [
      '/projects',
      '/software',
      '/simulators',
      '/ai-robotics',
      '/aerial-robotics',
      '/hardware',
      '/datasets',
      '/research',
      '/tutorials',
      '/learning-paths',
      '/collections',
      '/collections/open-source-uav-software-stack',
      '/guides/px4-offboard-ros2-architecture',
      '/community',
      '/verification',
      '/architectures',
      '/architectures/autonomous-mobile-robot-nav2',
      '/case-studies',
      '/case-studies/px4-offboard-ned-enu-attitude-hazard',
      '/account',
      '/discover',
      '/compare',
      '/workbench',
      '/about',
      '/docs',
      '/contact',
      '/hub-index.json',
      '/llms.txt',
      '/robots.txt',
      '/sitemap-index.xml',
      '/favicon.ico'
    ]) {
      const resp = await page.goto(path);
      expect(resp?.status(), `Route ${path} returned non-200`).toBe(200);
    }
  });

  test('submit validation blocks invalid forms and admin protects unauthenticated access', async ({ page }) => {
    await page.goto('/submit', { waitUntil: 'load' });
    await expect(page.locator('form[data-hydrated="true"]')).toBeVisible();
    await page.getByRole('button', { name: 'Submit for Moderation' }).click();
    await expect(page.getByText('Please fix the highlighted validation errors.')).toBeVisible();

    await page.goto('/admin', { waitUntil: 'networkidle' });
    await expect(
      page.getByText(/Supabase Backend Not Configured|Administrator Sign-In/i)
    ).toBeVisible();
  });

  test('mobile viewport renders responsive navigation drawer', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const hasOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(hasOverflow).toBe(false);
    const menuBtn = page.getByRole('button', { name: 'Open navigation menu' });
    await expect(menuBtn).toBeVisible();
    await menuBtn.click();
    await expect(page.locator('#mobile-nav-drawer')).toBeVisible();
  });

  test('workbench calculators, About founder credit, and Hub YAML card work cleanly', async ({ page }) => {
    await page.goto('/about', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: 'Sarisa Sai Dinesh' })).toBeVisible();

    await page.goto('/workbench', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /SARISA Robotics Workbench/i })).toBeVisible();
    await page.getByRole('tab', { name: /URDF Inertia Tensor/i }).click();
    await expect(page.locator('pre').filter({ hasText: '<inertial>' })).toBeVisible();

    await page.getByRole('tab', { name: /Diff-Drive Kinematics/i }).click();
    await expect(page.locator('pre').filter({ hasText: 'diff_drive_base_controller' })).toBeVisible();

    await page.getByRole('tab', { name: /UAV Thrust & Flight/i }).click();
    await expect(page.getByText(/Thrust-to-Weight Ratio/i)).toBeVisible();

    await page.goto('/community', { waitUntil: 'networkidle' });
    await expect(page.getByText(/Top Verified Maintainer Orgs/i)).toBeVisible();
    await expect(page.getByText(/No opted-in public developer profiles/i)).toHaveCount(0);

    await page.goto('/verification', { waitUntil: 'networkidle' });
    await expect(page.getByRole('heading', { name: /Verification Methodology/i })).toBeVisible();

    await page.goto('/learning-paths', { waitUntil: 'networkidle' });
    const firstCheck = page.getByRole('button', { name: /Structure modular ROS 2 workspaces/i });
    await firstCheck.click();
    await expect(page.getByText(/1\/4 done \(25%\)/i)).toBeVisible();
    await expect(page.getByText(/HANDS-ON CAPSTONE DELIVERABLE/i).first()).toBeVisible();

    await page.goto('/', { waitUntil: 'networkidle' });
    const themeToggle = page.locator('#theme-toggle');
    const initiallyDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    await themeToggle.click();
    const afterToggleDark = await page.evaluate(() => document.documentElement.classList.contains('dark'));
    expect(afterToggleDark).toBe(!initiallyDark);
    await themeToggle.click();

    await page.goto('/resources/openvla', { waitUntil: 'networkidle' });
    await expect(page.getByText('openvla/openvla').first()).toBeVisible();
    await page.getByRole('tab', { name: 'YAML Card' }).click();
    await expect(page.getByText(/hub_id: "openvla\/openvla"/)).toBeVisible();
  });
});
