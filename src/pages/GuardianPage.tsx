import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { AuditLogTable } from '@/components/guardian/AuditLogTable'
import { SessionList } from '@/components/guardian/SessionList'
import { FingerprintDetail } from '@/components/guardian/FingerprintDetail'
import { useAuditLogs, useSessions, useFingerprints } from '@/hooks/useAuditLogs'

/** 网关管理页 */
export function GuardianPage() {
  const { data: logs } = useAuditLogs()
  const { data: sessions } = useSessions()
  const { data: fingerprints } = useFingerprints()

  return (
    <div className="space-y-6">
      {/* 统计概览 */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-slate-900">{(logs ?? []).length}</p>
            <p className="text-sm text-slate-500">审计事件</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-teal-600">{(sessions ?? []).length}</p>
            <p className="text-sm text-slate-500">活跃会话</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-slate-900">{(fingerprints ?? []).length}</p>
            <p className="text-sm text-slate-500">设备指纹</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-red-600">
              {(fingerprints ?? []).filter((f) => f.suspicious).length}
            </p>
            <p className="text-sm text-slate-500">可疑指纹</p>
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
