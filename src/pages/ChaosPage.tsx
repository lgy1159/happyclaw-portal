import { useQuery } from '@tanstack/react-query'
import { fetchChaosReport } from '@/api/chaos'
import { TestSummary } from '@/components/chaos/TestSummary'
import { SecurityReport } from '@/components/chaos/SecurityReport'
import { VulnerabilityList } from '@/components/chaos/VulnerabilityList'
import { AttackVector } from '@/components/chaos/AttackVector'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import type { ChaosReport } from '@/types/chaos'

/** Mock 混沌测试报告 */
const mockReport: ChaosReport = {
  summary: { total: 156, passed: 142, failed: 8, skipped: 6, duration: 45200, timestamp: new Date().toISOString() },
  vulnerabilities: [
    { id: 'v1', title: 'SQL 注入 — 用户输入未转义', severity: 'critical', category: '注入攻击', description: '部分 API 参数未经过滤直接拼入 SQL', recommendation: '使用参数化查询', status: 'fixed' },
    { id: 'v2', title: 'XSS — Markdown 渲染未过滤', severity: 'high', category: '跨站脚本', description: 'Markdown 内容中的 script 标签未被过滤', recommendation: '使用 DOMPurify', status: 'open' },
    { id: 'v3', title: 'CSRF Token 缺失', severity: 'medium', category: '请求伪造', description: '部分 POST 端点未校验 CSRF token', recommendation: '添加 CSRF 中间件', status: 'open' },
    { id: 'v4', title: 'Cookie HttpOnly 未设置', severity: 'low', category: '配置问题', description: '部分 Cookie 缺少 HttpOnly 属性', recommendation: '设置 HttpOnly 和 Secure', status: 'fixed' },
  ],
  attackVectors: [
    { category: '注入攻击', total: 45, blocked: 43, passed: 2, vectors: ['SQL注入', '命令注入', 'LDAP注入'] },
    { category: '跨站脚本', total: 38, blocked: 35, passed: 3, vectors: ['反射型XSS', '存储型XSS', 'DOM XSS'] },
    { category: '请求伪造', total: 22, blocked: 20, passed: 2, vectors: ['CSRF', 'SSRF'] },
    { category: '认证绕过', total: 30, blocked: 29, passed: 1, vectors: ['暴力破解', '会话固定', 'Token伪造'] },
    { category: '文件操作', total: 21, blocked: 21, passed: 0, vectors: ['路径遍历', '文件上传', '符号链接'] },
  ],
  generatedAt: new Date().toISOString(),
}

/** 安全测试页 */
export function ChaosPage() {
  const { data: report } = useQuery({
    queryKey: ['chaosReport'],
    queryFn: async () => {
      try { return await fetchChaosReport() } catch { return mockReport }
    },
  })

  if (!report) return null

  return (
    <div className="space-y-6">
      {/* 概览行 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TestSummary summary={report.summary} />
        <div className="lg:col-span-2">
          <SecurityReport vulnerabilities={report.vulnerabilities} />
        </div>
      </div>

      {/* 攻击向量 */}
      <AttackVector vectors={report.attackVectors} />

      {/* 漏洞列表 */}
      <Card>
        <CardHeader><CardTitle>漏洞详情</CardTitle></CardHeader>
        <CardContent>
          <VulnerabilityList vulnerabilities={report.vulnerabilities} />
        </CardContent>
      </Card>
    </div>
  )
}
