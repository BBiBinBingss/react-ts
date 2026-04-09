import { lazy } from "react"
import type { RouteObject } from "./type"
import lazyLoad from "/@/hooks/useLazyLoad"

/**
 * 白名单路由配置
 *
 * 特点：
 * - 无需身份验证，任何用户都可访问
 * - 不受登录状态限制
 * - 保持扁平化结构，无 children 嵌套
 * - 适用于登录、注册、忘记密码等公开页面
 *
 * @remarks 修改此配置时需要谨慎，确保不会暴露敏感信息
 */
export const whitelistRoutes: RouteObject[] = [
  {
    path: "/login",
    element: lazyLoad(lazy(() => import("/@/pages/login"))),
    meta: {
      requiresAuth: false,
      title: "用户登录",
      icon: "LoginOutlined",
      hidden: true,
      showBreadcrumb: false
    }
  }
]
