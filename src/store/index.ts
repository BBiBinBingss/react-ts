/*
 * @Author: bbibinbings
 * @Date: 2025-05-15 13:41:08
 * @LastEditors: bbibinbings
 * @LastEditTime: 2025-12-12 10:00:00
 * @FilePath: /react-ts/src/store/index.ts
 * @Description: Redux Store 配置文件，集中管理全局状态
 */

import { Action, configureStore, combineReducers, ThunkAction } from "@reduxjs/toolkit"
import logger from "redux-logger"
import { TypedUseSelectorHook, useDispatch, useSelector } from "react-redux"
import { persistStore, persistReducer } from "redux-persist"
import storage from "redux-persist/lib/storage/session"
import appSlice from "./app"

/**
 * Redux-Persist 持久化配置
 * 用于将 Redux 状态自动保存到浏览器存储中，刷新页面后恢复状态
 */
const persistConfig = {
  // localStorage 中的 key 前缀
  key: "root",
  
  // 存储媒介：使用会话存储（sessionStorage），刷新页面后清除）
  // 如果需要持久化，可改为: import storage from "redux-persist/lib/storage"（localStorage）
  storage,
  
  // whitelist: ['language'], // 白名单：仅缓存指定数据，默认缓存所有
  // blacklist: ['navigation'], // 黑名单：排除指定数据，其他会被缓存
}

/**
 * 合并所有 Redux Slice
 * Slice 是 Redux Toolkit 提供的便捷方式，整合了 action 和 reducer
 */
const rootReducer = combineReducers({
  app: appSlice, // 应用全局状态
  // 添加更多 Slice: user: userSlice, auth: authSlice
})

// 将持久化逻辑包装到 rootReducer 中
const persistedReducer = persistReducer(persistConfig, rootReducer)

/**
 * 配置并创建 Redux Store
 * configureStore 是 Redux Toolkit 推荐的方式，内置了 Redux DevTools 支持
 */
const store = configureStore({
  // 注入持久化后的 reducer
  reducer: persistedReducer,
  
  // 中间件配置
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      // 禁用序列化检查，因为 redux-persist 的某些数据结构不能被序列化
      serializableCheck: false
    })
    // 添加日志中间件，在开发环境记录每个 action 的前后状态变化
    .concat(logger),
  
  // 启用 Redux DevTools，方便在浏览器调试 Redux 状态
  devTools: process.env.NODE_ENV !== "production"
})

/**
 * 异步 Thunk Action 的类型定义
 * 用于定义异步 action 的返回类型
 * 
 * @example
 * export const fetchUser = createAsyncThunk<User, string>(
 *   'user/fetchUser',
 *   async (userId) => { ... }
 * ): AppThunk<User>
 */
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>

/**
 * RootState 类型
 * 全局状态对象的类型，包含所有 Slice 的状态
 * 用于 useSelector 的泛型参数，确保类型安全
 */
export type RootState = ReturnType<typeof store.getState>

/**
 * AppDispatch 类型
 * 全局 dispatch 函数的类型，支持异步 thunk
 * 用于 useDispatch 的泛型参数，确保 action 的类型安全
 */
export type AppDispatch = typeof store.dispatch

/**
 * 自定义 useAppDispatch Hook
 * 二次封装 useDispatch，自动注入 AppDispatch 类型
 * 无需在每个组件中手动指定类型
 * 
 * @example
 * const dispatch = useAppDispatch()
 * dispatch(someAction())
 */
export const useAppDispatch = () => useDispatch<AppDispatch>()

/**
 * 自定义 useAppSelector Hook
 * 二次封装 useSelector，自动注入 RootState 类型
 * 避免每次使用都要导入并指定 RootState 类型，提高代码复用性
 * 
 * @example
 * const appState = useAppSelector(state => state.app)
 */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector

/**
 * Redux-Persist 的 persistor 实例
 * 用于在应用初始化时恢复持久化数据
 * 
 * @example
 * 在 main.tsx 中：
 * import { PersistGate } from "redux-persist/integration/react"
 * <PersistGate loading={null} persistor={persistor}>
 *   <App />
 * </PersistGate>
 */
export const persistor = persistStore(store)

// 导出 store 作为默认导出，供应用初始化使用
export default store
