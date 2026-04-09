import type { FC } from "react"
import { Button, Space, Typography } from "antd"
import { useNavigate } from "react-router-dom"
import { setLocale, t, useAppLocale } from "/@/store"
import type { IndexPageProps } from "./type"
import "./index.less"

const IndexPage: FC<IndexPageProps> = () => {
  const navigate = useNavigate()
  const locale = useAppLocale()
  const isZhCN = locale === "zh_CN"

  return (
    <div className="index-page">
      <Typography.Title level={3}>{t(locale, "index.title")}</Typography.Title>
      <Space>
        <Button onClick={() => setLocale(isZhCN ? "en_US" : "zh_CN")}>{t(locale, "common.toggleLanguage")}</Button>
        <Button type="primary" onClick={() => navigate("/login")}>
          {t(locale, "index.goLogin")}
        </Button>
      </Space>
    </div>
  )
}

export default IndexPage
