/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 14:03:18
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 10:38:16
 * @FilePath: /react-ts/src/routes/index.tsx
 * @Description: 路由主入口，聚合所有路由配置并创建路由实例
 */

import { useMemo } from "react"
import { useRoutes } from "react-router-dom"
import type { RouteObject as ReactRouterRouteObject } from "react-router-dom"
import type { RouteObject } from "./interface"
import { whitelistRoutes } from "./whitelist"
import { asyncRoutes } from "./asyncRoutes"
import { errorRoutes } from "./errorRoutes"

/**
 * 路由聚合配置
 * 
 * 路由顺序说明：
 * 1. 白名单路由（login、register 等公开页面）
 * 2. 异步路由（需要权限验证的受保护路由）
 * 3. 错误路由（404、403 等异常处理）
 * 
 * @remarks React Router 按顺序匹配路由，所以 "*" 通配符必须在最后
 */
export const rootRouter: RouteObject[] = [
  ...whitelistRoutes,
  ...asyncRoutes,
  ...errorRoutes
]

/**
 * 路由组件主入口
 * 
 * 功能：
 * 1. 使用 useRoutes Hook 将路由配置转换为 React 组件
 * 2. 使用 useMemo 缓存路由配置，避免不必要的重新创建
 * 3. 导出路由供应用使用
 * 
 * @returns 路由组件实例
 * 
 * @example
 * // 在 App.tsx 中使用：
 * import Router from "/@/routes"
 * function App() {
 *   return <Router />
 * }
 */
const Router = () => {
  // 使用 useMemo 缓存路由配置，避免不必要的重新创建
  const routeConfig = useMemo(
    () => rootRouter as unknown as ReactRouterRouteObject[],
    []
  )
  
  // 在顶层调用 useRoutes Hook
  const routes = useRoutes(routeConfig)
  
  return routes
}

export default Router


