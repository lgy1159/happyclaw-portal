/** JS 错误条目 */
export interface JsError {
  id: string
  message: string
  stack: string
  url: string
  line: number
  column: number
  count: number
  firstSeen: string
  lastSeen: string
  browser: string
}

/** 页面 Crash 报告 */
export interface CrashReportData {
  id: string
  url: string
  timestamp: string
  reason: string
  memoryUsage: number
  userAgent: string
}

/** 性能指标 */
export interface PerformanceMetric {
  timestamp: string
  lcp: number
  fid: number
  cls: number
  ttfb: number
}

/** 错误趋势数据点 */
export interface ErrorTrendPoint {
  date: string
  jsErrors: number
  crashes: number
  apiErrors: number
}
