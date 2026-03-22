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

/** IP 规则 */
export interface IpRule {
  id: string
  type: 'whitelist' | 'blacklist'
  value: string
  description: string
  createdAt: string
}

/** 域名白名单 */
export interface DomainRule {
  id: string
  pattern: string
  description: string
  createdAt: string
}

/** CSP 配置 */
export interface CspConfig {
  scriptSrc: string[]
  styleSrc: string[]
  connectSrc: string[]
  imgSrc: string[]
  defaultSrc: string[]
}

/** 限流规则 */
export interface RateLimitRule {
  id: string
  name: string
  scope: 'global' | 'per-user' | 'per-path'
  path?: string
  rpm: number
  tpm: number
  enabled: boolean
}

/** Token 安全配置 */
export interface TokenSecurityConfig {
  serverSecret: string
  tokenTtlMinutes: number
  rotationEnabled: boolean
  rotationIntervalHours: number
}
