/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-04-12 15:38:26
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-05-08 14:42:06
 * @FilePath     : \react-ts\src\routes\index.tsx
 * @Description  :
 */
import React from "react"
import { useRoutes } from "react-router-dom"
import { RouteObject } from "./interface"
import lazyLoad from "/@/components/LazyLoad"

export const asyncRoute: RouteObject[] = [
  {
    meta: {
      title: "首页"
    },
    children: [
      {
        path: "/",
        element: lazyLoad(React.lazy(() => import("/@/pages/index"))),
        meta: {
          requiresAuth: true,
          title: "首页",
          key: "page"
        }
      }
    ]
  },
  {
    meta: {
      title: "登录"
    },
    children: [
      {
        path: "/login",
        element: lazyLoad(React.lazy(() => import("/@/pages/login"))),
        meta: {
          requiresAuth: true,
          title: "登录",
          key: "page"
        }
      }
    ]
  }
]

export const rootRouter: RouteObject[] = [
  ...asyncRoute
  // {
  //   path: "/",
  //   element: lazyLoad(React.lazy(() => import("/@/pages/test"))),
  //   meta: {
  //     requiresAuth: false,
  //     title: "登录",
  //     key: "login"
  //   }
  // }
]

const Router = () => {
  const routes = useRoutes(rootRouter as any)
  console.log(routes, "routes")
  return routes
}

export default Router
