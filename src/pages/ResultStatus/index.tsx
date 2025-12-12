/*
 * @Author: bbibinbings
 * @Date: 2025-12-12 14:57:12
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 15:08:12
 * @FilePath: /react-ts/src/pages/ResultStatus/index.tsx
 * @Description:
 */
import React from "react"
import { Result, Button } from "antd"
import { useNavigate, useLocation } from "react-router-dom"

const statusMap: Record<string, { status: "404" | "403"; title: string; subTitle: string }> = {
  "404": {
    status: "404",
    title: "404",
    subTitle: "抱歉，您访问的页面不存在。"
  },
  "403": {
    status: "403",
    title: "403",
    subTitle: "抱歉，您无权访问该页面。"
  },
  "505": {}
}

const ResultStatus: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  // 根据路由路径判断状态
  const type = location.pathname.includes("403") ? "403" : "404"
  const info = statusMap[type]

  return (
    <Result
      status={info.status}
      title={info.title}
      subTitle={info.subTitle}
      extra={
        <Button type="primary" onClick={() => navigate("/")}>
          返回首页
        </Button>
      }
    />
  )
}

export default ResultStatus
