import { RouteObject } from "./interface"
import lazyLoad from "/@/hooks/useLazyLoad"

/**
 * 白名单路由配置
 * 特性：
 * - 无需权限验证
 * - 不受登录状态限制
 */
export const whitelistRoutes: RouteObject[] = [
  {
    path: "/login",
    element: lazyLoad(lazy(() => import("/@/pages/login"))),
    meta: {
      requiresAuth: false, // 关闭权限验证
      title: "登录页面",
      icon: "LoginOutlined" // Ant Design图标
    }
  }
]