/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-04-12 15:38:26
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-04-13 11:16:48
 * @FilePath     : \react-ts\src\routes\index.tsx
 * @Description  :
 */
import React from "react"
import { Navigate, useRoutes } from "react-router-dom"
import { RouteObject } from "./interface"
import lazyLoad from "/@/components/LazyLoad"

export const rootRouter: RouteObject[] = [
  {
    path: "/",
    element: lazyLoad(React.lazy(() => import("/@/pages/page"))),
    meta: {
      title: "首页"
    }
  }
]

const Router = () => {
  const routes = useRoutes(rootRouter as any)
  return routes
}

export default Router
