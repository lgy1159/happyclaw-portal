/** 健康评分响应 */
export interface HealthScore {
  score: number
  level: 'HEALTHY' | 'WARNING' | 'CRITICAL'
  dimensions: DimensionScore[]
  timestamp: string
}

/** 5 维评分 */
export interface DimensionScore {
  name: string
  score: number
  weight: number
  details: string
}

/** 指标数据点 */
export interface MetricPoint {
  timestamp: string
  value: number
}

/** 指标定义 */
export interface Metric {
  name: string
  label: string
  unit: string
  current: number
  history: MetricPoint[]
}

/** 告警条目 */
export interface Alert {
  id: string
  level: 'info' | 'warning' | 'critical'
  message: string
  source: string
  timestamp: string
  resolved: boolean
}

/** 服务状态 */
export interface ServiceStatus {
  name: string
  status: 'up' | 'down' | 'degraded'
  latency: number
  url: string
}
