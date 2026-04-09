import { message } from "antd"

type MessageType = "success" | "error" | "info" | "warning" | "loading"

/**
 * 显示消息提示
 * @param type 消息类型
 * @param content 消息内容
 * @param duration 显示时长（秒），默认 2 秒
 */
export const showMessage = (type: MessageType, content: string, duration = 2) => {
  message[type](content, duration)
}

export const messageService = {
  success: (content: string, duration?: number) => showMessage("success", content, duration),
  error: (content: string, duration?: number) => showMessage("error", content, duration),
  info: (content: string, duration?: number) => showMessage("info", content, duration),
  warning: (content: string, duration?: number) => showMessage("warning", content, duration),
  loading: (content: string, duration?: number) => showMessage("loading", content, duration)
}

export default messageService
