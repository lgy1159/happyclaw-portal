import { Bell, User, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface HeaderProps {
  title: string
  breadcrumbs?: string[]
}

export function Header({ title, breadcrumbs }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur">
      <div>
        {/* 面包屑 */}
        {breadcrumbs && breadcrumbs.length > 1 && (
          <div className="flex items-center gap-1 text-xs text-slate-400 mb-0.5">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="h-3 w-3" />}
                <span className={i === breadcrumbs.length - 1 ? 'text-slate-600' : ''}>{crumb}</span>
              </span>
            ))}
          </div>
        )}
        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />
        </Button>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-2.5 py-1.5">
          <div className="h-7 w-7 rounded-full bg-teal-100 flex items-center justify-center">
            <User className="h-3.5 w-3.5 text-teal-700" />
          </div>
          <span className="text-sm font-medium text-slate-700">Admin</span>
        </div>
      </div>
    </header>
  )
}
