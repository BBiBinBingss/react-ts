const toString = Object.prototype.toString

/** 判断值是否为某个类型 */
export function is(val: unknown, type: string) {
  return toString.call(val) === `[object ${type}]`
}

/** 是否为函数 */
export function isFunction<T = Function>(val: unknown): val is T {
  return is(val, "Function")
}

/** 是否已定义（非 undefined） */
export const isDef = <T = unknown>(val?: T): val is T => {
  return typeof val !== "undefined"
}

/** 是否未定义（undefined） */
export const isUnDef = <T = unknown>(val?: T): val is T => {
  return !isDef(val)
}

/** 是否为对象 */
export const isObject = (val: any): val is Record<any, any> => {
  return val !== null && is(val, "Object")
}

/** 是否为 Date 日期对象 */
export function isDate(val: unknown): val is Date {
  return is(val, "Date")
}

/** 是否为数字 */
export function isNumber(val: unknown): val is number {
  return is(val, "Number")
}

/** 是否为 AsyncFunction 异步函数 */
export function isAsyncFunction<T = any>(val: unknown): val is Promise<T> {
  return is(val, "AsyncFunction")
}

/** 是否为 Promise 异步对象 */
export function isPromise<T = any>(val: unknown): val is Promise<T> {
  return is(val, "Promise") && isObject(val) && isFunction(val.then) && isFunction(val.catch)
}

/** 是否为字符串 */
export function isString(val: unknown): val is string {
  return is(val, "String")
}

/** 是否为布尔值 */
export function isBoolean(val: unknown): val is boolean {
  return is(val, "Boolean")
}

/** 是否为数组 */
export function isArray(val: any): val is Array<any> {
  return val && Array.isArray(val)
}

/** 是否为客户端环境（浏览器中运行） */
export const isClient = () => {
  return typeof window !== "undefined"
}

/** 是否为 Window 对象 */
export const isWindow = (val: any): val is Window => {
  return typeof window !== "undefined" && is(val, "Window")
}

/** 是否为 DOM 元素 */
export const isElement = (val: unknown): val is Element => {
  return isObject(val) && !!val.tagName
}

/** 是否为服务端环境（SSR） */
export const isServer = typeof window === "undefined"

/** 是否为图片节点 */
export function isImageDom(element: Element) {
  return element && ["IMAGE", "IMG"].includes(element.tagName)
}

/** 是否为 null */
export function isNull(val: unknown): val is null {
  return val === null
}

/** 是否同时为 undefined 且为 null */
export function isNullAndUnDef(val: unknown): val is null | undefined {
  return isUnDef(val) && isNull(val)
}

/** 是否为 null 或 undefined */
export function isNullOrUnDef(val: unknown): val is null | undefined {
  return isUnDef(val) || isNull(val)
}

/** 汇总导出，便于统一引入 */
export const isUtils = {
  is,
  isFunction,
  isDef,
  isUnDef,
  isObject,
  isDate,
  isNumber,
  isAsyncFunction,
  isPromise,
  isString,
  isBoolean,
  isArray,
  isClient,
  isWindow,
  isElement,
  isServer,
  isImageDom,
  isNull,
  isNullAndUnDef,
  isNullOrUnDef
}
