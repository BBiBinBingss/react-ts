/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-06-07 10:44:33
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-06-07 11:23:20
 * @FilePath     : \react-ts\src\hooks\useLazyLoad.tsx
 * @Description  :
 */
import React, { Suspense } from "react"
import { Spin } from "antd"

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

const lazyLoad = (Comp: React.LazyExoticComponent<any>): React.ReactNode => {
  return (
    <Suspense fallback={<Spin size="large" />}>
      <Comp />
    </Suspense>
  )
}

export default lazyLoad
