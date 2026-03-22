import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'
import type { Channel } from '@/types/pool'

interface ChannelFormProps {
  channel?: Partial<Channel>
  onSubmit: (data: Partial<Channel>) => void
  onCancel: () => void
}

/** 渠道创建/编辑表单 */
export function ChannelForm({ channel, onSubmit, onCancel }: ChannelFormProps) {
  const [name, setName] = useState(channel?.name ?? '')
  const [provider, setProvider] = useState(channel?.provider ?? 'openai')
  const [weight, setWeight] = useState(String(channel?.weight ?? 1))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit({ name, provider, weight: Number(weight) })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="text-sm font-medium text-slate-700">名称</label>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="渠道名称" className="mt-1" />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700">提供商</label>
        <Select
          value={provider}
          onChange={(e) => setProvider(e.target.value)}
          options={[
            { value: 'openai', label: 'OpenAI' },
            { value: 'anthropic', label: 'Anthropic' },
            { value: 'azure', label: 'Azure OpenAI' },
          ]}
          className="mt-1"
        />
      </div>
      <div>
        <label className="text-sm font-medium text-slate-700">权重</label>
        <Input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} min={0} max={100} className="mt-1" />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>取消</Button>
        <Button type="submit">保存</Button>
      </div>
    </form>
  )
}
