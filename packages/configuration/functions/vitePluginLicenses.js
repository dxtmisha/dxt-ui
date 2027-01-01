import { Buffer } from 'node:buffer'

/**
 * Collect bundled licenses and embed them in Figma and Nitro entry files.
 *
 * Собирает лицензии включённых в сборку модулей и встраивает их в файлы Figma и Nitro.
 * @param {'file' | 'html' | 'code'} [target] distribution format / формат поставки
 * @returns {import('vite').Plugin} Vite plugin / плагин Vite
 */
export function vitePluginLicenses(target = 'file') {
  const fileName = 'THIRD_PARTY_LICENSES.json'

  return {
    name: 'dxt-licenses',
    apply: 'build',
    configEnvironment(name, config) {
      if (target === 'file' && config.build?.license !== undefined) {
        return
      }

      const inline = target !== 'file' || name === 'nitro'
      return { build: { license: { fileName: inline ? fileName : 'THIRD_PARTY_LICENSES.md' } } }
    },
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const nitro = this.environment.name === 'nitro'
        const license = this.environment.config.build.license
        if (target === 'file' && !(nitro && typeof license === 'object' && license.fileName === fileName)) {
          return
        }

        const licenses = bundle[fileName]
        if (licenses?.type !== 'asset') {
          return this.error(`Missing Vite license report: ${fileName}`)
        }

        const report = Buffer.from(licenses.source).toString('utf8')
        if (target === 'html') {
          const document = bundle['index.html']
          if (document?.type !== 'asset') {
            return this.error('Missing Figma UI output: index.html')
          }

          // License text must never terminate the inert JSON element.
          const safeReport = report.replaceAll('<', '\\u003c')
          const element = `<script type="application/json" id="dependency-licenses">${safeReport}</script>`
          const html = Buffer.from(document.source).toString('utf8')
          const position = html.lastIndexOf('</body>')
          document.source = position < 0 ? html + element : html.slice(0, position) + element + html.slice(position)
        } else {
          // Nitro discards standalone assets after this hook.
          const script = nitro
            ? Object.values(bundle).find(file => file.type === 'chunk' && file.isEntry)
            : bundle['code.js']
          if (script?.type !== 'chunk') {
            return this.error(nitro ? 'Missing Nitro entry' : 'Missing Figma sandbox output: code.js')
          }

          // Preserve JSON round trips even when a license contains a block comment terminator.
          script.code += `\n/*! Third-party licenses\n${report.replaceAll('*/', '*\\u002f')}\n*/\n`
        }

        delete bundle[fileName]
      }
    }
  }
}
