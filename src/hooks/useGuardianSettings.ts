import { useQuery } from '@tanstack/react-query'
import type { IpRule, DomainRule, CspConfig, RateLimitRule, TokenSecurityConfig } from '@/types/guardian'

/** IP 规则 mock */
const mockIpRules: IpRule[] = [
  { id: 'ip1', type: 'whitelist', value: '10.0.0.0/8', description: '内网段', createdAt: '2026-01-10T00:00:00Z' },
  { id: 'ip2', type: 'whitelist', value: '172.16.0.0/12', description: 'Docker 网络', createdAt: '2026-01-10T00:00:00Z' },
  { id: 'ip3', type: 'whitelist', value: '192.168.1.0/24', description: '办公网络', createdAt: '2026-02-01T00:00:00Z' },
  { id: 'ip4', type: 'blacklist', value: '45.33.32.0/24', description: '扫描器 IP 段', createdAt: '2026-03-05T00:00:00Z' },
  { id: 'ip5', type: 'blacklist', value: '185.220.101.42', description: 'Tor 出口节点', createdAt: '2026-03-10T00:00:00Z' },
  { id: 'ip6', type: 'blacklist', value: '91.240.118.0/24', description: '已知攻击源', createdAt: '2026-03-12T00:00:00Z' },
]

/** 域名白名单 mock */
const mockDomainRules: DomainRule[] = [
  { id: 'd1', pattern: '*.happyclaw.com', description: '主域名', createdAt: '2026-01-10T00:00:00Z' },
  { id: 'd2', pattern: 'localhost', description: '本地开发', createdAt: '2026-01-10T00:00:00Z' },
  { id: 'd3', pattern: '*.internal.dev', description: '内部开发环境', createdAt: '2026-02-01T00:00:00Z' },
  { id: 'd4', pattern: 'dashboard.litxd.cc', description: 'NS Dashboard', createdAt: '2026-03-01T00:00:00Z' },
]

/** CSP 配置 mock */
const mockCspConfig: CspConfig = {
  scriptSrc: ["'self'", "'unsafe-inline'", 'https://cdn.jsdelivr.net'],
  styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
  connectSrc: ["'self'", 'https://api.anthropic.com', 'https://api.openai.com', 'wss:'],
  imgSrc: ["'self'", 'data:', 'https:'],
  defaultSrc: ["'self'"],
}

/** 限流规则 mock */
const mockRateLimitRules: RateLimitRule[] = [
  { id: 'rl1', name: '全局默认', scope: 'global', rpm: 600, tpm: 500000, enabled: true },
  { id: 'rl2', name: '单用户限制', scope: 'per-user', rpm: 60, tpm: 100000, enabled: true },
  { id: 'rl3', name: '认证接口', scope: 'per-path', path: '/api/auth/*', rpm: 10, tpm: 0, enabled: true },
  { id: 'rl4', name: '文件上传', scope: 'per-path', path: '/api/*/files', rpm: 20, tpm: 0, enabled: true },
  { id: 'rl5', name: '聊天消息', scope: 'per-path', path: '/ws', rpm: 120, tpm: 200000, enabled: false },
]

/** Token 安全配置 mock */
const mockTokenConfig: TokenSecurityConfig = {
  serverSecret: '••••••••••••••••',
  tokenTtlMinutes: 1440,
  rotationEnabled: true,
  rotationIntervalHours: 168,
}

export function useIpRules() {
  return useQuery({ queryKey: ['ipRules'], queryFn: async () => mockIpRules })
}

export function useDomainRules() {
  return useQuery({ queryKey: ['domainRules'], queryFn: async () => mockDomainRules })
}

export function useCspConfig() {
  return useQuery({ queryKey: ['cspConfig'], queryFn: async () => mockCspConfig })
}

export function useRateLimitRules() {
  return useQuery({ queryKey: ['rateLimitRules'], queryFn: async () => mockRateLimitRules })
}

export function useTokenSecurityConfig() {
  return useQuery({ queryKey: ['tokenSecurityConfig'], queryFn: async () => mockTokenConfig })
}
