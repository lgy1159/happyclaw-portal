import { useState } from 'react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, Trash2, Globe } from 'lucide-react'
import type { DomainRule } from '@/types/guardian'

interface DomainWhitelistProps {
  rules: DomainRule[]
}

/** 域名白名单管理 */
export function DomainWhitelist({ rules }: DomainWhitelistProps) {
  const [newPattern, setNewPattern] = useState('')
  const [newDesc, setNewDesc] = useState('')

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4 text-teal-600" />
          <CardTitle className="text-base">域名白名单</CardTitle>
        </div>
        <p className="text-xs text-slate-500">控制允许的请求来源域名，用于 CORS 和 Referer 检查。支持通配符。</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-2 mb-4">
          {rules.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/50 px-3 py-2">
              <div className="flex items-center gap-3">
                <code className="text-sm font-mono text-teal-700 bg-teal-50 rounded px-2 py-0.5">{r.pattern}</code>
                <span className="text-xs text-slate-500">{r.description}</span>
              </div>
              <Button variant="ghost" size="icon" className="h-7 w-7">
                <Trash2 className="h-3.5 w-3.5 text-red-400" />
              </Button>
            </div>
          ))}
        </div>

        <div className="flex items-end gap-3 pt-3 border-t border-slate-100">
          <div className="flex-1">
            <label className="text-xs font-medium text-slate-600">域名模式</label>
            <Input value={newPattern} onChange={(e) => setNewPattern(e.target.value)} placeholder="*.example.com" className="mt-1" />
          </div>
          <div className="flex-1">
            <label className="text-xs font-medium text-slate-600">描述</label>
            <Input value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="用途说明" className="mt-1" />
          </div>
          <Button size="sm" className="shrink-0"><Plus className="h-4 w-4 mr-1" />添加</Button>
        </div>
      </CardContent>
    </Card>
  )
}
