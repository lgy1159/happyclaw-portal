import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { formatDateTime } from '@/lib/utils'
import type { AuditLog } from '@/types/guardian'

interface AuditLogTableProps {
  logs: AuditLog[]
}

/** 审计日志表格 */
export function AuditLogTable({ logs }: AuditLogTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>时间</TableHead>
          <TableHead>操作</TableHead>
          <TableHead>用户</TableHead>
          <TableHead>IP</TableHead>
          <TableHead>路径</TableHead>
          <TableHead>状态码</TableHead>
          <TableHead>耗时</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {logs.map((log) => (
          <TableRow key={log.id}>
            <TableCell className="text-xs text-slate-500">{formatDateTime(log.timestamp)}</TableCell>
            <TableCell>
              <Badge variant={log.action.includes('fail') ? 'danger' : 'default'}>
                {log.action}
              </Badge>
            </TableCell>
            <TableCell className="font-medium">{log.userId}</TableCell>
            <TableCell className="text-xs font-mono">{log.ip}</TableCell>
            <TableCell className="text-xs font-mono max-w-[200px] truncate">{log.path}</TableCell>
            <TableCell>
              <Badge variant={log.statusCode >= 400 ? 'danger' : 'success'}>
                {log.statusCode}
              </Badge>
            </TableCell>
            <TableCell className="text-xs">{log.duration}ms</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
