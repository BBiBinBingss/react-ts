/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-04-13 10:43:52
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-06-08 10:32:47
 * @FilePath     : \react-ts\src\routes\authRouter.tsx
 * @Description  :
 */
import { AxiosCanceler } from "/@/api/helper/axiosCancel"
import { searchRoute } from "/@/utils"
import { rootRouter } from "./index"

const axiosCanceler = new AxiosCanceler()

/**
 * @description 路由守卫组件
 * */

const AuthRouter = (props: { children: JSX.Element }) => {
  const { pathname } = useLocation()
  const route = searchRoute(pathname, rootRouter)
  console.log(route, "路由")
  // * 在跳转路由之前，清除所有的请求
  axiosCanceler.removeAllPending()
  // * 判断当前路由是否需要访问权限(不需要权限直接放行)
  if (!route.meta?.requiresAuth) return props.children

  //   // * 判断是否有Token
  //   const token = store.getState().app.token
  //   if (!token) return <Navigate to="/login" replace />
  //   //   * Dynamic Router(动态路由，根据后端返回的菜单数据生成的一维数组)
  //   const dynamicRouter = store.getState().app.authRouter
  //   // * Static Router(静态路由，必须配置首页地址，否则不能进首页获取菜单、按钮权限等数据)，获取数据的时候会loading，所有配置首页地址也没问题
  //   const staticRouter = [HOME_URL, "/403"]
  //   const routerList = dynamicRouter.concat(staticRouter)
  //   // * 如果访问的地址没有在路由表中重定向到403页面
  //   if (routerList.indexOf(pathname) === -1) return <Navigate to="/403" />

  return props.children
}

export default AuthRouter
