import { Badge } from '@/components/ui/badge'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { CheckCircle, XCircle } from 'lucide-react'
import { useAlerts } from '@/hooks/useAlerts'
import { formatDateTime } from '@/lib/utils'

/** 告警管理页 */
export function AlertsPage() {
  const { data: alerts } = useAlerts()

  const activeCount = (alerts ?? []).filter((a) => !a.resolved).length
  const resolvedCount = (alerts ?? []).filter((a) => a.resolved).length

  return (
    <div className="space-y-6">
      {/* 统计卡片 */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-slate-900">{(alerts ?? []).length}</p>
            <p className="text-sm text-slate-500">总告警数</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-red-600">{activeCount}</p>
            <p className="text-sm text-slate-500">活跃告警</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <p className="text-3xl font-bold text-green-600">{resolvedCount}</p>
            <p className="text-sm text-slate-500">已恢复</p>
          </CardContent>
        </Card>
      </div>

      {/* 告警列表 */}
      <Card>
        <CardHeader>
          <CardTitle>告警列表</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>状态</TableHead>
                <TableHead>级别</TableHead>
                <TableHead>消息</TableHead>
                <TableHead>来源</TableHead>
                <TableHead>时间</TableHead>
                <TableHead>操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(alerts ?? []).map((alert) => (
                <TableRow key={alert.id}>
                  <TableCell>
                    {alert.resolved ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      alert.level === 'critical' ? 'danger' :
                      alert.level === 'warning' ? 'warning' : 'info'
                    }>
                      {alert.level}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{alert.message}</TableCell>
                  <TableCell className="text-sm text-slate-500">{alert.source}</TableCell>
                  <TableCell className="text-xs text-slate-500">{formatDateTime(alert.timestamp)}</TableCell>
                  <TableCell>
                    {!alert.resolved && (
                      <Button variant="ghost" size="sm">确认</Button>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
