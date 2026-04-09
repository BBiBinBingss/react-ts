import type { AppLocale } from "./modules/locale"

const storeModuleFiles = import.meta.glob<Record<string, unknown>>("./modules/*/index.ts", { eager: true })

const mergedStoreModules = Object.assign({}, ...Object.values(storeModuleFiles)) as {
  antdLocaleMap: typeof import("./modules/locale").antdLocaleMap
  setLocale: typeof import("./modules/locale").setLocale
  t: typeof import("./modules/locale").t
  useAppLocale: typeof import("./modules/locale").useAppLocale
  useLocaleStore: typeof import("./modules/locale").useLocaleStore
}

export const { antdLocaleMap, setLocale, t, useAppLocale, useLocaleStore } = mergedStoreModules

export type { AppLocale }
