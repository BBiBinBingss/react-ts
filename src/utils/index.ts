/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-04-13 10:44:50
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-04-13 10:56:15
 * @FilePath     : \react-ts\src\utils\index.ts
 * @Description  :
 */
import { RouteObject } from "/@/ruotes/interface"

/**
 * @description 递归查询对应的路由
 * @param {String} path 当前访问地址
 * @param {Array} routes 路由列表
 * @returns array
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
