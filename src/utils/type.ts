/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 13:41:08
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-05-19 16:10:00
 * @FilePath: /react-ts/src/utils/type.ts
 * @Description: 通用类型定义文件，集中管理全局接口和类型
 */

/**
 * @description 请求配置项
 * @property {boolean} isTransformResponse 是否处理响应结果
 */
export interface RequestOptions {
  isTransformResponse?: boolean
}

/**
 * @description 通用后端响应数据结构
 * @template T 响应数据类型
 * @property {number | string} code 响应状态码
 * @property {T} result 响应数据
 * @property {string} message 响应信息
 * @property {string | number} status 响应状态
 */
export interface IResponse<T = any> {
  code: number | string
  result: T
  message: string
  status: string | number
}

/**
 * @description 用户登录参数
 * @property {string} username 账户名称
 * @property {string} password 账户密码
 */
export interface ILogin {
  username: string
  password: string
}

// 可根据实际业务继续扩展其他通用类型
