import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { formatDateTime } from '@/lib/utils'
import type { CrashReportData } from '@/types/frontend'

interface CrashReportProps {
  reports: CrashReportData[]
}

/** 页面 Crash 报告 */
export function CrashReport({ reports }: CrashReportProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>页面 Crash ({reports.length})</CardTitle>
      </CardHeader>
      <CardContent>
        {reports.length === 0 ? (
          <p className="text-sm text-slate-500">暂无 Crash 报告</p>
        ) : (
          <div className="space-y-3">
            {reports.map((r) => (
              <div key={r.id} className="rounded-lg border border-red-100 bg-red-50/50 p-3">
                <p className="text-sm font-medium text-red-700">{r.reason}</p>
                <div className="mt-2 flex gap-4 text-xs text-slate-500">
                  <span>{formatDateTime(r.timestamp)}</span>
                  <span>内存: {(r.memoryUsage / 1024 / 1024).toFixed(0)}MB</span>
                  <span className="truncate max-w-[200px]">{r.url}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
