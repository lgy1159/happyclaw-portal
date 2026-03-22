import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table'
import { Plus, Pencil, Trash2, Gauge } from 'lucide-react'
import type { RateLimitRule } from '@/types/guardian'

interface RateLimitEditorProps {
  rules: RateLimitRule[]
}

/** 范围 badge */
const scopeBadge: Record<string, { variant: 'default' | 'info' | 'warning'; label: string }> = {
  global: { variant: 'default', label: '全局' },
  'per-user': { variant: 'info', label: '用户级' },
  'per-path': { variant: 'warning', label: '路径级' },
}

/** 限流配置管理 */
export function RateLimitEditor({ rules }: RateLimitEditorProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Gauge className="h-4 w-4 text-amber-600" />
            <CardTitle className="text-base">限流规则</CardTitle>
          </div>
          <Button size="sm"><Plus className="h-4 w-4 mr-1" />添加规则</Button>
        </div>
        <p className="text-xs text-slate-500">配置全局和细粒度的请求速率限制。RPM = 每分钟请求数，TPM = 每分钟 Token 数。</p>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/50">
              <TableHead>名称</TableHead>
              <TableHead>范围</TableHead>
              <TableHead>路径</TableHead>
              <TableHead className="text-right">RPM</TableHead>
              <TableHead className="text-right">TPM</TableHead>
              <TableHead>状态</TableHead>
              <TableHead>操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rules.map((rule, idx) => {
              const badge = scopeBadge[rule.scope] ?? { variant: 'default' as const, label: rule.scope }
              return (
                <TableRow key={rule.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}>
                  <TableCell className="font-medium">{rule.name}</TableCell>
                  <TableCell><Badge variant={badge.variant}>{badge.label}</Badge></TableCell>
                  <TableCell>
                    {rule.path ? (
                      <code className="text-xs font-mono text-slate-600 bg-slate-50 rounded px-1.5 py-0.5">{rule.path}</code>
                    ) : (
                      <span className="text-xs text-slate-400">-</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right font-mono text-sm">{rule.rpm.toLocaleString()}</TableCell>
                  <TableCell className="text-right font-mono text-sm">
                    {rule.tpm > 0 ? rule.tpm.toLocaleString() : '-'}
                  </TableCell>
                  <TableCell>
                    <Badge variant={rule.enabled ? 'success' : 'outline'}>
                      {rule.enabled ? '启用' : '禁用'}
                    </Badge>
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
      </CardContent>
    </Card>
  )
}
