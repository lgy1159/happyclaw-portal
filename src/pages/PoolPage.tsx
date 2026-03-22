import { Navigate } from 'react-router-dom'

/** 旧号池页面重定向到新的渠道管理页 */
export function PoolPage() {
  return <Navigate to="/pool/channels" replace />
}
