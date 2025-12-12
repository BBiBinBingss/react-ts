/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 14:44:45
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 16:14:45
 * @FilePath: /react-ts/src/routes/errorRoutes.ts
 * @Description: 错误处理路由配置，包含 404、403、500 等异常页面
 */

import { lazy } from "react"
import { Navigate } from "react-router-dom"
import type { RouteObject } from "./interface"
import lazyLoad from "/@/hooks/useLazyLoad"

/**
 * 错误处理路由配置
 *
 * 功能：
 * - 处理 404 (未找到)
 * - 处理 403 (禁止访问)
 * - 处理 500 (服务器错误)
 * - 全局重定向
 *
 * @remarks
 * 错误路由必须放在路由配置最后，因为 React Router 会按顺序匹配路由
 * 通配符 "*" 必须是最后一个，用于捕获所有未匹配的路由
 */
export const errorRoutes: RouteObject[] = [
  {
    path: "/403",
    element: lazyLoad(lazy(() => import("/@/pages/ResultStatus"))),
    meta: {
      requiresAuth: false,
      title: "403 禁止访问",
      status: "403"
    }
  },
  {
    path: "/500",
    element: lazyLoad(lazy(() => import("/@/pages/ResultStatus"))),
    meta: {
      requiresAuth: false,
      title: "500 服务器错误",
      status: "500"
    }
  },
  {
    path: "/404",
    element: lazyLoad(lazy(() => import("/@/pages/ResultStatus"))),
    meta: {
      requiresAuth: false,
      title: "404 未找到",
      status: "404"
    }
  }
]
