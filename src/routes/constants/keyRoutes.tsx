import { lazy } from "react"
import { Navigate } from "react-router-dom"
import lazyLoad from "/@/hooks/useLazyLoad"
import type { RouteMeta, RouteObject } from "../type"

export const routeMetaMap: Record<string, RouteMeta> = {
  "/index": {
    requiresAuth: true,
    title: "应用首页",
    keepAlive: true,
    icon: "HomeOutlined",
    showBreadcrumb: false,
    orderNo: 1
  },
  "/login": {
    fullScreen: true,
    requiresAuth: false,
    title: "用户登录",
    icon: "LoginOutlined",
    hidden: true,
    showBreadcrumb: false
  }
}

export const keyRoutes: RouteObject[] = [
  {
    path: "/",
    element: <Navigate to="/index" replace />,
    meta: {
      fullScreen: true,
      requiresAuth: false,
      hidden: true,
      title: "入口重定向"
    }
  },
  {
    path: "/index",
    element: lazyLoad(lazy(() => import("/@/pages/index"))),
    meta: routeMetaMap["/index"]
  },
  {
    path: "/login",
    element: lazyLoad(lazy(() => import("/@/pages/login"))),
    meta: routeMetaMap["/login"]
  }
]
