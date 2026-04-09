# 激进升级方案（2026-04-09）

## 目标

在尽量保持可运行的前提下，将 Vite 生态插件升级到最新；若受运行时约束（Node 版本）限制，采用“当前环境最高可用版本 + 升级前置条件”双阶段策略。

## 已完成（当前环境可运行）

当前机器 Node 版本为 `20.18.0`，已落地以下版本并通过 `typecheck + build`：

- `vite`: `6.4.2`
- `@vitejs/plugin-react`: `5.2.0`
- `unplugin-auto-import`: `21.0.0`
- `vite-plugin-restart`: `2.0.0`
- `antd`: `6.3.5`
- 业务层核心库已升级：
  - `react`: `19.2.5`
  - `react-dom`: `19.2.5`
  - `react-router-dom`: `7.14.0`
  - `@reduxjs/toolkit`: `2.11.2`
  - `react-redux`: `9.2.0`
  - `typescript`: `6.0.2`
  - `eslint`: `10.2.0`
  - `prettier`: `3.8.1`
  - `stylelint`: `17.6.0`
- 其他插件保持最新：
  - `vite-plugin-compression`: `0.5.1`
  - `vite-plugin-html`: `3.2.2`
  - `vite-plugin-imp`: `2.4.0`
  - `vite-plugin-pages`: `0.33.3`
  - `vite-plugin-progress`: `0.0.7`

## 当前剩余未到 latest

- `vite`: `6.4.2`（latest: `8.0.7`）
- `@vitejs/plugin-react`: `5.2.0`（latest: `6.0.1`）

## 为什么不是绝对 latest

- `vite@8.x` 和 `@vitejs/plugin-react@6.x` 需要更高 Node 运行时（要求 `Node >=20.19`）。
- 当前 `Node 20.18.0` 下会直接构建失败，因此先固定到可运行的最高组合（`vite@6 + plugin-react@5`）。
- `antd@6.x` 已完成迁移，当前项目 `typecheck + build` 均通过。

## 第二阶段（绝对 latest）

当 Node 升级后（建议 `22.12+`），执行：

```bash
pnpm up -L vite @vitejs/plugin-react
pnpm install
pnpm typecheck
pnpm build
```

## 建议升级顺序

1. 先升级 Node 运行时（推荐 `22.12+`）
2. 再升级 `vite` / `@vitejs/plugin-react`
3. 升级后执行完整页面回归验证

## 回滚命令（紧急）

如果遇到兼容问题，可快速回退到当前稳定组合：

```bash
pnpm up -D vite@6.4.2 @vitejs/plugin-react@5.2.0
pnpm install
pnpm typecheck
pnpm build
```
