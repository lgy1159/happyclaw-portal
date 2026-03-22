import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { IpRuleList } from '@/components/guardian/IpRuleList'
import { DomainWhitelist } from '@/components/guardian/DomainWhitelist'
import { CspEditor } from '@/components/guardian/CspEditor'
import { RateLimitEditor } from '@/components/guardian/RateLimitEditor'
import { TokenSecurityPanel } from '@/components/guardian/TokenSecurityPanel'
import { useIpRules, useDomainRules, useCspConfig, useRateLimitRules, useTokenSecurityConfig } from '@/hooks/useGuardianSettings'

/** Guardian 安全设置页 */
export function GuardianSettingsPage() {
  const { data: ipRules } = useIpRules()
  const { data: domainRules } = useDomainRules()
  const { data: cspConfig } = useCspConfig()
  const { data: rateLimitRules } = useRateLimitRules()
  const { data: tokenConfig } = useTokenSecurityConfig()

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <Tabs defaultValue="ip" className="space-y-4">
        <TabsList>
          <TabsTrigger value="ip">IP 管理</TabsTrigger>
          <TabsTrigger value="domain">域名白名单</TabsTrigger>
          <TabsTrigger value="csp">CSP 策略</TabsTrigger>
          <TabsTrigger value="ratelimit">限流配置</TabsTrigger>
          <TabsTrigger value="token">Token 安全</TabsTrigger>
        </TabsList>

        <TabsContent value="ip">
          <IpRuleList rules={ipRules ?? []} />
        </TabsContent>

        <TabsContent value="domain">
          <DomainWhitelist rules={domainRules ?? []} />
        </TabsContent>

        <TabsContent value="csp">
          {cspConfig && <CspEditor config={cspConfig} />}
        </TabsContent>

        <TabsContent value="ratelimit">
          <RateLimitEditor rules={rateLimitRules ?? []} />
        </TabsContent>

        <TabsContent value="token">
          {tokenConfig && <TokenSecurityPanel config={tokenConfig} />}
        </TabsContent>
      </Tabs>
    </div>
  )
}
