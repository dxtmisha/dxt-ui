import { readFileSync } from 'node:fs'
import type { Plugin } from 'vite'

/** Keep D1 asset licenses inside the single HTML file delivered to Figma. */
export const viteAssetNotices: Plugin = {
  name: 'd1-asset-notices',
  apply: 'build',
  /**
   * Append the license text without adding any visible UI.
   * @param html plugin document
   * @returns the document with its bundled notices
   */
  transformIndexHtml(html: string): string {
    const notices = readFileSync(new URL('./licenses/ASSET-NOTICES.txt', import.meta.url), 'utf8')
    return `${html}\n<!--\n${notices}-->\n`
  }
}
