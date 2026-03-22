import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Copy, RotateCcw, Trash2 } from 'lucide-react'
import type { PoolToken } from '@/types/pool'

interface TokenTableProps {
  tokens: PoolToken[]
}

/** 配额使用进度条 */
function QuotaBar({ used, total, label }: { used: number; total: number; label: string }) {
  if (total <= 0) return <span className="text-xs text-slate-400">无限</span>
  const pct = Math.min(100, (used / total) * 100)
  const color = pct > 90 ? 'bg-red-500' : pct > 70 ? 'bg-amber-500' : 'bg-teal-500'
  return (
    <div className="space-y-0.5">
      <div className="flex justify-between text-xs">
        <span className="text-slate-500">{label}</span>
        <span className="font-mono text-slate-600">{used.toLocaleString()}/{total.toLocaleString()}</span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-slate-100">
        <div className={`h-full rounded-full ${color} transition-all`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  )
}

/** 状态 badge */
const tokenStatusBadge: Record<string, { variant: 'success' | 'danger' | 'outline'; label: string }> = {
  active: { variant: 'success', label: '活跃' },
  disabled: { variant: 'outline', label: '已禁用' },
  expired: { variant: 'danger', label: '已过期' },
}

/** Token 管理表格 */
export function TokenTable({ tokens }: TokenTableProps) {
  const copyKey = (key: string) => {
    navigator.clipboard.writeText(key)
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="bg-slate-50/50">
          <TableHead>名称</TableHead>
          <TableHead>Key</TableHead>
          <TableHead>状态</TableHead>
          <TableHead>绑定渠道组</TableHead>
          <TableHead className="min-w-[180px]">日配额</TableHead>
          <TableHead className="min-w-[180px]">月配额</TableHead>
          <TableHead>过期时间</TableHead>
          <TableHead>操作</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {tokens.map((t, idx) => {
          const badge = tokenStatusBadge[t.status] ?? { variant: 'outline' as const, label: t.status }
          return (
            <TableRow key={t.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}>
              <TableCell className="font-medium">{t.name}</TableCell>
              <TableCell>
                <div className="flex items-center gap-1.5">
                  <code className="text-xs font-mono text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded">{t.key}</code>
                  <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => copyKey(t.key)}>
                    <Copy className="h-3 w-3" />
                  </Button>
                </div>
              </TableCell>
              <TableCell><Badge variant={badge.variant}>{badge.label}</Badge></TableCell>
              <TableCell className="text-sm">{t.groupName}</TableCell>
              <TableCell><QuotaBar used={t.usedDaily} total={t.quotaDaily} label="日" /></TableCell>
              <TableCell><QuotaBar used={t.usedMonthly} total={t.quotaMonthly} label="月" /></TableCell>
              <TableCell className="text-sm text-slate-500">
                {new Date(t.expiresAt).toLocaleDateString('zh-CN')}
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-0.5">
                  <Button variant="ghost" size="icon" className="h-8 w-8" title="重置">
                    <RotateCcw className="h-3.5 w-3.5 text-amber-500" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" title="吊销">
                    <Trash2 className="h-3.5 w-3.5 text-red-500" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </Table>
  )
}
