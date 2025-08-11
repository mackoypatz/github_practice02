import { test } from '@playwright/test';
import { githubPage } from '../pages/githubPage';

test.beforeEach(async ({ page }) => {
    const mackoy = new githubPage(page);
    await mackoy.gotoWebsite();
    await mackoy.login('student', 'moodle25');
});

test('home', async ({ page }) => {
    const mackoy = new githubPage(page);
    await mackoy.home();
});

test('logout', async ({ page }) => {
    const mackoy = new githubPage(page);
    await mackoy.logout();
});