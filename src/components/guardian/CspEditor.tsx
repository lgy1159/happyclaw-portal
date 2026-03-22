import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Code, Copy, Save } from 'lucide-react'
import type { CspConfig } from '@/types/guardian'

interface CspEditorProps {
  config: CspConfig
}

/** CSP 指令编辑行 */
function DirectiveRow({ name, values }: { name: string; values: string[] }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-slate-100 bg-slate-50/30 p-3">
      <code className="text-sm font-mono font-semibold text-slate-700 shrink-0 w-28">{name}</code>
      <div className="flex flex-wrap gap-1.5">
        {values.map((v, i) => (
          <Badge key={i} variant="outline" className="font-mono text-xs">{v}</Badge>
        ))}
      </div>
    </div>
  )
}

/** CSP 配置编辑器 */
export function CspEditor({ config }: CspEditorProps) {
  /** 生成完整的 CSP header 预览 */
  const generateHeader = () => {
    const parts: string[] = []
    if (config.defaultSrc.length) parts.push(`default-src ${config.defaultSrc.join(' ')}`)
    if (config.scriptSrc.length) parts.push(`script-src ${config.scriptSrc.join(' ')}`)
    if (config.styleSrc.length) parts.push(`style-src ${config.styleSrc.join(' ')}`)
    if (config.connectSrc.length) parts.push(`connect-src ${config.connectSrc.join(' ')}`)
    if (config.imgSrc.length) parts.push(`img-src ${config.imgSrc.join(' ')}`)
    return parts.join('; ')
  }

  const headerValue = generateHeader()

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center gap-2">
          <Code className="h-4 w-4 text-indigo-600" />
          <CardTitle className="text-base">Content Security Policy</CardTitle>
        </div>
        <p className="text-xs text-slate-500">配置 CSP 响应头，限制页面可加载的资源来源。</p>
      </CardHeader>
      <CardContent className="space-y-3">
        <DirectiveRow name="default-src" values={config.defaultSrc} />
        <DirectiveRow name="script-src" values={config.scriptSrc} />
        <DirectiveRow name="style-src" values={config.styleSrc} />
        <DirectiveRow name="connect-src" values={config.connectSrc} />
        <DirectiveRow name="img-src" values={config.imgSrc} />

        {/* 生成的 Header 预览 */}
        <div className="mt-4 rounded-lg border border-indigo-100 bg-indigo-50/30 p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-indigo-700">生成的 CSP Header</span>
            <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={() => navigator.clipboard.writeText(headerValue)}>
              <Copy className="h-3 w-3 mr-1" />复制
            </Button>
          </div>
          <code className="block text-xs font-mono text-slate-700 break-all leading-relaxed">{headerValue}</code>
        </div>

        <div className="flex justify-end pt-2">
          <Button size="sm"><Save className="h-4 w-4 mr-1" />保存配置</Button>
        </div>
      </CardContent>
    </Card>
  )
}
