import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard, Activity, Bell,
  Key, Layers, Ticket, BarChart3,
  Shield, Settings,
  Bug, Monitor,
  ChevronDown, Menu, X,
} from 'lucide-react'
import { cn } from '@/lib/utils'

/** 导航分组 */
interface NavGroup {
  label: string
  items: NavItem[]
}
interface NavItem {
  path: string
  label: string
  icon: React.ElementType
}

const navGroups: NavGroup[] = [
  {
    label: '',
    items: [
      { path: '/', label: '仪表盘', icon: LayoutDashboard },
      { path: '/monitor', label: '监控中心', icon: Activity },
      { path: '/alerts', label: '告警管理', icon: Bell },
    ],
  },
  {
    label: '号池管理',
    items: [
      { path: '/pool/channels', label: '渠道管理', icon: Key },
      { path: '/pool/groups', label: '渠道组', icon: Layers },
      { path: '/pool/tokens', label: 'Token 管理', icon: Ticket },
      { path: '/pool/usage', label: '用量分析', icon: BarChart3 },
    ],
  },
  {
    label: '安全网关',
    items: [
      { path: '/guardian/logs', label: '审计日志', icon: Shield },
      { path: '/guardian/settings', label: '安全设置', icon: Settings },
    ],
  },
  {
    label: '测试',
    items: [
      { path: '/chaos', label: '安全测试', icon: Bug },
      { path: '/frontend', label: '前端监控', icon: Monitor },
    ],
  },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set())
  const [mobileOpen, setMobileOpen] = useState(false)

  const toggleGroup = (label: string) => {
    const next = new Set(collapsed)
    next.has(label) ? next.delete(label) : next.add(label)
    setCollapsed(next)
  }

  const sidebarContent = (
    <>
      {/* Logo */}
      <div className="flex h-14 items-center justify-between px-4 border-b border-slate-700/50">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-teal-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
            <span className="text-white font-bold text-sm">HC</span>
          </div>
          <div>
            <span className="font-semibold text-white text-sm">HappyClaw</span>
            <p className="text-[10px] text-slate-400 -mt-0.5">Portal</p>
          </div>
        </div>
        {/* 移动端关闭按钮 */}
        <button className="lg:hidden text-slate-400 hover:text-white" onClick={() => setMobileOpen(false)}>
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* 导航 */}
      <nav className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
        {navGroups.map((group) => (
          <div key={group.label || '__root'}>
            {/* 分组标题 */}
            {group.label && (
              <button
                className="flex w-full items-center justify-between px-3 py-2 mt-3 mb-1 text-[11px] uppercase tracking-wider text-slate-400 hover:text-slate-200 transition-colors"
                onClick={() => toggleGroup(group.label)}
              >
                {group.label}
                <ChevronDown className={cn('h-3 w-3 transition-transform', collapsed.has(group.label) && '-rotate-90')} />
              </button>
            )}

            {/* 导航项 */}
            {!collapsed.has(group.label) && group.items.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-150',
                    isActive
                      ? 'bg-teal-500/15 text-teal-400 shadow-sm'
                      : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                  )
                }
              >
                <item.icon className="h-4 w-4 shrink-0" />
                {item.label}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      {/* 底部版本信息 */}
      <div className="border-t border-slate-700/50 px-4 py-3">
        <p className="text-[10px] text-slate-500">v0.1.0 &middot; Admin</p>
      </div>
    </>
  )

  return (
    <>
      {/* 移动端汉堡按钮 */}
      <button
        className="fixed top-3 left-3 z-50 lg:hidden rounded-lg bg-slate-900 p-2 text-white shadow-lg"
        onClick={() => setMobileOpen(true)}
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* 遮罩 */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setMobileOpen(false)} />
      )}

      {/* 侧边栏 */}
      <aside className={cn(
        'fixed left-0 top-0 z-40 h-screen w-56 flex flex-col bg-slate-900 transition-transform duration-200',
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}>
        {sidebarContent}
      </aside>
    </>
  )
}
