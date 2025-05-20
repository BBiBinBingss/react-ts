/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-04-13 10:43:52
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-20 14:48:47
 * @FilePath: /react-ts/src/routes/authRouter.tsx
 * @Description  :
 */
import { AxiosCanceler } from "/@/api/helper/axiosCancel"
import { searchRoute } from "/@/utils"
import { rootRouter } from "./index"

const axiosCanceler = new AxiosCanceler()

/**
 * @description 路由守卫组件
 * */

/**
 * 路由守卫组件
 * 核心功能：
 * 1. 路由跳转时取消未完成请求
 * 2. 权限验证流程控制
 * 3. 登录状态检查（待实现）
 */
const AuthRouter = (props: { children: JSX.Element }) => {
  const { pathname } = useLocation()
  const route = searchRoute(pathname, rootRouter)

  // 路由跳转时清除所有pending状态的请求
  axiosCanceler.removeAllPending()

  // 设置浏览器标签标题
  useEffect(() => {
    if (route.meta?.title) {
      document.title = `${route.meta.title}`
    } else {
      document.title = import.meta.env.VITE_APP_TITLE
    }
  }, [route])

  // 免鉴权路由直接放行
  if (!route.meta?.requiresAuth) return props.children

  // TODO: 待实现功能
  // - Token校验逻辑
  // - 动态路由权限验证
  // - 403页面跳转

  return props.children
}

export default AuthRouter
