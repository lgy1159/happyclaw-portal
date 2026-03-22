# 逻辑层

封装数据请求逻辑和状态管理，使用 @tanstack/react-query 管理服务端状态：

- `useHealthScore.ts` — 健康评分轮询
- `useMetrics.ts` — 指标数据和服务状态
- `useAlerts.ts` — 告警列表
- `useChannels.ts` — 渠道管理和用量统计
- `useAuditLogs.ts` — 审计日志、会话、指纹

所有 hook 都内置 mock 数据，后端不可用时自动降级展示。
