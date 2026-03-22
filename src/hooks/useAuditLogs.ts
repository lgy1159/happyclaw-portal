import { useQuery } from '@tanstack/react-query'
import { fetchAuditLogs } from '@/api/guardian'
import type { AuditLog, Session, Fingerprint } from '@/types/guardian'

const mockLogs: AuditLog[] = [
  { id: 1, timestamp: new Date(Date.now() - 120_000).toISOString(), method: 'POST', user_id: 'admin', source_ip: '127.0.0.1', path: '/v1/messages', status_code: 200, latency_ms: 45, session_id: 's1', user_agent: 'Chrome/120', token_usage: 150, fingerprint_score: 0.95, suspicious: false },
  { id: 2, timestamp: new Date(Date.now() - 300_000).toISOString(), method: 'POST', user_id: 'admin', source_ip: '127.0.0.1', path: '/v1/messages', status_code: 200, latency_ms: 12, session_id: 's1', user_agent: 'Chrome/120', token_usage: 80, fingerprint_score: 0.95, suspicious: false },
  { id: 3, timestamp: new Date(Date.now() - 600_000).toISOString(), method: 'POST', user_id: 'admin', source_ip: '127.0.0.1', path: '/v1/messages', status_code: 200, latency_ms: 55, session_id: 's1', user_agent: 'Chrome/120', token_usage: 200, fingerprint_score: 0.95, suspicious: false },
  { id: 4, timestamp: new Date(Date.now() - 900_000).toISOString(), method: 'POST', user_id: 'unknown', source_ip: '192.168.1.100', path: '/v1/messages', status_code: 401, latency_ms: 38, session_id: '', user_agent: 'curl/7.88', token_usage: 0, fingerprint_score: 0.2, suspicious: true },
  { id: 5, timestamp: new Date(Date.now() - 1200_000).toISOString(), method: 'POST', user_id: 'admin', source_ip: '127.0.0.1', path: '/v1/messages', status_code: 200, latency_ms: 230, session_id: 's1', user_agent: 'Chrome/120', token_usage: 500, fingerprint_score: 0.95, suspicious: false },
]

const mockSessions: Session[] = [
  { id: 's1', user_id: 'admin', container_id: 'c-main-abc123', group_folder: 'main', source_ip: '127.0.0.1', created_at: new Date(Date.now() - 7200_000).toISOString(), expires_at: new Date(Date.now() + 86400_000).toISOString(), last_active_at: new Date().toISOString() },
  { id: 's2', user_id: 'user1', container_id: 'c-home-u1-def456', group_folder: 'home-u1', source_ip: '192.168.1.50', created_at: new Date(Date.now() - 3600_000).toISOString(), expires_at: new Date(Date.now() + 86400_000).toISOString(), last_active_at: new Date(Date.now() - 600_000).toISOString() },
]

const mockFingerprints: Fingerprint[] = [
  { hash: 'a1b2c3d4e5f6g7h8', ip: '127.0.0.1', userAgent: 'Chrome/120 (macOS)', firstSeen: '2026-03-10T00:00:00Z', lastSeen: new Date().toISOString(), requestCount: 4280, suspicious: false },
  { hash: 'z9y8x7w6v5u4t3s2', ip: '45.33.32.156', userAgent: 'curl/7.88.1', firstSeen: '2026-03-22T10:00:00Z', lastSeen: new Date().toISOString(), requestCount: 89, suspicious: true },
]

export function useAuditLogs() {
  return useQuery({
    queryKey: ['auditLogs'],
    queryFn: async () => {
      try { return await fetchAuditLogs({ limit: 50 }) } catch { return mockLogs }
    },
  })
}

/** Sessions: Guardian 无 GET /admin/sessions 端点，仅使用 mock 数据 */
export function useSessions() {
  return useQuery({
    queryKey: ['sessions'],
    queryFn: async () => mockSessions,
  })
}

/** Fingerprints: Guardian 无 fingerprints 端点，仅使用 mock 数据 */
export function useFingerprints() {
  return useQuery({
    queryKey: ['fingerprints'],
    queryFn: async () => mockFingerprints,
  })
}
