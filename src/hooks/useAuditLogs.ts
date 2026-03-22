import { useQuery } from '@tanstack/react-query'
import { fetchAuditLogs, fetchSessions, fetchFingerprints } from '@/api/guardian'
import type { AuditLog, Session, Fingerprint } from '@/types/guardian'

const mockLogs: AuditLog[] = [
  { id: '1', timestamp: new Date(Date.now() - 300_000).toISOString(), action: 'login_success', userId: 'admin', ip: '127.0.0.1', path: '/api/auth/login', statusCode: 200, duration: 45, details: '' },
  { id: '2', timestamp: new Date(Date.now() - 600_000).toISOString(), action: 'send_message', userId: 'admin', ip: '127.0.0.1', path: '/ws', statusCode: 200, duration: 12, details: '' },
  { id: '3', timestamp: new Date(Date.now() - 1200_000).toISOString(), action: 'login_failed', userId: 'unknown', ip: '192.168.1.100', path: '/api/auth/login', statusCode: 401, duration: 38, details: '密码错误' },
  { id: '4', timestamp: new Date(Date.now() - 1800_000).toISOString(), action: 'file_upload', userId: 'admin', ip: '127.0.0.1', path: '/api/groups/main/files', statusCode: 200, duration: 230, details: '' },
  { id: '5', timestamp: new Date(Date.now() - 3600_000).toISOString(), action: 'config_update', userId: 'admin', ip: '127.0.0.1', path: '/api/config/claude', statusCode: 200, duration: 55, details: '' },
]

const mockSessions: Session[] = [
  { id: 's1', userId: 'admin', ip: '127.0.0.1', userAgent: 'Chrome/120', createdAt: new Date(Date.now() - 7200_000).toISOString(), lastActiveAt: new Date().toISOString(), requestCount: 156 },
  { id: 's2', userId: 'user1', ip: '192.168.1.50', userAgent: 'Firefox/121', createdAt: new Date(Date.now() - 3600_000).toISOString(), lastActiveAt: new Date(Date.now() - 600_000).toISOString(), requestCount: 42 },
]

const mockFingerprints: Fingerprint[] = [
  { hash: 'a1b2c3d4e5f6g7h8', ip: '127.0.0.1', userAgent: 'Chrome/120', firstSeen: '2026-03-20T00:00:00Z', lastSeen: new Date().toISOString(), requestCount: 1250, suspicious: false },
  { hash: 'z9y8x7w6v5u4t3s2', ip: '192.168.1.100', userAgent: 'curl/7.88', firstSeen: '2026-03-22T10:00:00Z', lastSeen: new Date().toISOString(), requestCount: 89, suspicious: true },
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
