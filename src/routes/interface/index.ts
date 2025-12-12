/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 13:41:08
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 15:07:45
 * @FilePath: /react-ts/src/routes/interface/index.ts
 * @Description: 路由类型定义，规范化路由元数据和配置
 */

import type { ReactNode } from "react"
import type { RouteObject as ReactRouteObject } from "react-router-dom"

/**
 * 路由元数据接口
 * 用于扩展 React Router 的路由配置，添加自定义功能
 */
export interface RouteMeta {
  /** 是否全屏显示（不使用 layout） */
  fullScreen?: boolean
  /** 错误状态码（如 403、404、500） */
  status?: string
  /** 是否需要身份验证（权限检查） */
  requiresAuth?: boolean

  /** 路由页面标题，用于设置浏览器标签 */
  title?: string

  /** 是否启用页面缓存（KeepAlive） */
  keepAlive?: boolean

  /** Ant Design 图标名称 */
  icon?: string

  /** 菜单隐藏标记，true 时不在菜单中显示该路由 */
  hidden?: boolean

  /** 路由排序权重（用于菜单排序） */
  orderNo?: number

  /** 面包屑导航标记 */
  showBreadcrumb?: boolean

  /** 允许访问的角色列表 */
  roles?: string[]

  /** 允许访问的权限列表 */
  permissions?: string[]

  /** 是否为外链 */
  isLink?: boolean

  /** 是否在新窗口打开 */
  isNewWindow?: boolean
}

/**
 * 扩展的路由对象接口
 * 在 React Router 原生 RouteObject 基础上添加自定义字段
 */
export interface RouteObject extends Omit<ReactRouteObject, "children"> {
  /** 路由路径 */
  path?: string

  /** 路由组件（支持懒加载） */
  element?: ReactNode

  /** 自定义路由元数据 */
  meta?: RouteMeta

  /** 子路由配置（递归定义） */
  children?: RouteObject[]

  /** 路由重定向目标 */
  redirect?: string

  /** 错误边界组件 */
  errorElement?: ReactNode
}

/**
 * 路由权限上下文接口
 * 用于存储和传递用户权限信息
 */
export interface RouteAuthContext {
  /** 当前用户是否已认证 */
  isAuthenticated: boolean

  /** 当前用户角色 */
  roles: string[]

  /** 当前用户权限 */
  permissions: string[]

  /** Token 值 */
  token?: string

  /** 用户信息 */
  userInfo?: Record<string, any>
}

/**
 * 路由搜索结果接口
 * 用于 searchRoute 等工具函数的返回值
 */
export interface RouteSearchResult {
  /** 找到的路由对象 */
  route: RouteObject

  /** 路由深度（层级） */
  depth: number

  /** 面包屑路径 */
  breadcrumbs: RouteObject[]
}
