.PHONY: dev build preview install clean typecheck

# 启动开发服务器
dev:
	npm run dev

# 构建生产版本
build:
	npm run build

# 预览构建结果
preview:
	npm run preview

# 安装依赖
install:
	npm install

# 清理构建产物
clean:
	rm -rf dist node_modules/.vite

# TypeScript 类型检查
typecheck:
	npx tsc --noEmit

# 显示帮助
help:
	@echo "可用命令："
	@echo "  make dev       - 启动开发服务器 (端口 5174)"
	@echo "  make build     - 构建生产版本"
	@echo "  make preview   - 预览构建结果"
	@echo "  make install   - 安装依赖"
	@echo "  make clean     - 清理构建产物"
	@echo "  make typecheck - TypeScript 类型检查"
