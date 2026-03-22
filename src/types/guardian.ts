/** 审计日志条目（匹配 Guardian model.AuditLog） */
export interface AuditLog {
  id: number
  timestamp: string
  user_id: string
  session_id: string
  method: string
  path: string
  status_code: number
  source_ip: string
  user_agent: string
  latency_ms: number
  token_usage: number
  fingerprint_score: number
  suspicious: boolean
}

/** Guardian 会话（匹配 Guardian model.Session） */
export interface Session {
  id: string
  user_id: string
  container_id: string
  group_folder: string
  source_ip: string
  created_at: string
  expires_at: string
  last_active_at: string
}

/** Guardian 系统统计（匹配 Guardian model.Stats） */
export interface GuardianStats {
  active_sessions: number
  total_requests: number
  suspicious_requests: number
  rejected_requests: number
}

/** 指纹信息（Guardian 无此端点，保留用于前端 mock） */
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
