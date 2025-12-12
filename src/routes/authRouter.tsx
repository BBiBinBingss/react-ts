/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 14:03:18
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 12:00:00
 * @FilePath: /react-ts/src/routes/authRouter.tsx
 * @Description: 路由守卫组件，处理身份验证、权限检查、页面标题等
 */

import { useEffect, useMemo } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { message } from "antd"
import { AxiosCanceler } from "/@/api/helper/axiosCancel"
import { searchRoute } from "/@/utils"
import { useAppSelector } from "/@/store"
import { rootRouter } from "./index"
import type { RouteObject, RouteMeta } from "./interface"

// 初始化 Axios 取消器（用于取消未完成的请求）
const axiosCanceler = new AxiosCanceler()

/**
 * 权限检查开关
 * 设置为 false 时，将屏蔽所有权限检查，允许用户访问所有路由
 * 
 * @remarks
 * - true: 启用权限检查（生产环境推荐）
 * - false: 禁用权限检查（开发/测试环境可用）
 */
const ENABLE_PERMISSION_CHECK = false

/**
 * 检查用户是否拥有访问权限
 *
 * 权限检查规则：
 * 1. 如果禁用了权限检查，直接放行
 * 2. 如果路由不需要认证，直接放行
 * 3. 如果用户未登录（无 token），重定向到登录页
 * 4. 如果设置了角色限制，检查用户角色
 * 5. 如果设置了权限限制，检查用户权限
 *
 * @param route 路由对象
 * @param isAuthenticated 用户是否已认证
 * @param userRoles 用户角色列表
 * @param userPermissions 用户权限列表
 * @returns true 表示有权限，false 表示无权限
 */
function hasPermission(
  route: RouteObject,
  isAuthenticated: boolean,
  userRoles: string[],
  userPermissions: string[]
): boolean {
  // 如果禁用了权限检查，所有请求都放行
  if (!ENABLE_PERMISSION_CHECK) {
    return true
  }

  const meta = route.meta as RouteMeta | undefined

  // 如果路由不需要认证，直接放行
  if (!meta?.requiresAuth) {
    return true
  }

  // 如果需要认证但用户未登录，拒绝访问
  if (!isAuthenticated) {
    return false
  }

  // 检查角色权限
  if (meta.roles && meta.roles.length > 0) {
    const hasRole = userRoles.some((role) => meta.roles?.includes(role))
    if (!hasRole) {
      return false
    }
  }

  // 检查细粒度权限
  if (meta.permissions && meta.permissions.length > 0) {
    const hasPermission = meta.permissions.every((permission) =>
      userPermissions.includes(permission)
    )
    if (!hasPermission) {
      return false
    }
  }

  return true
}

/**
 * 获取或更新页面标题
 *
 * 优先级：
 * 1. 路由的 meta.title
 * 2. 环境变量中的应用名称
 * 3. 默认标题
 *
 * @param title 路由标题
 * @param appName 应用名称
 */
function setPageTitle(title?: string, appName?: string): void {
  if (title) {
    document.title = title
  } else if (appName) {
    document.title = appName
  } else {
    document.title = "React App"
  }
}

/**
 * 路由守卫组件
 *
 * 核心职责：
 * 1. 身份验证检查 - 验证用户是否已登录
 * 2. 权限控制 - 检查用户是否有权访问该路由（可通过 ENABLE_PERMISSION_CHECK 开关禁用）
 * 3. 请求管理 - 路由切换时取消未完成的请求
 * 4. 页面标题 - 动态设置浏览器标签标题
 * 5. 错误处理 - 权限不足时重定向到错误页面
 *
 * @param props.children 要被保护的子组件
 * @returns 经过权限验证的组件或重定向
 *
 * @example
 * // 在 App.tsx 中使用：
 * import AuthRouter from "/@/routes/authRouter"
 * import Router from "/@/routes"
 *
 * function App() {
 *   return (
 *     <AuthRouter>
 *       <Router />
 *     </AuthRouter>
 *   )
 * }
 */
const AuthRouter = (props: { children: JSX.Element }) => {
  const { pathname } = useLocation()
  const navigate = useNavigate()

  // 从 Redux store 中获取用户身份信息
  const { isAuthenticated, token, roles, permissions } = useAppSelector(
    (state) => ({
      isAuthenticated: !!state.auth?.token, // 判断是否已认证
      token: state.auth?.token,
      roles: state.auth?.roles || [],
      permissions: state.auth?.permissions || [],
    })
  )

  // 使用 useMemo 缓存当前路由，避免重复搜索
  const currentRoute = useMemo(() => {
    return searchRoute(pathname, rootRouter)
  }, [pathname])

  /**
   * 副作用：处理路由跳转前的逻辑
   * 依赖项变化时重新执行
   */
  useEffect(() => {
    // 1. 路由切换时清除所有待处理的请求
    // 这可以防止切换路由后收到旧请求的响应导致状态混乱
    axiosCanceler.removeAllPending()

    // 2. 更新页面标题
    setPageTitle(currentRoute?.meta?.title, import.meta.env.VITE_APP_TITLE)
  }, [pathname, currentRoute])

  /**
   * 权限检查逻辑
   */
  if (!hasPermission(currentRoute, isAuthenticated, roles, permissions)) {
    // 如果是需要认证但未登录，重定向到登录页
    if (!isAuthenticated && currentRoute.meta?.requiresAuth) {
      message.warning("请先登录")
      navigate("/login", { replace: true })
      return null
    }

    // 如果是权限不足，重定向到 403 页面
    if (isAuthenticated && currentRoute.meta?.requiresAuth) {
      message.error("您没有权限访问此页面")
      navigate("/403", { replace: true })
      return null
    }
  }

  // 权限验证通过，返回子组件
  return props.children
}

export default AuthRouter
