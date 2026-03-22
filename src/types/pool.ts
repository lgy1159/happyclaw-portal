/** 渠道信息（增强版，参考 New-API） */
export interface Channel {
  id: string
  name: string
  provider: string
  status: 'active' | 'disabled' | 'error'
  weight: number
  priority: number
  balance: number
  usageToday: number
  usageTotal: number
  costToday: number
  costTotal: number
  models: string[]
  baseUrl: string
  apiKey: string
  rpmLimit: number
  tpmLimit: number
  avgLatency: number
  createdAt: string
  lastUsedAt: string
  lastTestAt: string
  testStatus: 'success' | 'failed' | 'untested'
}

/** 渠道用量数据点 */
export interface UsagePoint {
  date: string
  requests: number
  tokens: number
  cost: number
}

/** 渠道组 */
export interface ChannelGroup {
  id: string
  name: string
  modelPattern: string
  strategy: 'round-robin' | 'weighted' | 'failover'
  channels: string[]
  channelCount: number
  createdAt: string
}

/** 下游分发 Token */
export interface PoolToken {
  id: string
  name: string
  key: string
  status: 'active' | 'disabled' | 'expired'
  groupId: string
  groupName: string
  quotaDaily: number
  quotaMonthly: number
  quotaTotal: number
  usedDaily: number
  usedMonthly: number
  usedTotal: number
  ipWhitelist: string[]
  expiresAt: string
  createdAt: string
  lastUsedAt: string
}

/** 用量分析 — 按维度分类 */
export interface UsageByDimension {
  name: string
  requests: number
  tokens: number
  cost: number
}

/** 实时请求日志 */
export interface RequestLog {
  id: string
  timestamp: string
  channel: string
  model: string
  user: string
  tokens: number
  latency: number
  status: 'success' | 'error'
  errorMsg?: string
}
