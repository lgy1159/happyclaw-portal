/** 测试报告概览 */
export interface TestSummaryData {
  total: number
  passed: number
  failed: number
  skipped: number
  duration: number
  timestamp: string
}

/** 安全漏洞 */
export interface Vulnerability {
  id: string
  title: string
  severity: 'critical' | 'high' | 'medium' | 'low'
  category: string
  description: string
  recommendation: string
  status: 'open' | 'fixed' | 'accepted'
}

/** 攻击向量 */
export interface AttackVectorData {
  category: string
  total: number
  blocked: number
  passed: number
  vectors: string[]
}

/** 混沌测试报告 */
export interface ChaosReport {
  summary: TestSummaryData
  vulnerabilities: Vulnerability[]
  attackVectors: AttackVectorData[]
  generatedAt: string
}
