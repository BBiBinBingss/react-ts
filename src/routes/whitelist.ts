/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 14:44:40
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 09:53:57
 * @FilePath: /react-ts/src/routes/whitelist.ts
 * @Description: 白名单路由配置，无需权限验证的公开路由
 */

import { lazy } from "react"
import type { RouteObject } from "./interface"
import lazyLoad from "/@/hooks/useLazyLoad"

/**
 * 白名单路由配置
 * 
 * 特点：
 * - 无需身份验证，任何用户都可访问
 * - 不受登录状态限制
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
      hidden: true, // 登录页不在菜单中显示
      showBreadcrumb: false // 登录页不显示面包屑
    }
  },
]