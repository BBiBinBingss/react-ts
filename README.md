# React + TypeScript 管理端框架（详细版）

## 1. 项目简介

本项目是一个基于 `React 19 + TypeScript 6 + Vite 6` 的前端管理端框架，目标是提供：

- 清晰的功能模块划分（页面/路由/状态/工具）
- 可维护的布局体系（头部、侧边导航、内容区）
- 路由权限与全屏页面分离控制
- 轻量全局状态（Zustand）+ 语言持久化
- 文件系统自动路由 + 关键路由显式托管

适用于中后台系统、运营平台、管理门户等项目基础骨架。

---

## 2. 技术栈与版本（当前）

### 核心运行时

- `react`: `^19.2.5`
- `react-dom`: `^19.2.5`
- `react-router-dom`: `^7.14.0`
- `typescript`: `^6.0.2`
- `vite`: `^6.4.2`

### UI 与请求

- `antd`: `^6.3.5`
- `axios`: `^1.15.0`
- `qs`: `^6.15.1`
- `less`: `^4.6.4`

### 状态与构建生态

- `zustand`: `^5.0.12`
- `@vitejs/plugin-react`: `^5.2.0`
- `vite-plugin-pages`: `^0.33.3`
- `vite-plugin-html` / `vite-plugin-compression` / `vite-plugin-progress` / `vite-plugin-restart`

---

## 3. 快速开始

### 安装依赖

```sh
pnpm install
```

### 启动开发环境

```sh
pnpm dev
```

### 类型检查

```sh
pnpm typecheck
```

### 构建生产包

```sh
pnpm build
```

### 本地预览构建产物

```sh
pnpm preview
```

---

## 4. 目录结构（重点）

```text
src/
├── api/                 # 接口层
├── assets/              # 静态资源与全局样式
├── components/          # 通用组件
├── hooks/               # 业务复用逻辑（当前包含 lazyLoad）
├── layout/              # 布局系统（BasicLayout + menu）
├── pages/               # 页面模块（按功能文件夹组织）
├── routes/              # 路由定义与守卫
├── store/               # Zustand 状态管理（自动加载模块）
├── styles/              # 额外全局样式
└── utils/               # 通用工具函数
```

---

## 5. 架构说明

### 5.1 路由架构

路由聚合入口：`src/routes/index.tsx`

- `keyRoutes`：关键显式路由（如 `/`、`/index`、`/login`）
- `autoRoutes`：基于 `vite-plugin-pages` 自动生成
- `errorRoutes`：`403/404/500` 与兜底 `*`

组合顺序：

1. `keyRoutes`
2. `autoRoutes`
3. `errorRoutes`

说明：

- 关键路径显式托管，保证可控性
- 通配符路由始终放最后
- 路由元信息 `meta` 用于标题、鉴权、菜单排序、隐藏等

### 5.2 布局架构

布局主文件：`src/layout/BasicLayout.tsx`

- 左侧：可折叠侧边导航（`menu`）
- 右侧：头部（折叠按钮、页面标题、语言切换、用户区）+ 内容区
- 样式文件：`src/layout/BasicLayout.less`

`AppContent` 负责根据路由元信息决定页面是否使用布局。

### 5.3 状态管理（Zustand）

入口：`src/store/index.ts`

- 自动加载：`import.meta.glob("./modules/*/index.ts", { eager: true })`
- 当前模块：`src/store/modules/locale/index.ts`

`locale` 模块能力：

- `useAppLocale`：读取当前语言
- `setLocale`：切换语言
- `t(locale, key)`：文案读取
- `antdLocaleMap`：对接 Ant Design 国际化

持久化策略：`sessionStorage`（刷新页面保留，关闭会话清空）。

### 5.4 Hooks 设计

当前核心：`src/hooks/useLazyLoad/index.tsx`

- 命令式函数风格
- `Suspense + Spin` 加载态
- `ErrorBoundary + Result` 错误兜底
- 路由懒加载统一经由 `lazyLoad(...)` 包装

说明：当前不使用 `hooks` 统一出口，按具体路径直接引入。

### 5.5 请求模块

位于 `src/utils/request/`，按职责拆分：

- `client.ts`：axios client 创建
- `instance.ts`：请求/响应拦截
- `methods.ts`：`request/get/post/put/del`
- `cancel.ts`：重复请求取消
- `status.ts`：状态码文案
- `type.ts`：请求响应类型

---

## 6. 国际化说明

当前国际化在 `store locale` 模块内聚合，不再使用独立 `src/locales`。

文案组织方式：

```text
src/store/modules/locale/
├── index.ts
├── common/
│   ├── zh_CN.ts
│   └── en_US.ts
└── index/
    ├── zh_CN.ts
    └── en_US.ts
```

新增文案步骤：

1. 在对应功能模块目录添加 `zh_CN.ts` / `en_US.ts`
2. 使用键名约定如 `module.key`
3. 页面中通过 `t(locale, "module.key")` 读取

---

## 7. 开发约定

### 7.1 代码风格

- 统一使用 TypeScript
- 优先显式类型与可读性
- 避免不必要的 `any` 和强制断言

### 7.2 路由约定

- 页面路由优先使用功能模块文件夹
- `meta` 承载权限、标题、菜单展示、排序信息
- 错误路由与兜底路由必须放在后部

### 7.3 状态约定

- `store/modules/*/index.ts` 为模块入口
- `store/index.ts` 自动聚合模块导出
- 模块内部关注“单一职责”

### 7.4 Hooks 约定

- Hook/工具命名与语义保持一致
- 非 Hook 的函数不强行加 `use` 前缀
- 优先命令式、可调试的实现

---

## 8. 常用维护入口

- 路由主入口：`src/routes/index.tsx`
- 关键路由：`src/routes/constants/keyRoutes.tsx`
- 布局主入口：`src/layout/BasicLayout.tsx`
- 侧边菜单：`src/layout/components/menu/index.tsx`
- 状态主入口：`src/store/index.ts`
- 语言模块：`src/store/modules/locale/index.ts`
- 懒加载封装：`src/hooks/useLazyLoad/index.tsx`

---

## 9. 常见问题（FAQ）

### Q1：为什么首页跳到 404？

- 检查 `keyRoutes` 是否包含 `/` 与 `/index`
- 检查 `errorRoutes` 的 `*` 是否在最后
- 检查自动路由过滤规则是否误过滤关键路径

### Q2：菜单不显示某个路由？

- 检查该路由 `meta.title`
- 检查 `meta.hidden !== true`
- 检查 `meta.requiresAuth === true`

### Q3：语言切换不生效？

- 检查文案 key 是否在 `zh_CN/en_US` 同步存在
- 检查页面是否使用 `useAppLocale` + `t(...)`
- 检查 `ConfigProvider` 是否使用 `antdLocaleMap[locale]`

---

## 10. 质量校验建议

提交前至少执行：

```sh
pnpm typecheck
pnpm build
```

如涉及样式规范，可补充：

```sh
pnpm lint:style
```

---

## 11. 后续可选优化

- 增加 ESLint 命令并接入 CI
- 为路由 `meta.icon` 建立类型安全枚举
- 增加统一错误上报（Sentry/自建日志）
- 补充单测（路由守卫、store 模块、请求拦截器）

---

## 12. 新功能开发流程（推荐）

以下流程可作为团队统一开发模板。

### 12.1 新增页面模块

在 `src/pages/` 下按功能建目录，例如 `report/`：

```text
src/pages/report/
├── index.tsx
├── index.less
└── type.ts
```

建议：

- 页面组件命名保持语义化（如 `ReportPage`）
- 页面样式就近维护在模块内
- 页面入参和局部类型统一放 `type.ts`

### 12.2 配置路由

优先判断是否属于“关键路由”还是“自动路由”：

1. 关键路由（必须可控）→ 在 `src/routes/constants/keyRoutes.tsx` 显式配置
2. 普通业务页（可自动发现）→ 放入 `src/pages`，由 `vite-plugin-pages` 自动生成

若需要菜单展示，请在路由 `meta` 中设置：

- `title`
- `requiresAuth: true`
- `orderNo`（可选）
- `icon`（可选）

### 12.3 接入状态（可选）

如需新增全局状态模块：

1. 新建 `src/store/modules/<module>/index.ts`
2. 在模块内导出所需 hook/方法
3. `src/store/index.ts` 会自动聚合 `modules/*/index.ts`

### 12.4 接入接口请求（可选）

1. 在 `src/api/<domain>/` 新建接口文件
2. 使用 `src/utils/request` 暴露的方法调用后端
3. 统一处理错误提示和状态码映射

### 12.5 国际化文案（可选）

在 `src/store/modules/locale/` 下按功能模块增加 `zh_CN.ts / en_US.ts`，然后在页面用：

```ts
t(locale, "module.key")
```

### 12.6 开发完成前检查

```sh
pnpm typecheck
pnpm build
```

---

## 13. 环境变量与发布说明

### 13.1 当前配置来源

项目配置由两部分组成：

1. `config/constant.ts`（本地常量配置）
2. Vite 环境变量（`import.meta.env` / `loadEnv`）

当前代码中已使用的关键环境变量：

- `VITE_APP_TITLE`：页面标题注入（`vite-plugin-html`）
- `VITE_BASE_URL`：请求基地址（`src/utils/request/instance.ts`）

当前常量配置（`config/constant.ts`）示例：

- `VITE_PORT`
- `API_BASE_URL`
- `API_TARGET_URL`
- `COMPRESSION`

### 13.2 模式与命令

- 开发：`pnpm dev`（`--mode development`）
- 开发构建：`pnpm build:dev`（`--mode development`）
- 生产构建：`pnpm build` / `pnpm build:pro`（`--mode production`）

说明：压缩插件仅在 `production` 构建且 `COMPRESSION=true` 时启用。

### 13.3 发布建议流程

1. 拉取最新代码并安装依赖
2. 执行类型检查
3. 执行生产构建
4. 部署 `dist/` 到静态服务器

推荐命令：

```sh
pnpm install
pnpm typecheck
pnpm build
```

### 13.4 常见发布问题

- **页面标题未生效**：检查 `VITE_APP_TITLE` 是否配置
- **接口请求地址异常**：检查 `VITE_BASE_URL` 与代理配置
- **打包后路径 404**：检查部署基路径与 `vite.config.ts` 中 `base` 设置
