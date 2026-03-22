# 数据请求层

封装所有后端 API 调用，按服务模块拆分：

- `client.ts` — 统一 HTTP 请求封装（fetch + 超时 + 错误处理）
- `monitor.ts` — Monitor 服务 API（健康评分、指标、告警）
- `guardian.ts` — Guardian 网关 API（审计日志、会话、指纹）
- `pool.ts` — Pool 号池 API（渠道 CRUD、用量统计）
- `chaos.ts` — 混沌测试报告 API（静态 JSON）
- `frontend.ts` — 前端监控 API（JS 错误、Crash、性能）

## 代理配置

开发环境通过 Vite proxy 转发请求到各后端服务（见 `vite.config.ts`）。
