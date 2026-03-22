import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Key, Save, RefreshCw } from 'lucide-react'
import type { TokenSecurityConfig } from '@/types/guardian'

interface TokenSecurityPanelProps {
  config: TokenSecurityConfig
}

/** Token 安全配置面板 */
export function TokenSecurityPanel({ config }: TokenSecurityPanelProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Key className="h-4 w-4 text-teal-600" />
          <CardTitle className="text-base">Token 安全配置</CardTitle>
        </div>
        <p className="text-xs text-slate-500">管理服务端签名密钥和 Token 生命周期。</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 服务器密钥 */}
        <div>
          <label className="text-sm font-medium text-slate-700">服务器密钥 (HMAC Secret)</label>
          <div className="flex items-center gap-2 mt-1">
            <Input type="password" value={config.serverSecret} readOnly className="flex-1 font-mono" />
            <Button variant="outline" size="sm"><RefreshCw className="h-3.5 w-3.5 mr-1" />重新生成</Button>
          </div>
          <p className="text-xs text-slate-400 mt-1">用于签名和验证 JWT Token</p>
        </div>

        {/* Token 有效期 */}
        <div>
          <label className="text-sm font-medium text-slate-700">Token 有效期</label>
          <div className="flex items-center gap-2 mt-1">
            <Input type="number" defaultValue={config.tokenTtlMinutes} className="w-32" />
            <span className="text-sm text-slate-500">分钟</span>
            <span className="text-xs text-slate-400">({(config.tokenTtlMinutes / 60).toFixed(0)} 小时)</span>
          </div>
        </div>

        {/* 轮换策略 */}
        <div className="rounded-lg border border-slate-100 bg-slate-50/50 p-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-sm font-medium text-slate-700">Token 自动轮换</p>
              <p className="text-xs text-slate-500 mt-0.5">定期自动更新服务器密钥，旧 Token 在过渡期内仍有效</p>
            </div>
            <Badge variant={config.rotationEnabled ? 'success' : 'outline'}>
              {config.rotationEnabled ? '已启用' : '未启用'}
            </Badge>
          </div>
          {config.rotationEnabled && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-600">轮换间隔:</span>
              <Input type="number" defaultValue={config.rotationIntervalHours} className="w-24" />
              <span className="text-sm text-slate-500">小时</span>
              <span className="text-xs text-slate-400">({(config.rotationIntervalHours / 24).toFixed(0)} 天)</span>
            </div>
          )}
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100">
          <Button size="sm"><Save className="h-4 w-4 mr-1" />保存配置</Button>
        </div>
      </CardContent>
    </Card>
  )
}
