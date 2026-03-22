import { useState } from 'react'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Pencil, Trash2, Play, Search, CheckCheck } from 'lucide-react'
import type { Channel } from '@/types/pool'

interface ChannelTableProps {
  channels: Channel[]
  onEdit?: (channel: Channel) => void
  onDelete?: (id: string) => void
}

/** 渠道状态指示灯 */
function StatusDot({ status }: { status: Channel['status'] }) {
  const color = status === 'active' ? 'bg-green-500' : status === 'error' ? 'bg-red-500' : 'bg-slate-300'
  return (
    <span className="relative flex h-2.5 w-2.5">
      {status === 'active' && (
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
      )}
      <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${color}`} />
    </span>
  )
}

/** 渠道列表表格（带搜索、批量操作） */
export function ChannelTable({ channels, onEdit, onDelete }: ChannelTableProps) {
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState<Set<string>>(new Set())

  const filtered = channels.filter(
    (ch) => ch.name.toLowerCase().includes(search.toLowerCase()) || ch.provider.toLowerCase().includes(search.toLowerCase())
  )

  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set())
    else setSelected(new Set(filtered.map((c) => c.id)))
  }

  const toggle = (id: string) => {
    const next = new Set(selected)
    next.has(id) ? next.delete(id) : next.add(id)
    setSelected(next)
  }

  return (
    <div className="space-y-3">
      {/* 搜索栏 + 批量操作 */}
      <div className="flex items-center justify-between gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
          <Input placeholder="搜索渠道..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
        </div>
        {selected.size > 0 && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-500">已选 {selected.size} 项</span>
            <Button size="sm" variant="outline">批量启用</Button>
            <Button size="sm" variant="outline">批量禁用</Button>
            <Button size="sm" variant="destructive">批量删除</Button>
          </div>
        )}
      </div>

      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50/50">
            <TableHead className="w-10">
              <input type="checkbox" checked={selected.size === filtered.length && filtered.length > 0} onChange={toggleAll} className="rounded" />
            </TableHead>
            <TableHead>名称</TableHead>
            <TableHead>供应商</TableHead>
            <TableHead>模型</TableHead>
            <TableHead>状态</TableHead>
            <TableHead>权重</TableHead>
            <TableHead className="text-right">今日用量</TableHead>
            <TableHead className="text-right">今日花费</TableHead>
            <TableHead className="text-right">延迟</TableHead>
            <TableHead>操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {filtered.map((ch, idx) => (
            <TableRow key={ch.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}>
              <TableCell>
                <input type="checkbox" checked={selected.has(ch.id)} onChange={() => toggle(ch.id)} className="rounded" />
              </TableCell>
              <TableCell className="font-medium">{ch.name}</TableCell>
              <TableCell>
                <Badge variant="outline" className="capitalize">{ch.provider}</Badge>
              </TableCell>
              <TableCell>
                <span className="text-xs text-slate-500">{ch.models.length} 个模型</span>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2">
                  <StatusDot status={ch.status} />
                  <span className="text-sm capitalize">{ch.status}</span>
                </div>
              </TableCell>
              <TableCell>{ch.weight}</TableCell>
              <TableCell className="text-right font-mono text-sm">{ch.usageToday.toLocaleString()}</TableCell>
              <TableCell className="text-right font-mono text-sm">${ch.costToday.toFixed(2)}</TableCell>
              <TableCell className="text-right font-mono text-sm">
                {ch.avgLatency > 0 ? `${ch.avgLatency}ms` : '-'}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-0.5">
                  <Button variant="ghost" size="icon" title="测试" className="h-8 w-8">
                    <Play className="h-3.5 w-3.5 text-teal-600" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => onEdit?.(ch)} title="编辑" className="h-8 w-8">
                    <Pencil className="h-3.5 w-3.5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => onDelete?.(ch.id)} title="删除" className="h-8 w-8">
                    <Trash2 className="h-3.5 w-3.5 text-red-500" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* 测试状态汇总 */}
      <div className="flex items-center gap-4 text-xs text-slate-500 px-1">
        <span className="flex items-center gap-1">
          <CheckCheck className="h-3.5 w-3.5 text-green-500" />
          {channels.filter((c) => c.testStatus === 'success').length} 通过
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          {channels.filter((c) => c.testStatus === 'failed').length} 失败
        </span>
        <span className="flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-slate-300" />
          {channels.filter((c) => c.testStatus === 'untested').length} 未测试
        </span>
      </div>
    </div>
  )
}
