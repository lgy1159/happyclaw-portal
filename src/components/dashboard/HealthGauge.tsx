import { cn } from '@/lib/utils'
import { getHealthColor, getHealthLabel, getHealthBg } from '@/lib/constants'

interface HealthGaugeProps {
  score: number
}

/** 健康评分仪表盘（圆形进度条） */
export function HealthGauge({ score }: HealthGaugeProps) {
  const radius = 80
  const stroke = 10
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const label = getHealthLabel(score)

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative">
        <svg width={200} height={200} className="-rotate-90">
          {/* 背景圆环 */}
          <circle
            cx={100} cy={100} r={radius}
            fill="none" stroke="#e2e8f0" strokeWidth={stroke}
          />
          {/* 进度圆环 */}
          <circle
            cx={100} cy={100} r={radius}
            fill="none"
            stroke={score >= 90 ? '#22c55e' : score >= 70 ? '#f59e0b' : '#ef4444'}
            strokeWidth={stroke}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-700"
          />
        </svg>
        {/* 中心文字 */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={cn('text-4xl font-bold', getHealthColor(score))}>
            {score}
          </span>
          <span className="text-sm text-slate-500">/ 100</span>
        </div>
      </div>
      <span className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold text-white',
        getHealthBg(score)
      )}>
        {label}
      </span>
    </div>
  )
}
