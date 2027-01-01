import type { Plugin } from 'vite'

/**
 * Collect bundled licenses as Markdown or embed them in Figma and Nitro entry files.
 *
 * Собирает лицензии в Markdown или встраивает их в файлы Figma и Nitro.
 * @param target distribution format, defaults to file / формат поставки, по умолчанию файл
 * @returns Vite plugin / плагин Vite
 */
export declare function vitePluginLicenses(target?: 'file' | 'html' | 'code'): Plugin
