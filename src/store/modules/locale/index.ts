import zhCN from "antd/locale/zh_CN"
import enUS from "antd/locale/en_US"
import { create } from "zustand"
import { createJSONStorage, persist } from "zustand/middleware"

export type AppLocale = "zh_CN" | "en_US"

type LocaleMessages = Record<string, string>

interface LocaleState {
  locale: AppLocale
  setLocale: (locale: AppLocale) => void
}

const initialState: Pick<LocaleState, "locale"> = {
  locale: "zh_CN"
}

const localeMessageFiles = import.meta.glob<{ default: LocaleMessages }>("./*/{zh_CN,en_US}.ts", {
  eager: true
})

const messages: Record<AppLocale, LocaleMessages> = {
  zh_CN: {},
  en_US: {}
}

for (const [filePath, module] of Object.entries(localeMessageFiles)) {
  const matched = filePath.match(/\/(zh_CN|en_US)\.ts$/)
  if (!matched) continue

  const locale = matched[1] as AppLocale
  Object.assign(messages[locale], module.default)
}

export const antdLocaleMap: Record<AppLocale, typeof zhCN> = {
  zh_CN: zhCN,
  en_US: enUS
}

export const useLocaleStore = create<LocaleState>()(
  persist(
    set => ({
      ...initialState,
      setLocale: locale => set({ locale })
    }),
    {
      name: "locale-store",
      storage: createJSONStorage(() => sessionStorage),
      partialize: state => ({ locale: state.locale })
    }
  )
)

export const useAppLocale = () => useLocaleStore(state => state.locale)

export const setLocale = (locale: AppLocale) => useLocaleStore.getState().setLocale(locale)

export const t = (locale: AppLocale, key: string) => messages[locale][key] || messages.zh_CN[key] || key
