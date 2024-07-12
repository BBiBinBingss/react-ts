/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-04-12 15:38:26
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-06-07 14:56:12
 * @FilePath     : \react-ts\src\routes\index.tsx
 * @Description  :
 */
import { RouteObject } from "./interface"
import lazyLoad from "/@/hooks/useLazyLoad"

export const asyncRoute: RouteObject[] = [
  {
    meta: {
      title: "首页"
    },
    children: [
      {
        path: "/",
        element: lazyLoad(lazy(() => import("/@/pages/index"))),
        meta: {
          requiresAuth: true,
          title: "首页"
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
        element: lazyLoad(lazy(() => import("/@/pages/login"))),
        meta: {
          requiresAuth: true,
          title: "登录"
        }
      }
    ]
  }
]

export const rootRouter: RouteObject[] = [...asyncRoute]

const Router = () => {
  const routes = useRoutes(rootRouter as any)
  return routes
}

export default Router
