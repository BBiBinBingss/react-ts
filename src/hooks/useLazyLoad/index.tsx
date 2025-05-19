/*
 * @Author: bbibinbings
 * @Date: 2025-05-19 15:18:11
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-19 15:29:44
 * @FilePath: /react-ts/src/hooks/useLazyLoad/index.tsx
 * @Description:
 */
import React, { Suspense } from "react"

/**
 * @description 路由懒加载
 * @param {Element} Comp 需要访问的组件
 * @returns element
 * 该注释说明了lazyLoad函数的用途：用于路由组件的懒加载，参数为需要访问的组件，返回值为element。
 */

/**
 * 增强型路由懒加载组件
 * @param {React.LazyExoticComponent<React.ComponentType<any>>} Comp 需要懒加载的组件
 * @returns {React.ReactElement} 包含加载状态和错误边界的组件
 * 该注释说明了lazyLoad的类型定义和功能：传入一个懒加载组件，返回一个包含加载动画和错误边界的React元素。
 */
const Loading = () => (
  <div className="full-screen-loading">
    <Spin size="large" tip="资源加载中..." fullscreen />
  </div>
)
// Loading组件：用于展示加载中的动画和提示文字，通常在懒加载组件未加载完成时显示。

const ErrorBoundary: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasError, setHasError] = React.useState(false)

  if (hasError) {
    return <div className="error-message">组件加载失败，请刷新重试</div>
  }

  return children
}
// ErrorBoundary组件：错误边界组件，用于捕获子组件渲染过程中的错误，防止页面崩溃。当前实现只是一个占位，实际项目可扩展为完整的错误捕获逻辑。

const lazyLoad = (Comp: React.LazyExoticComponent<React.ComponentType<any>>): React.ReactElement => {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading />}>
        <Comp />
      </Suspense>
    </ErrorBoundary>
  )
}
// lazyLoad函数：核心懒加载函数，接收一个懒加载组件，外层包裹错误边界和Suspense，Suspense的fallback属性指定加载时显示的Loading组件。

export default lazyLoad
// 导出lazyLoad函数，供路由等地方按需懒加载组件时使用。
