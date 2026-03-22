/** 健康评分等级阈值 */
export const HEALTH_LEVELS = {
  HEALTHY: 90,
  WARNING: 70,
  CRITICAL: 50,
} as const

/** 健康等级对应颜色 */
export function getHealthColor(score: number): string {
  if (score >= HEALTH_LEVELS.HEALTHY) return 'text-green-500'
  if (score >= HEALTH_LEVELS.WARNING) return 'text-amber-500'
  return 'text-red-500'
}

/** 健康等级对应背景色 */
export function getHealthBg(score: number): string {
  if (score >= HEALTH_LEVELS.HEALTHY) return 'bg-green-500'
  if (score >= HEALTH_LEVELS.WARNING) return 'bg-amber-500'
  return 'bg-red-500'
}

/** 健康等级对应标签 */
export function getHealthLabel(score: number): string {
  if (score >= HEALTH_LEVELS.HEALTHY) return 'HEALTHY'
  if (score >= HEALTH_LEVELS.WARNING) return 'WARNING'
  return 'CRITICAL'
}

/** 侧边栏导航项 */
export const NAV_ITEMS = [
  { path: '/', label: '仪表盘', icon: 'LayoutDashboard' },
  { path: '/monitor', label: '监控', icon: 'Activity' },
  { path: '/alerts', label: '告警', icon: 'Bell' },
  { path: '/pool', label: '号池', icon: 'Database' },
  { path: '/guardian', label: '网关', icon: 'Shield' },
  { path: '/chaos', label: '安全测试', icon: 'Bug' },
  { path: '/frontend', label: '前端监控', icon: 'Monitor' },
] as const

/** 轮询间隔（毫秒） */
export const POLL_INTERVAL = 30_000
