/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 14:44:40
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 09:54:18
 * @FilePath: /react-ts/src/routes/asyncRoutes.ts
 * @Description: 异步路由配置，需要权限验证的受保护路由
 */

import { lazy } from "react"
import type { RouteObject } from "./interface"
import lazyLoad from "/@/hooks/useLazyLoad"

/**
 * 异步路由配置
 * 
 * 特点：
 * - 需要用户身份验证
 * - 支持基于角色和权限的访问控制
 * - 支持页面缓存（KeepAlive）以提升性能
 * - 支持懒加载，减少初始包体积
 * 
 * @remarks 
 * 1. 所有异步路由都需要设置 requiresAuth: true
 * 2. 根据业务需求添加 roles 和 permissions 字段
 * 3. keepAlive 应仅用于数据量大的页面，避免过度缓存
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
      orderNo: 1 // 菜单排序权重最高
    }
  },
]
