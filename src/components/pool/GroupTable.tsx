import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Pencil, Trash2, GripVertical } from 'lucide-react'
import type { ChannelGroup } from '@/types/pool'

interface GroupTableProps {
  groups: ChannelGroup[]
}

/** 策略标签颜色映射 */
const strategyBadge: Record<string, { variant: 'default' | 'info' | 'warning'; label: string }> = {
  'round-robin': { variant: 'default', label: '轮询' },
  weighted: { variant: 'info', label: '加权' },
  failover: { variant: 'warning', label: '故障转移' },
}

/** 渠道组列表表格 */
export function GroupTable({ groups }: GroupTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="bg-slate-50/50">
          <TableHead className="w-8" />
          <TableHead>组名称</TableHead>
          <TableHead>模型匹配规则</TableHead>
          <TableHead>负载策略</TableHead>
          <TableHead className="text-center">渠道数</TableHead>
          <TableHead>创建时间</TableHead>
          <TableHead>操作</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {groups.map((g, idx) => {
          const badge = strategyBadge[g.strategy] ?? { variant: 'default' as const, label: g.strategy }
          return (
            <TableRow key={g.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}>
              <TableCell>
                <GripVertical className="h-4 w-4 text-slate-300 cursor-grab" />
              </TableCell>
              <TableCell className="font-medium">{g.name}</TableCell>
              <TableCell>
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-mono text-teal-700">{g.modelPattern}</code>
              </TableCell>
              <TableCell>
                <Badge variant={badge.variant}>{badge.label}</Badge>
              </TableCell>
              <TableCell className="text-center font-mono">{g.channelCount}</TableCell>
              <TableCell className="text-sm text-slate-500">
                {new Date(g.createdAt).toLocaleDateString('zh-CN')}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-0.5">
                  <Button variant="ghost" size="icon" className="h-8 w-8"><Pencil className="h-3.5 w-3.5" /></Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8"><Trash2 className="h-3.5 w-3.5 text-red-500" /></Button>
                </div>
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
