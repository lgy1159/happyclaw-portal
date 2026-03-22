import { Badge } from '@/components/ui/badge'
import type { RequestLog } from '@/types/pool'

interface RequestLogStreamProps {
  logs: RequestLog[]
}

/** 实时请求日志流 */
export function RequestLogStream({ logs }: RequestLogStreamProps) {
  return (
    <div className="max-h-[400px] overflow-y-auto space-y-1">
      {logs.map((log) => (
        <div
          key={log.id}
          className="flex items-center gap-3 rounded-lg border border-slate-100 bg-white px-3 py-2 text-sm hover:bg-slate-50 transition-colors"
        >
          {/* 时间 */}
          <span className="text-xs text-slate-400 font-mono shrink-0 w-[72px]">
            {new Date(log.timestamp).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>

          {/* 状态 */}
          <Badge variant={log.status === 'success' ? 'success' : 'danger'} className="shrink-0">
            {log.status === 'success' ? 'OK' : 'ERR'}
          </Badge>

          {/* 渠道 + 模型 */}
          <span className="text-slate-600 truncate max-w-[120px]">{log.channel}</span>
          <code className="text-xs bg-slate-50 rounded px-1.5 py-0.5 text-teal-700 truncate max-w-[180px]">{log.model}</code>

          {/* 用户 */}
          <span className="text-slate-500 truncate max-w-[80px]">{log.user}</span>

          {/* 指标 */}
          <span className="ml-auto flex items-center gap-3 text-xs font-mono text-slate-500 shrink-0">
            <span>{log.tokens.toLocaleString()} tok</span>
            <span>{log.latency}ms</span>
          </span>

          {/* 错误信息 */}
          {log.errorMsg && (
            <span className="text-xs text-red-500 truncate max-w-[140px]">{log.errorMsg}</span>
          )}
        </div>
      ))}
    </div>
  )
}
