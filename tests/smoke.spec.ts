import { test, expect, type Page } from '@playwright/test'

// Collect console errors during each test
let consoleErrors: string[]

test.beforeEach(async ({ page }) => {
  consoleErrors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text())
    }
  })
})

// Helper: filter out expected/benign console errors (e.g. failed API fetches to backends that aren't running)
function unexpectedErrors(): string[] {
  return consoleErrors.filter(
    (e) =>
      !e.includes('Failed to fetch') &&
      !e.includes('ERR_CONNECTION_REFUSED') &&
      !e.includes('NetworkError') &&
      !e.includes('net::ERR_') &&
      !e.includes('AxiosError')
  )
}

// ---------- Page load smoke tests ----------

test.describe('Page loads', () => {
  test('Dashboard page loads and shows title', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/HappyClaw/)
    // Dashboard should render some visible content
    await expect(page.locator('body')).toBeVisible()
  })

  test('Monitor page loads', async ({ page }) => {
    await page.goto('/monitor')
    await expect(page.locator('body')).toBeVisible()
    // The page heading or some content should be present
    await page.waitForLoadState('networkidle')
  })

  test('Pool Channels page loads', async ({ page }) => {
    await page.goto('/pool/channels')
    await expect(page.locator('body')).toBeVisible()
    await page.waitForLoadState('networkidle')
  })

  test('Guardian page loads', async ({ page }) => {
    await page.goto('/guardian/logs')
    await expect(page.locator('body')).toBeVisible()
    await page.waitForLoadState('networkidle')
  })

  test('Chaos page loads', async ({ page }) => {
    await page.goto('/chaos')
    await expect(page.locator('body')).toBeVisible()
    await page.waitForLoadState('networkidle')
  })

  test('Frontend Monitor page loads', async ({ page }) => {
    await page.goto('/frontend')
    await expect(page.locator('body')).toBeVisible()
    await page.waitForLoadState('networkidle')
  })
})

// ---------- Navigation sidebar ----------

test.describe('Sidebar navigation', () => {
  test('Sidebar is visible with correct nav links', async ({ page }) => {
    await page.goto('/')

    const sidebar = page.locator('aside')
    await expect(sidebar).toBeVisible()

    // Check brand
    await expect(sidebar.getByText('HappyClaw')).toBeVisible()
    await expect(sidebar.getByText('Portal')).toBeVisible()

    // Check key nav items exist (using Chinese labels from the sidebar)
    const expectedLabels = [
      '仪表盘',
      '监控中心',
      '告警管理',
      '渠道管理',
      '渠道组',
      'Token 管理',
      '用量分析',
      '审计日志',
      '安全设置',
      '安全测试',
      '前端监控',
    ]

    for (const label of expectedLabels) {
      await expect(sidebar.getByText(label, { exact: true })).toBeVisible()
    }
  })

  test('Clicking nav links navigates to correct pages', async ({ page }) => {
    await page.goto('/')

    // Click "监控中心" and verify URL
    await page.locator('aside').getByText('监控中心', { exact: true }).click()
    await expect(page).toHaveURL(/\/monitor/)

    // Click "渠道管理" and verify URL
    await page.locator('aside').getByText('渠道管理', { exact: true }).click()
    await expect(page).toHaveURL(/\/pool\/channels/)

    // Click "安全测试" and verify URL
    await page.locator('aside').getByText('安全测试', { exact: true }).click()
    await expect(page).toHaveURL(/\/chaos/)
  })
})

// ---------- Console errors ----------

test.describe('No unexpected console errors', () => {
  const pages = [
    { name: 'Dashboard', path: '/' },
    { name: 'Monitor', path: '/monitor' },
    { name: 'Pool Channels', path: '/pool/channels' },
    { name: 'Guardian', path: '/guardian/logs' },
    { name: 'Chaos', path: '/chaos' },
    { name: 'Frontend Monitor', path: '/frontend' },
  ]

  for (const p of pages) {
    test(`${p.name} has no unexpected console errors`, async ({ page }) => {
      await page.goto(p.path)
      await page.waitForLoadState('networkidle')
      const errors = unexpectedErrors()
      expect(errors).toEqual([])
    })
  }
})
