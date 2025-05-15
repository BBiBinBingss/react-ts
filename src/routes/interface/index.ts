export interface MetaProps {
  keepAlive?: boolean
  requiresAuth?: boolean
  title: string
  icon?: string
}

// 使用交叉类型扩展原生类型
export type RouteObject = import("react-router").RouteObject & {
  meta?: MetaProps
  isLink?: string
  children?: RouteObject[]
}

// 移除原来的接口定义
