/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-03-21 15:48:44
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-04-13 11:20:13
 * @FilePath     : \react-ts\src\App.tsx
 * @Description  :
 */

import { useState, useEffect } from "react"
import { HashRouter } from "react-router-dom"
// import { ConfigProvider } from "antd"
import AuthRouter from "/@/routes/authRouter"
import { connect } from "react-redux"
import Router from "/@/routes"

const geton = () => {
  console.log("测试")
}

const App = () => {
  return (
    <HashRouter>
      <AuthRouter>
        <Router />
      </AuthRouter>
    </HashRouter>
  )
}

export default App
