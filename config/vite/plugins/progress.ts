import progress from "vite-plugin-progress"

/**
 * 构建时显示进度条
 */
export const ConfigProgressPlugin = (): ReturnType<typeof progress> => {
  return progress()
}
