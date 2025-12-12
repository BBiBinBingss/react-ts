/*
 * @Author: bbibinbings
 * @Date: 2025-12-12 14:18:11
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 14:20:38
 * @FilePath: /react-ts/src/utils/messageUtil.ts
 * @Description: 全局消息提示工具，基于 antd message 封装
 */

import { message } from "antd"

// 定义消息类型
type MessageType = "success" | "error" | "info" | "warning" | "loading"

/**
 * 显示消息提示
 * @param type 消息类型
 * @param content 消息内容
 * @param duration 显示时长（秒），默认2秒
 */
const showMessage = (type: MessageType, content: string, duration = 2) => {
  message[type](content, duration)
}

// 导出统一的消息提示方法
const messageUtil = {
  success: (content: string, duration?: number) => showMessage("success", content, duration),
  error: (content: string, duration?: number) => showMessage("error", content, duration),
  info: (content: string, duration?: number) => showMessage("info", content, duration),
  warning: (content: string, duration?: number) => showMessage("warning", content, duration),
  loading: (content: string, duration?: number) => showMessage("loading", content, duration)
}

export default messageUtil
