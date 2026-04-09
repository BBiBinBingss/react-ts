import type { FC } from "react"
import { Button, Card, Form, Input, Typography } from "antd"
import { useNavigate } from "react-router-dom"
import type { LoginFormValues, LoginPageProps } from "./type"
import "./index.less"

const LoginPage: FC<LoginPageProps> = () => {
  const navigate = useNavigate()

  const handleFinish = (_values: LoginFormValues) => {
    localStorage.setItem("token", "mock-token")
    navigate("/index")
  }

  return (
    <div className="login-container">
      <Card className="login-card" bordered={false}>
        <Typography.Title level={3} className="login-title">
          用户登录
        </Typography.Title>
        <Form layout="vertical" onFinish={handleFinish} autoComplete="off">
          <Form.Item name="username" label="账号" rules={[{ required: true, message: "请输入账号" }]}>
            <Input placeholder="请输入账号" allowClear />
          </Form.Item>
          <Form.Item name="password" label="密码" rules={[{ required: true, message: "请输入密码" }]}>
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>
            登录
          </Button>
        </Form>
      </Card>
    </div>
  )
}

export default LoginPage
