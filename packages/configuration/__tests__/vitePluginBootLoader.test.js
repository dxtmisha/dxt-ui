import { Buffer } from 'node:buffer'
import { EventEmitter } from 'node:events'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { describe, expect, it, onTestFinished, vi } from 'vitest'
import { vitePluginBootLoader } from '../functions/vitePluginBootLoader.js'

const template = '<html><body class="page"><div id="app"><!--ssr-outlet--></div></body></html>'

/**
 * Register the dev server middleware of a new plugin instance.
 * @returns {(headers: Record<string, string>) => { response: object, next: Function }} request sender
 */
function createServer() {
  let middleware
  // a imports b and c, b imports d, d imports a again
  const a = { url: '/a.js', importedModules: new Set() }
  const d = { url: '/d.js', importedModules: new Set([a]) }
  const b = { url: '/b.js?v=1', importedModules: new Set([d]) }
  const c = { url: '/c.js', importedModules: new Set() }
  a.importedModules.add(b).add(c)
  vitePluginBootLoader().configureServer.handler({
    middlewares: { use: (value) => { middleware = value } },
    environments: { client: { moduleGraph: { getModuleByUrl: async (url) => {
      if (url === '/broken.js') {
        throw new Error('broken')
      }

      return url === '/a.js' ? a : undefined
    } } } }
  })

  return (headers, url = '/') => {
    const request = Object.assign(new EventEmitter(), { method: 'GET', headers, url })
    const response = Object.assign(new EventEmitter(), { setHeader: vi.fn(), end: vi.fn() })
    const next = vi.fn()

    middleware(request, response, next)

    return { request, response, next }
  }
}

/**
 * Sends the list of loaded files, as the page does.
 * @param {Function} send request sender
 * @param {string} body request body
 * @returns {Promise<number>} number of files in the answer
 */
async function getTotal(send, body) {
  const { request, response } = send({}, '/__dxt-boot')

  request.emit('data', body)
  request.emit('end')
  await vi.waitFor(() => expect(response.end).toHaveBeenCalled())

  return JSON.parse(response.end.mock.calls[0][0]).total
}

describe('vitePluginBootLoader', () => {
  it('works only on the dev server outside tests', () => {
    const { apply } = vitePluginBootLoader()

    expect(apply({}, { command: 'serve', mode: 'development' })).toBe(true)
    expect(apply({}, { command: 'build', mode: 'production' })).toBe(false)
    expect(apply({}, { command: 'serve', mode: 'test' })).toBe(false)
  })

  it('answers with the startup page until the first response is ready', () => {
    const send = createServer()
    const page = { accept: 'text/html' }

    expect(send(page).response.end.mock.calls[0][0]).toContain('dxt.ui')

    const boot = send({ ...page, 'x-boot': '1' })
    expect(boot.next).toHaveBeenCalled()
    boot.response.emit('close')

    expect(send(page).next).toHaveBeenCalled()
  })

  it('does not touch requests that are not pages', () => {
    const { response, next } = createServer()({ accept: 'application/json' })

    expect(next).toHaveBeenCalled()
    expect(response.end).not.toHaveBeenCalled()
  })

  it('counts the listed files and their imports, separately for every page', async () => {
    const send = createServer()

    expect(await getTotal(send, JSON.stringify(['/a.js', '/b.js?v=2']))).toBe(3)
    // Another tab gets the number of its own files only
    expect(await getTotal(send, JSON.stringify(['/other.js']))).toBe(1)
    expect(await getTotal(send, JSON.stringify(['/a.js']))).toBe(3)
  })

  it('follows the imports of requested files, also in a circle', async () => {
    const send = createServer()

    send({}, '/b.js?v=2')
    expect(await getTotal(send, JSON.stringify(['/a.js']))).toBe(4)

    send({}, '/d.js')
    expect(await getTotal(send, JSON.stringify(['/a.js']))).toBe(4)
  })

  it('survives a failed lookup and an invalid list of files', async () => {
    const send = createServer()

    expect(await getTotal(send, JSON.stringify(['/broken.js', 5, null]))).toBe(1)
    expect(await getTotal(send, 'not json')).toBe(0)
    expect(await getTotal(send, '{"url":"/a.js"}')).toBe(0)
  })

  it('sends the list of its files from the page while it is loading', () => {
    const html = vitePluginBootLoader().transformIndexHtml('<body></body>')

    expect(html).toContain('fetch(\'/__dxt-boot\', { method: \'POST\', body: JSON.stringify(urls) })')
    expect(() => new Function(html.split('<script>')[1].split('</script>')[0])).not.toThrow()
  })

  it('inserts the indicator once into an SSR template module', () => {
    const plugin = vitePluginBootLoader()
    const code = `export default ${JSON.stringify(template)}`
    const result = plugin.transform(code, '/src/templates/main.html?raw')
    const html = JSON.parse(result.code.replace('export default ', ''))

    expect(html).toContain('<body class="page">\n<style>')
    expect(html).toContain('id="dxt-boot-loader"')
    expect(plugin.transform(result.code, '/src/templates/main.html?raw')).toBeUndefined()
    expect(plugin.transformIndexHtml(html)).toBe(html)
  })

  it('shows dxt.ui by default and accepts own text and image', () => {
    const page = '<body></body>'

    expect(vitePluginBootLoader().transformIndexHtml(page)).toContain('<span>dxt.ui</span>')

    const html = vitePluginBootLoader({ text: 'My <app>', image: '/logo.png' }).transformIndexHtml(page)

    expect(html).toContain('<span>My &lt;app&gt;</span>')
    expect(html).toContain('src="/logo.png" alt="" loading="lazy"')
  })

  it('shows the description under the text', () => {
    const html = vitePluginBootLoader({ description: 'Design <system>' }).transformIndexHtml('<body></body>')

    expect(html).toContain('<span>dxt.ui</span><span class="dxt-boot__description">Design &lt;system&gt;</span>')
  })

  it('warns about a missing image file but not about an address', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    onTestFinished(() => warn.mockRestore())

    vitePluginBootLoader({ image: 'https://example.com/logo.png' })
    vitePluginBootLoader({ image: '/logo.png' })
    expect(warn).not.toHaveBeenCalled()

    vitePluginBootLoader({ image: 'missing/logo.png' })
    expect(warn.mock.calls[0][0]).toContain('Image file not found')
  })

  it('embeds an image file as a data URL', () => {
    const directory = mkdtempSync(join(tmpdir(), 'dxt-boot-'))
    onTestFinished(() => rmSync(directory, { recursive: true }))
    writeFileSync(join(directory, 'logo.svg'), '<svg/>')

    const html = vitePluginBootLoader({ image: join(directory, 'logo.svg') }).transformIndexHtml('<body></body>')

    expect(html).toContain(`src="data:image/svg+xml;base64,${Buffer.from('<svg/>').toString('base64')}"`)
  })

  it('leaves other raw HTML modules unchanged', () => {
    const plugin = vitePluginBootLoader()

    expect(plugin.transform('export default "<body></body>"', '/email.html?raw')).toBeUndefined()
    expect(plugin.transform('export default ""', '/main.ts')).toBeUndefined()
  })
})
