import { createElement, lazy } from "react"
import { Navigate } from "react-router-dom"
import type { RouteObject } from "./type"
import lazyLoad from "/@/hooks/useLazyLoad"

/**
 * 错误处理路由配置
 *
 * 功能：
 * - 处理 404（未找到）
 * - 处理 403（禁止访问）
 * - 处理 500（服务器错误）
 *
 * @remarks
 * - 错误路由必须放在配置最后，React Router 按顺序匹配
 * - 保持扁平化结构，无 children 嵌套
 * - 通配符 "*" 必须是最后一个，用于捕获所有未匹配的路由
 */
export const errorRoutes: RouteObject[] = [
  {
    path: "/403",
    element: lazyLoad(lazy(() => import("/@/pages/ResultStatus"))),
    meta: {
      fullScreen: true,
      requiresAuth: false,
      title: "403 禁止访问",
      status: "403"
    }
  },
  {
    path: "/500",
    element: lazyLoad(lazy(() => import("/@/pages/ResultStatus"))),
    meta: {
      fullScreen: true,
      requiresAuth: false,
      title: "500 服务器错误",
      status: "500"
    }
  },
  {
    path: "/404",
    element: lazyLoad(lazy(() => import("/@/pages/ResultStatus"))),
    meta: {
      fullScreen: true,
      requiresAuth: false,
      title: "404 未找到",
      status: "404"
    }
  },
  {
    path: "*",
    element: createElement(Navigate, { to: "/404", replace: true }),
    meta: {
      fullScreen: true,
      requiresAuth: false,
      hidden: true,
      title: "页面未找到"
    }
  }
]
