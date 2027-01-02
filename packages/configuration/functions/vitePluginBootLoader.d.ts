import type { Plugin, ViteDevServer } from 'vite'

/** Options of the boot loader / Настройки индикатора загрузки */
export type VitePluginBootLoaderOptions = {
  /** Text in the middle of the screen, `dxt.ui` by default / Текст по центру экрана, по умолчанию `dxt.ui` */
  text?: string
  /** Image above the text: a URL or a path to a file / Картинка над текстом: URL или путь к файлу */
  image?: string
  /** Description under the text / Описание под текстом */
  description?: string
}

/**
 * Boot loader plugin with plain hooks, so that another plugin can reuse them /
 * Плагин индикатора загрузки с простыми хуками, чтобы их мог использовать другой плагин
 */
export type VitePluginBootLoader = Omit<Plugin, 'configureServer' | 'transform' | 'transformIndexHtml'> & {
  configureServer: {
    order: 'pre'
    handler(server: ViteDevServer): void
  }
  transformIndexHtml(html: string): string
  transform(code: string, id: string): { code: string, map: null } | undefined
}

/**
 * Shows that the dev server is working: a startup page until the first response,
 * and a counter while the browser loads files. Dev server only.
 *
 * Показывает, что dev-сервер работает: стартовую страницу до первого ответа
 * и счётчик, пока браузер загружает файлы. Только для dev-сервера.
 * @param options text and image / текст и картинка
 * @returns Vite plugin / плагин Vite
 */
export declare function vitePluginBootLoader(options?: VitePluginBootLoaderOptions): VitePluginBootLoader
