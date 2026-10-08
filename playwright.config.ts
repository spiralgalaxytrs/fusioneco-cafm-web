import { defineConfig } from '@playwright/test';

/**
 * Site QA: route sweep (console, network, images, overflow, headings), navigation flows and
 * screenshots. Runs against a production build:  npm run build && npm run test:e2e
 * Uses the locally installed Chrome, so no browser download is needed.
 */
const PORT = Number(process.env.QA_PORT ?? 3457);

export default defineConfig({
    testDir: './e2e',
    outputDir: './test-results',
    timeout: 90_000,
    fullyParallel: true,
    workers: 4,
    reporter: [['list']],
    use: {
        baseURL: `http://localhost:${PORT}`,
        channel: 'chrome',
        headless: true,
    },
    webServer: {
        command: `npx next start -p ${PORT}`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: true,
        timeout: 60_000,
    },
});
