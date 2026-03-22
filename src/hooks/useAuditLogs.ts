import { useQuery } from '@tanstack/react-query'
import { fetchAuditLogs, fetchSessions, fetchFingerprints } from '@/api/guardian'
import type { AuditLog, Session, Fingerprint } from '@/types/guardian'

const mockLogs: AuditLog[] = [
  { id: '1', timestamp: new Date(Date.now() - 120_000).toISOString(), action: 'login_success', userId: 'admin', ip: '127.0.0.1', path: '/api/auth/login', statusCode: 200, duration: 45, details: '' },
  { id: '2', timestamp: new Date(Date.now() - 300_000).toISOString(), action: 'send_message', userId: 'admin', ip: '127.0.0.1', path: '/ws', statusCode: 200, duration: 12, details: '' },
  { id: '3', timestamp: new Date(Date.now() - 600_000).toISOString(), action: 'config_update', userId: 'admin', ip: '127.0.0.1', path: '/api/config/claude', statusCode: 200, duration: 55, details: '更新 Claude API 配置' },
  { id: '4', timestamp: new Date(Date.now() - 900_000).toISOString(), action: 'login_failed', userId: 'unknown', ip: '192.168.1.100', path: '/api/auth/login', statusCode: 401, duration: 38, details: '密码错误（第 3 次）' },
  { id: '5', timestamp: new Date(Date.now() - 1200_000).toISOString(), action: 'file_upload', userId: 'admin', ip: '127.0.0.1', path: '/api/groups/main/files', statusCode: 200, duration: 230, details: 'report.pdf (2.3MB)' },
  { id: '6', timestamp: new Date(Date.now() - 1800_000).toISOString(), action: 'token_created', userId: 'admin', ip: '127.0.0.1', path: '/api/pool/tokens', statusCode: 201, duration: 28, details: '创建 Token: 生产环境主 Token' },
  { id: '7', timestamp: new Date(Date.now() - 2400_000).toISOString(), action: 'channel_test', userId: 'admin', ip: '127.0.0.1', path: '/api/pool/channels/1/test', statusCode: 200, duration: 1250, details: 'Claude-Primary 测试通过' },
  { id: '8', timestamp: new Date(Date.now() - 3600_000).toISOString(), action: 'login_success', userId: 'user1', ip: '192.168.1.50', path: '/api/auth/login', statusCode: 200, duration: 52, details: '' },
  { id: '9', timestamp: new Date(Date.now() - 5400_000).toISOString(), action: 'rate_limited', userId: 'unknown', ip: '45.33.32.156', path: '/api/pool/v1/chat', statusCode: 429, duration: 2, details: '超出全局 RPM 限制' },
  { id: '10', timestamp: new Date(Date.now() - 7200_000).toISOString(), action: 'session_revoked', userId: 'admin', ip: '127.0.0.1', path: '/api/admin/sessions/s3', statusCode: 200, duration: 15, details: '吊销可疑会话' },
]

const mockSessions: Session[] = [
  { id: 's1', userId: 'admin', ip: '127.0.0.1', userAgent: 'Chrome/120 (macOS 14.2)', createdAt: new Date(Date.now() - 7200_000).toISOString(), lastActiveAt: new Date().toISOString(), requestCount: 312 },
  { id: 's2', userId: 'user1', ip: '192.168.1.50', userAgent: 'Firefox/121 (Ubuntu)', createdAt: new Date(Date.now() - 3600_000).toISOString(), lastActiveAt: new Date(Date.now() - 600_000).toISOString(), requestCount: 87 },
  { id: 's3', userId: 'admin', ip: '10.0.0.5', userAgent: 'Safari/17.2 (iPad)', createdAt: new Date(Date.now() - 1800_000).toISOString(), lastActiveAt: new Date(Date.now() - 300_000).toISOString(), requestCount: 24 },
]

const mockFingerprints: Fingerprint[] = [
  { hash: 'a1b2c3d4e5f6g7h8', ip: '127.0.0.1', userAgent: 'Chrome/120 (macOS)', firstSeen: '2026-03-10T00:00:00Z', lastSeen: new Date().toISOString(), requestCount: 4280, suspicious: false },
  { hash: 'b2c3d4e5f6g7h8i9', ip: '192.168.1.50', userAgent: 'Firefox/121 (Ubuntu)', firstSeen: '2026-03-15T00:00:00Z', lastSeen: new Date(Date.now() - 600_000).toISOString(), requestCount: 1650, suspicious: false },
  { hash: 'z9y8x7w6v5u4t3s2', ip: '45.33.32.156', userAgent: 'curl/7.88.1', firstSeen: '2026-03-22T10:00:00Z', lastSeen: new Date().toISOString(), requestCount: 89, suspicious: true },
  { hash: 'w6v5u4t3s2r1q0p9', ip: '185.220.101.42', userAgent: 'Python-urllib/3.11', firstSeen: '2026-03-22T08:30:00Z', lastSeen: new Date(Date.now() - 3600_000).toISOString(), requestCount: 342, suspicious: true },
]

export function useAuditLogs() {
  return useQuery({
    queryKey: ['auditLogs'],
    queryFn: async () => {
      try { return (await fetchAuditLogs()).logs } catch { return mockLogs }
    },
  })
}

export function useSessions() {
  return useQuery({
    queryKey: ['sessions'],
    queryFn: async () => {
      try { return await fetchSessions() } catch { return mockSessions }
    },
  })
}

export function useFingerprints() {
  return useQuery({
    queryKey: ['fingerprints'],
    queryFn: async () => {
      try { return await fetchFingerprints() } catch { return mockFingerprints }
    },
  })
}
