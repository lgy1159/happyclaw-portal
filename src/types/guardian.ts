/** 审计日志条目 */
export interface AuditLog {
  id: string
  timestamp: string
  action: string
  userId: string
  ip: string
  path: string
  statusCode: number
  duration: number
  details: string
}

/** 活跃会话 */
export interface Session {
  id: string
  userId: string
  ip: string
  userAgent: string
  createdAt: string
  lastActiveAt: string
  requestCount: number
}

/** 指纹信息 */
export interface Fingerprint {
  hash: string
  ip: string
  userAgent: string
  firstSeen: string
  lastSeen: string
  requestCount: number
  suspicious: boolean
}
