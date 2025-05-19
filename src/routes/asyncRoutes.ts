/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 14:44:40
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-19 15:18:55
 * @FilePath: /react-ts/src/routes/asyncRoutes.ts
 * @Description: 
 */
import { RouteObject } from "./interface"
import lazyLoad from "/@/hooks/useLazyLoad"

/**
 * 异步路由配置
 * 特性：
 * - 需要登录权限验证
 * - 支持页面缓存(keepAlive)
 */
export const asyncRoutes: RouteObject[] = [
  {
    path: "/",
    element: lazyLoad(lazy(() => import("/@/pages/index"))),
    meta: {
      requiresAuth: true, // 开启权限验证
      title: "应用首页",
      keepAlive: true, // 启用页面缓存
      icon: "HomeOutlined" // Ant Design图标
    }
  }
]
