import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { AuditLogTable } from '@/components/guardian/AuditLogTable'
import { SessionList } from '@/components/guardian/SessionList'
import { FingerprintDetail } from '@/components/guardian/FingerprintDetail'
import { useAuditLogs, useSessions, useFingerprints } from '@/hooks/useAuditLogs'
import { Shield, Users, Fingerprint, AlertTriangle } from 'lucide-react'

/** 网关审计日志页（原 Guardian 页面，美化版） */
export function GuardianPage() {
  const { data: logs } = useAuditLogs()
  const { data: sessions } = useSessions()
  const { data: fingerprints } = useFingerprints()

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 统计概览 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">审计事件</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{(logs ?? []).length}</p>
              </div>
              <div className="rounded-lg bg-teal-50 p-2.5"><Shield className="h-5 w-5 text-teal-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">活跃会话</p>
                <p className="text-2xl font-bold text-teal-600 mt-1">{(sessions ?? []).length}</p>
              </div>
              <div className="rounded-lg bg-blue-50 p-2.5"><Users className="h-5 w-5 text-blue-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">设备指纹</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{(fingerprints ?? []).length}</p>
              </div>
              <div className="rounded-lg bg-indigo-50 p-2.5"><Fingerprint className="h-5 w-5 text-indigo-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">可疑指纹</p>
                <p className="text-2xl font-bold text-red-600 mt-1">
                  {(fingerprints ?? []).filter((f) => f.suspicious).length}
                </p>
              </div>
              <div className="rounded-lg bg-red-50 p-2.5"><AlertTriangle className="h-5 w-5 text-red-600" /></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tab 切换 */}
      <Tabs defaultValue="logs">
        <TabsList>
          <TabsTrigger value="logs">审计日志</TabsTrigger>
          <TabsTrigger value="sessions">活跃会话</TabsTrigger>
          <TabsTrigger value="fingerprints">设备指纹</TabsTrigger>
        </TabsList>
        <TabsContent value="logs">
          <Card>
            <CardHeader><CardTitle>审计日志</CardTitle></CardHeader>
            <CardContent><AuditLogTable logs={logs ?? []} /></CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="sessions">
          <SessionList sessions={sessions ?? []} />
        </TabsContent>
        <TabsContent value="fingerprints">
          <FingerprintDetail fingerprints={fingerprints ?? []} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
