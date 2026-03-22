import { useState } from 'react'
import { Plus, Key, Users, AlertCircle } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { TokenTable } from '@/components/pool/TokenTable'
import { usePoolTokens } from '@/hooks/usePoolTokens'
import { usePoolGroups } from '@/hooks/usePoolGroups'

/** Token 管理页 */
export function PoolTokensPage() {
  const { data: tokens } = usePoolTokens()
  const { data: groups } = usePoolGroups()
  const [dialogOpen, setDialogOpen] = useState(false)

  const list = tokens ?? []
  const activeCount = list.filter((t) => t.status === 'active').length
  const expiredCount = list.filter((t) => t.status === 'expired').length

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 概览 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">总 Token 数</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{list.length}</p>
              </div>
              <div className="rounded-lg bg-teal-50 p-2.5"><Key className="h-5 w-5 text-teal-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">活跃 Token</p>
                <p className="text-2xl font-bold text-green-600 mt-1">{activeCount}</p>
              </div>
              <div className="rounded-lg bg-green-50 p-2.5"><Users className="h-5 w-5 text-green-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">已过期</p>
                <p className="text-2xl font-bold text-red-600 mt-1">{expiredCount}</p>
              </div>
              <div className="rounded-lg bg-red-50 p-2.5"><AlertCircle className="h-5 w-5 text-red-600" /></div>
            </div>
          </CardContent>
        </Card>
        <Card className="hover:-translate-y-0.5 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">今日总用量</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {list.reduce((s, t) => s + t.usedDaily, 0).toLocaleString()}
                </p>
              </div>
              <div className="rounded-lg bg-blue-50 p-2.5"><Key className="h-5 w-5 text-blue-600" /></div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Token 列表 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Token 列表</CardTitle>
            <p className="text-sm text-slate-500 mt-1">分发给下游用户的 API 订阅 Token</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm"><Plus className="h-4 w-4 mr-1" />创建 Token</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>创建 Token</DialogTitle></DialogHeader>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setDialogOpen(false) }}>
                <div>
                  <label className="text-sm font-medium text-slate-700">名称</label>
                  <Input placeholder="例如 生产环境主 Token" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">绑定渠道组</label>
                  <Select
                    className="mt-1"
                    options={(groups ?? []).map((g) => ({ value: g.id, label: g.name }))}
                    placeholder="选择渠道组"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-sm font-medium text-slate-700">日配额</label>
                    <Input type="number" placeholder="50000" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">月配额</label>
                    <Input type="number" placeholder="1000000" className="mt-1" />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-slate-700">总配额</label>
                    <Input type="number" placeholder="-1 为无限" className="mt-1" />
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">过期时间</label>
                  <Input type="date" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">IP 白名单（可选）</label>
                  <Input placeholder="逗号分隔，如 10.0.0.0/8,172.16.0.0/12" className="mt-1" />
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>取消</Button>
                  <Button type="submit">创建</Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <TokenTable tokens={list} />
        </CardContent>
      </Card>
    </div>
  )
}
