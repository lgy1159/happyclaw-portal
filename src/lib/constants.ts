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

/** 轮询间隔（毫秒） */
export const POLL_INTERVAL = 30_000

/** 图表颜色方案 */
export const CHART_COLORS = [
  '#0d9488', // teal-600
  '#10b981', // emerald-500
  '#06b6d4', // cyan-500
  '#0ea5e9', // sky-500
  '#6366f1', // indigo-500
  '#8b5cf6', // violet-500
  '#ec4899', // pink-500
  '#f59e0b', // amber-500
] as const
