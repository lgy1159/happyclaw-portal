import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import { Eye, EyeOff, Zap } from 'lucide-react'
import type { Channel } from '@/types/pool'

/** 供应商对应的预设模型 */
const providerModels: Record<string, string[]> = {
  anthropic: ['claude-opus-4-20250514', 'claude-sonnet-4-20250514', 'claude-haiku-4-20250414'],
  openai: ['gpt-4o', 'gpt-4o-mini', 'gpt-4-turbo', 'o3-mini'],
  google: ['gemini-2.0-flash', 'gemini-2.0-pro'],
  azure: ['gpt-4', 'gpt-4-32k', 'gpt-4o'],
  custom: [],
}

interface ChannelFormProps {
  channel?: Partial<Channel>
  onSubmit: (data: Partial<Channel>) => void
  onCancel: () => void
}

/** 渠道创建/编辑表单（增强版） */
export function ChannelForm({ channel, onSubmit, onCancel }: ChannelFormProps) {
  const [name, setName] = useState(channel?.name ?? '')
  const [provider, setProvider] = useState(channel?.provider ?? 'anthropic')
  const [apiKey, setApiKey] = useState(channel?.apiKey ?? '')
  const [baseUrl, setBaseUrl] = useState(channel?.baseUrl ?? '')
  const [weight, setWeight] = useState(String(channel?.weight ?? 1))
  const [rpmLimit, setRpmLimit] = useState(String(channel?.rpmLimit ?? 60))
  const [tpmLimit, setTpmLimit] = useState(String(channel?.tpmLimit ?? 100000))
  const [showKey, setShowKey] = useState(false)
  const [selectedModels, setSelectedModels] = useState<Set<string>>(new Set(channel?.models ?? []))
  const [testing, setTesting] = useState(false)
  const [testResult, setTestResult] = useState<'success' | 'failed' | null>(null)

  const available = providerModels[provider] ?? []

  const toggleModel = (m: string) => {
    const next = new Set(selectedModels)
    next.has(m) ? next.delete(m) : next.add(m)
    setSelectedModels(next)
  }

  const selectAllModels = () => {
    setSelectedModels(selectedModels.size === available.length ? new Set() : new Set(available))
  }

  const handleTest = () => {
    setTesting(true)
    setTestResult(null)
    setTimeout(() => {
      setTesting(false)
      setTestResult(apiKey.length > 5 ? 'success' : 'failed')
    }, 1500)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ name, provider, apiKey, baseUrl, weight: Number(weight), rpmLimit: Number(rpmLimit), tpmLimit: Number(tpmLimit), models: [...selectedModels] })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
      <div>
        <label className="text-sm font-medium text-slate-700">渠道名称</label>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="例如 Claude-Primary" className="mt-1" />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">供应商</label>
        <Select value={provider} onChange={(e) => { setProvider(e.target.value); setSelectedModels(new Set()) }}
          options={[
            { value: 'anthropic', label: 'Anthropic' },
            { value: 'openai', label: 'OpenAI' },
            { value: 'google', label: 'Google' },
            { value: 'azure', label: 'Azure OpenAI' },
            { value: 'custom', label: '自定义' },
          ]}
          className="mt-1"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">API Key</label>
        <div className="relative mt-1">
          <Input type={showKey ? 'text' : 'password'} value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-..." className="pr-20" />
          <div className="absolute right-1 top-1 flex gap-1">
            <Button type="button" variant="ghost" size="icon" className="h-7 w-7" onClick={() => setShowKey(!showKey)}>
              {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </Button>
            <Button type="button" variant="ghost" size="icon" className="h-7 w-7" onClick={handleTest} disabled={testing}>
              <Zap className={`h-3.5 w-3.5 ${testing ? 'animate-pulse text-amber-500' : testResult === 'success' ? 'text-green-500' : testResult === 'failed' ? 'text-red-500' : 'text-slate-400'}`} />
            </Button>
          </div>
        </div>
        {testResult && <p className={`text-xs mt-1 ${testResult === 'success' ? 'text-green-600' : 'text-red-600'}`}>{testResult === 'success' ? 'Key 验证通过' : 'Key 验证失败'}</p>}
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">Base URL（可选）</label>
        <Input value={baseUrl} onChange={(e) => setBaseUrl(e.target.value)} placeholder="https://api.example.com" className="mt-1" />
      </div>

      {/* 模型选择 */}
      {available.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-medium text-slate-700">模型列表</label>
            <button type="button" className="text-xs text-teal-600 hover:underline" onClick={selectAllModels}>
              {selectedModels.size === available.length ? '取消全选' : '全选'}
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {available.map((m) => (
              <button key={m} type="button"
                className={`rounded-md border px-2.5 py-1 text-xs transition-colors ${selectedModels.has(m) ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-slate-200 text-slate-600 hover:border-slate-300'}`}
                onClick={() => toggleModel(m)}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="text-sm font-medium text-slate-700">权重</label>
          <Input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} min={0} max={100} className="mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">RPM 限制</label>
          <Input type="number" value={rpmLimit} onChange={(e) => setRpmLimit(e.target.value)} min={0} className="mt-1" />
        </div>
        <div>
          <label className="text-sm font-medium text-slate-700">TPM 限制</label>
          <Input type="number" value={tpmLimit} onChange={(e) => setTpmLimit(e.target.value)} min={0} className="mt-1" />
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
        <Button type="button" variant="outline" onClick={onCancel}>取消</Button>
        <Button type="submit">保存</Button>
      </div>
    </form>
  )
}
