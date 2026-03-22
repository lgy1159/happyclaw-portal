import { useState } from 'react'
import { Plus, Layers } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { GroupTable } from '@/components/pool/GroupTable'
import { usePoolGroups } from '@/hooks/usePoolGroups'

/** 渠道组管理页 */
export function PoolGroupsPage() {
  const { data: groups } = usePoolGroups()
  const [dialogOpen, setDialogOpen] = useState(false)
  const list = groups ?? []

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* 说明卡片 */}
      <Card className="border-teal-200 bg-teal-50/30">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Layers className="h-5 w-5 text-teal-600 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-teal-800">渠道组将多个渠道聚合为一个逻辑单元</p>
              <p className="text-xs text-teal-600 mt-1">
                通过模型匹配规则自动路由请求到对应渠道组，支持轮询、加权和故障转移三种负载均衡策略。
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 渠道组列表 */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>渠道组列表</CardTitle>
            <p className="text-sm text-slate-500 mt-1">共 {list.length} 个渠道组</p>
          </div>
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button size="sm"><Plus className="h-4 w-4 mr-1" />创建渠道组</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>创建渠道组</DialogTitle></DialogHeader>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setDialogOpen(false) }}>
                <div>
                  <label className="text-sm font-medium text-slate-700">组名称</label>
                  <Input placeholder="例如 Claude 系列" className="mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">模型匹配规则</label>
                  <Input placeholder="正则，如 claude-*" className="mt-1" />
                  <p className="text-xs text-slate-400 mt-1">支持通配符，如 claude-*、gpt-4*、*（匹配全部）</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700">负载均衡策略</label>
                  <Select
                    className="mt-1"
                    options={[
                      { value: 'round-robin', label: '轮询 (Round Robin)' },
                      { value: 'weighted', label: '加权 (Weighted)' },
                      { value: 'failover', label: '故障转移 (Failover)' },
                    ]}
                  />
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
          <GroupTable groups={list} />
        </CardContent>
      </Card>
    </div>
  )
}
