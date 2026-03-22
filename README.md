# HappyClaw Portal

HappyClaw 统一运维门户，聚合所有后端服务的可视化管理界面。

## 技术栈

- React 19 + TypeScript
- Vite 6
- Tailwind CSS 4
- shadcn/ui（radix-ui + lucide-react）
- recharts（图表）
- react-router v7
- @tanstack/react-query

## 快速开始

```bash
npm install
npm run dev
```

开发服务器运行在 `http://localhost:5174`。

## 页面

| 路径 | 页面 | 说明 |
|------|------|------|
| `/` | 仪表盘 | 健康评分 + 关键指标 + 服务状态 |
| `/monitor` | 监控详情 | 5 维雷达图 + 指标趋势 |
| `/alerts` | 告警管理 | 告警列表 + 状态变更 |
| `/pool` | 号池管理 | 渠道 CRUD + 用量统计 |
| `/guardian` | 网关管理 | 审计日志 + 会话 + 指纹 |
| `/chaos` | 安全测试 | 混沌测试报告 |
| `/frontend` | 前端监控 | JS 错误 + Crash + 性能 |

## 目录结构

```
src/
  api/          数据请求层
  hooks/        逻辑层（react-query hooks）
  pages/        页面层
  components/   组件层（layout / dashboard / monitor / pool / guardian / chaos / frontend / ui）
  types/        类型层
  lib/          工具函数
  styles/       样式
```

## 构建

```bash
npm run build
```

产物输出到 `dist/` 目录。
