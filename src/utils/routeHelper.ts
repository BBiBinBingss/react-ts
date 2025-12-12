/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2025-12-12
 * @LastEditors: bbibinbings
 * @FilePath: /react-ts/src/utils/routeHelper.ts
 * @Description  : 路由相关通用工具函数
 */

import { RouteObject } from "/@/routes/interface"

/**
 * 递归查找指定路径的路由对象
 * @param path 当前访问地址
 * @param routes 路由列表
 * @returns RouteObject
 */
export const findRouteByPath = (path: string, routes: RouteObject[] = []): RouteObject => {
  let result: RouteObject = {}
  for (let item of routes) {
    if (item.path === path) return item
    if (item.children) {
      const res = findRouteByPath(path, item.children)
      if (Object.keys(res).length) result = res
    }
  }
  return result
}
