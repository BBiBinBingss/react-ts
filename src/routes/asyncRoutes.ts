import { lazy } from "react"
import type { RouteObject } from "./type"
import lazyLoad from "/@/hooks/useLazyLoad"

/**
 * 异步路由配置
 *
 * 特点：
 * - 需要用户身份验证（requiresAuth: true）
 * - 支持基于角色和权限的访问控制
 * - 支持页面缓存（KeepAlive）以提升性能
 * - 保持扁平化结构，无 children 嵌套
 *
 * @remarks
 * 1. 所有异步路由都需要设置 requiresAuth: true
 * 2. 根据业务需求添加 roles 和 permissions 字段
 * 3. keepAlive 应仅用于数据量大的页面，避免过度缓存
 * 4. 路由层级保持简洁，页面级组件不应有 children 子路由
 */
export const asyncRoutes: RouteObject[] = [
  {
    path: "/",
    element: lazyLoad(lazy(() => import("/@/pages/index"))),
    meta: {
      requiresAuth: true,
      title: "应用首页",
      keepAlive: true,
      icon: "HomeOutlined",
      showBreadcrumb: false,
      orderNo: 1
    }
  }
]
