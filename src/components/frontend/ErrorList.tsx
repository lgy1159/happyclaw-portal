import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { formatDateTime } from '@/lib/utils'
import type { JsError } from '@/types/frontend'

interface ErrorListProps {
  errors: JsError[]
}

/** JS 错误列表 */
export function ErrorList({ errors }: ErrorListProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>错误信息</TableHead>
          <TableHead>次数</TableHead>
          <TableHead>页面</TableHead>
          <TableHead>浏览器</TableHead>
          <TableHead>最后出现</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {errors.map((err) => (
          <TableRow key={err.id}>
            <TableCell>
              <p className="text-sm font-medium text-red-600 line-clamp-1">{err.message}</p>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                {err.url}:{err.line}:{err.column}
              </p>
            </TableCell>
            <TableCell>
              <Badge variant={err.count > 100 ? 'danger' : err.count > 10 ? 'warning' : 'outline'}>
                {err.count}
              </Badge>
            </TableCell>
            <TableCell className="text-xs max-w-[150px] truncate">{err.url}</TableCell>
            <TableCell className="text-xs">{err.browser}</TableCell>
            <TableCell className="text-xs text-slate-500">{formatDateTime(err.lastSeen)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
