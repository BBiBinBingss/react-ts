/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 14:03:18
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-15 14:49:39
 * @FilePath: /react-ts/src/routes/index.tsx
 * @Description:
 */
import { RouteObject } from "./interface"
import { whitelistRoutes } from "./whitelist"
import { asyncRoutes } from "./asyncRoutes"
import { errorRoutes } from "./errorRoutes"

/**
 * 路由聚合配置文件
 * 功能：
 * 1. 整合白名单路由、异步路由、错误路由
 * 2. 导出路由组件供React Router使用
 */
export const rootRouter: RouteObject[] = [...whitelistRoutes, ...asyncRoutes, ...errorRoutes]

/**
 * 路由组件入口
 * @description 使用useRoutes hook创建路由实例
 */
const Router = () => {
  const routes = useRoutes(rootRouter as unknown as import("react-router-dom").RouteObject[])
  return routes
}

export default Router
