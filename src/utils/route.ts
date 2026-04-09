import type { RouteObject } from "/@/routes/type"

type RouteList = RouteObject[]

/**
 * 递归查找指定路径的路由对象
 * @param path 当前访问地址
 * @param routes 路由列表
 * @returns RouteObject
 */
export const findRouteByPath = (path: string, routes: RouteList = []): RouteObject => {
  let result: RouteObject = {}

  for (const route of routes) {
    if (route.path === path) {
      return route
    }

    if (route.children) {
      const childRoute = findRouteByPath(path, route.children)
      if (Object.keys(childRoute).length) {
        result = childRoute
      }
    }
  }

  return result
}
