import React, { Suspense } from "react"
import { Button, Result, Spin } from "antd"
import "./index.less"

function Loading() {
  return <Spin fullscreen spinning size="large" tip="资源加载中..." />
}

interface ErrorBoundaryState {
  hasError: boolean
}

class ErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  constructor(props: React.PropsWithChildren) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught:", error, info)
    }
  }

  reset() {
    this.setState({ hasError: false })
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="lazy-load-error">
          <Result
            status="error"
            title="组件加载失败"
            subTitle="请检查网络或稍后重试。"
            extra={
              <Button type="primary" onClick={() => this.reset()}>
                重新加载
              </Button>
            }
          />
        </div>
      )
    }

    return this.props.children
  }
}

function lazyLoad(component: React.LazyExoticComponent<React.ComponentType>): React.ReactElement {
  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading />}>{React.createElement(component)}</Suspense>
    </ErrorBoundary>
  )
}

export default lazyLoad
