import React, { Suspense } from "react"

/**
 * @description 路由懒加载
 * @param {Element} Comp 需要访问的组件
 * @returns element
 */

// const style = {
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   height: "100vh"
// }

/**
 * 增强型路由懒加载组件
 * @param {React.LazyExoticComponent<React.ComponentType<any>>} Comp 需要懒加载的组件
 * @returns {React.ReactElement} 包含加载状态和错误边界的组件
 */
const Loading = () => (
  <div className="full-screen-loading">
    <Spin size="large" tip="资源加载中..." />
  </div>
)

const ErrorBoundary: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hasError, setHasError] = React.useState(false)

  if (hasError) {
    return <div className="error-message">组件加载失败，请刷新重试</div>
  }

  return children
}

const lazyLoad = (Comp: React.LazyExoticComponent<React.ComponentType<any>>): React.ReactElement => {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading />}>
        <Comp />
      </Suspense>
    </ErrorBoundary>
  )
}

export default lazyLoad
