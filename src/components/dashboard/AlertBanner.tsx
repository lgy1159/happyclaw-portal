import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { formatDateTime } from '@/lib/utils'
import type { Alert } from '@/types/monitor'

interface AlertBannerProps {
  alerts: Alert[]
  /** 最多显示条数 */
  limit?: number
}

/** 最近告警横幅 */
export function AlertBanner({ alerts, limit = 5 }: AlertBannerProps) {
  const recent = alerts.slice(0, limit)

  return (
    <Card>
      <CardHeader>
        <CardTitle>最近告警</CardTitle>
      </CardHeader>
      <CardContent>
        {recent.length === 0 ? (
          <p className="text-sm text-slate-500">暂无告警</p>
        ) : (
          <div className="space-y-3">
            {recent.map((alert) => (
              <div key={alert.id} className="flex items-start gap-3">
                <Badge
                  variant={
                    alert.level === 'critical' ? 'danger' :
                    alert.level === 'warning' ? 'warning' : 'info'
                  }
                >
                  {alert.level}
                </Badge>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700 truncate">{alert.message}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {formatDateTime(alert.timestamp)} · {alert.source}
                  </p>
                </div>
                {alert.resolved && (
                  <span className="text-xs text-green-600 font-medium">已恢复</span>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
