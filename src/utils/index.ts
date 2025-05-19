/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-04-13 10:44:50
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-19 15:51:56
 * @FilePath: /react-ts/src/utils/index.ts
 * @Description  : 工具函数统一出口
 */
import { RouteObject } from "/@/routes/interface"

/**
 * @description 递归查询对应的路由
 * @param {String} path 当前访问地址
 * @param {Array} routes 路由列表
 * @returns RouteObject
 */
export const searchRoute = (path: string, routes: RouteObject[] = []): RouteObject => {
  let result: RouteObject = {}
  for (let item of routes) {
    if (item.path === path) return item
    if (item.children) {
      const res = searchRoute(path, item.children)
      if (Object.keys(res).length) result = res
    }
  }
  return result
}
