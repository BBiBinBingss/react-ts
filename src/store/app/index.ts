/*
 * @Author       : tangbo 852425209@qq.com
 * @Date         : 2023-05-09 14:13:06
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 09:45:12
 * @FilePath: /react-ts/src/store/app/index.ts
 * @Description  :
 */

import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface AppState {
  locale: "zh_CN" | "en_US"
}

const initialState: AppState = {
  locale: "zh_CN"
}

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setLocale(state, action: PayloadAction<"zh_CN" | "en_US">) {
      state.locale = action.payload
    }
  }
})

export const { setLocale } = appSlice.actions

export default appSlice.reducer
