/*
 * @Author: bbibinbings
 * @Date: 2025-12-12 14:57:12
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 15:57:38
 * @FilePath: /react-ts/src/pages/ResultStatus/index.tsx
 * @Description:
 */
import React from "react"
import { Result, Button } from "antd"
import { useNavigate, useLocation } from "react-router-dom"
import "./index.less"

const statusMap: Record<string, { status: "404" | "403" | "500"; title: string; subTitle: string }> = {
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
  "500": {
    status: "500",
    title: "500",
    subTitle: "抱歉，服务器发生错误，请稍后重试。"
  }
}

const ResultStatus: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  // 根据路由路径判断状态
  let type: "403" | "404" | "500" = "404"
  if (location.pathname.includes("403")) type = "403"
  else if (location.pathname.includes("500")) type = "500"
  const info = statusMap[type]

  return (
    <div className="main">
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
    </div>
  )
}

export default ResultStatus
