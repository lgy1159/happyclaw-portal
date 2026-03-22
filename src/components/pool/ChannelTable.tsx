import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Pencil, Trash2 } from 'lucide-react'
import type { Channel } from '@/types/pool'

interface ChannelTableProps {
  channels: Channel[]
  onEdit?: (channel: Channel) => void
  onDelete?: (id: string) => void
}

/** 渠道列表表格 */
export function ChannelTable({ channels, onEdit, onDelete }: ChannelTableProps) {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>名称</TableHead>
          <TableHead>提供商</TableHead>
          <TableHead>状态</TableHead>
          <TableHead>权重</TableHead>
          <TableHead>余额</TableHead>
          <TableHead>今日用量</TableHead>
          <TableHead>操作</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {channels.map((ch) => (
          <TableRow key={ch.id}>
            <TableCell className="font-medium">{ch.name}</TableCell>
            <TableCell>{ch.provider}</TableCell>
            <TableCell>
              <Badge variant={ch.status === 'active' ? 'success' : ch.status === 'error' ? 'danger' : 'outline'}>
                {ch.status}
              </Badge>
            </TableCell>
            <TableCell>{ch.weight}</TableCell>
            <TableCell>${ch.balance.toFixed(2)}</TableCell>
            <TableCell>{ch.usageToday.toLocaleString()}</TableCell>
            <TableCell>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => onEdit?.(ch)}>
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button variant="ghost" size="icon" onClick={() => onDelete?.(ch.id)}>
                  <Trash2 className="h-3.5 w-3.5 text-red-500" />
                </Button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
