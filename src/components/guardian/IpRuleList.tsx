import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Plus, Trash2, Shield, ShieldOff } from 'lucide-react'
import type { IpRule } from '@/types/guardian'

interface IpRuleListProps {
  rules: IpRule[]
}

/** IP 白名单/黑名单管理 */
export function IpRuleList({ rules }: IpRuleListProps) {
  const [newIp, setNewIp] = useState('')
  const [newType, setNewType] = useState<'whitelist' | 'blacklist'>('whitelist')
  const [newDesc, setNewDesc] = useState('')

  const whitelist = rules.filter((r) => r.type === 'whitelist')
  const blacklist = rules.filter((r) => r.type === 'blacklist')

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* 白名单 */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-green-600" />
            <CardTitle className="text-base">IP 白名单</CardTitle>
            <Badge variant="success" className="ml-auto">{whitelist.length}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {whitelist.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2">
                <div>
                  <code className="text-sm font-mono text-slate-800">{r.value}</code>
                  <p className="text-xs text-slate-500 mt-0.5">{r.description}</p>
                </div>
                <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0">
                  <Trash2 className="h-3.5 w-3.5 text-red-400" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 黑名单 */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <ShieldOff className="h-4 w-4 text-red-600" />
            <CardTitle className="text-base">IP 黑名单</CardTitle>
            <Badge variant="danger" className="ml-auto">{blacklist.length}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {blacklist.map((r) => (
              <div key={r.id} className="flex items-center justify-between rounded-lg border border-red-50 bg-red-50/30 px-3 py-2">
                <div>
                  <code className="text-sm font-mono text-slate-800">{r.value}</code>
                  <p className="text-xs text-slate-500 mt-0.5">{r.description}</p>
                </div>
                <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0">
                  <Trash2 className="h-3.5 w-3.5 text-red-400" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 添加新规则 */}
      <Card className="lg:col-span-2">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">添加 IP 规则</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-3">
            <div className="flex-1">
              <label className="text-xs font-medium text-slate-600">IP / CIDR</label>
              <Input value={newIp} onChange={(e) => setNewIp(e.target.value)} placeholder="192.168.1.0/24" className="mt-1" />
            </div>
            <div className="w-32">
              <label className="text-xs font-medium text-slate-600">类型</label>
              <select value={newType} onChange={(e) => setNewType(e.target.value as 'whitelist' | 'blacklist')}
                className="mt-1 flex h-9 w-full rounded-md border border-slate-300 bg-white px-3 py-1 text-sm"
              >
                <option value="whitelist">白名单</option>
                <option value="blacklist">黑名单</option>
              </select>
            </div>
            <div className="flex-1">
              <label className="text-xs font-medium text-slate-600">备注</label>
              <Input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="说明用途" className="mt-1" />
            </div>
            <Button size="sm" className="shrink-0"><Plus className="h-4 w-4 mr-1" />添加</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
