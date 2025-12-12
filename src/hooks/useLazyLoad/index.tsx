/*
 * @Author: bbibinbings
 * @Date: 2025-05-19 15:18:11
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 10:40:53
 * @FilePath: /react-ts/src/hooks/useLazyLoad/index.tsx
 * @Description:
 */
import React, { Suspense } from "react"
import { Spin } from "antd"
import "./index.less"

/**
 * 加载中组件
 * 用于展示 Suspense 加载时的动画和提示文字
 */
const Loading = () => (
  <Spin fullscreen spinning size="large" tip="资源加载中..." />
)

/**
 * 错误边界组件
 * 用于捕获子组件渲染过程中的错误，防止页面崩溃
 */
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // 可扩展：上报错误到日志系统
    console.error("ErrorBoundary caught:", error, info)
  }

  render() {
    if (this.state.hasError) {
      return <div className="error-message">组件加载失败，请刷新重试</div>
    }
    return this.props.children
  }
}

/**
 * 路由懒加载HOC
 * @param Comp 需要懒加载的组件
 * @returns 包含加载状态和错误边界的组件
 */
   
const lazyLoad = (
  Comp: React.LazyExoticComponent<React.ComponentType<any>>
): React.ReactElement => (
  <ErrorBoundary>
    <Suspense fallback={<Loading />}>
      <Comp />
    </Suspense>
  </ErrorBoundary>
)

export default lazyLoad
