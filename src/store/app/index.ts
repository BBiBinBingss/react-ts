/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-05-09 14:13:06
 * @LastEditors  : tangbo 852425209@qq.com
 * @LastEditTime : 2023-05-09 14:14:54
 * @FilePath     : \react-ts\src\store\app\index.ts
 * @Description  :
 */
import { createSlice, PayloadAction } from "@reduxjs/toolkit"

const appSlice = createSlice({
  name: "app",
  initialState: {},
  // 相当于原来reducer中的case
  reducers: {}
})

// 官方推荐使用 ES6 解构和导出语法
// 提取action creator 对象与reducer函数
const { reducer, actions } = appSlice

// 导出 reducer 函数
export default reducer
