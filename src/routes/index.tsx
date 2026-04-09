import { useMemo } from "react"
import { useRoutes } from "react-router-dom"
import type { RouteObject as ReactRouterRouteObject } from "react-router-dom"
import type { RouteObject } from "./type"
import { autoRoutes } from "./constants/autoRoutes"
import { keyRoutes } from "./constants/keyRoutes"
import { errorRoutes } from "./errorRoutes"

/**
 * 路由聚合配置
 *
 * 路由顺序说明：
 * 1. 自动生成路由（基于 src/pages 文件系统）
 * 2. 手工错误路由（403、404、500）
 *
 * 设计原则：
 * - 路由结构保持扁平化
 * - 业务页面下的 components 目录会被插件排除
 * - 页面路由自动读取，减少手工维护成本
 *
 * @remarks React Router 按顺序匹配路由，所以 "*" 通配符必须在最后
 */
export const rootRouter: RouteObject[] = [...keyRoutes, ...autoRoutes, ...errorRoutes]

/**
 * 路由组件主入口
 *
 * 功能：
 * 1. 使用 useRoutes Hook 将路由配置转换为 React 组件
 * 2. 使用 useMemo 缓存路由配置，避免不必要的重新创建
 * 3. 支持扁平化设计，无 children 嵌套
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
  const routeConfig = useMemo(() => rootRouter as unknown as ReactRouterRouteObject[], [])

  // 在顶层调用 useRoutes Hook
  const routes = useRoutes(routeConfig)

  return routes
}

export default Router
