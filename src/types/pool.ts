/** 渠道信息 */
export interface Channel {
  id: string
  name: string
  provider: string
  status: 'active' | 'disabled' | 'error'
  weight: number
  balance: number
  usageToday: number
  usageTotal: number
  createdAt: string
  lastUsedAt: string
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
  channels: string[]
  strategy: 'round-robin' | 'weighted' | 'priority'
}
