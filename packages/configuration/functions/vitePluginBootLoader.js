import { Buffer } from 'node:buffer'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, resolve } from 'node:path'

/** Header of the background request sent by the startup page / Заголовок фонового запроса со стартовой страницы */
const BOOT_HEADER = 'x-boot'

/** Text in the middle of the screen / Текст по центру экрана */
const DEFAULT_TEXT = 'dxt.ui'

/** MIME types of images that can be embedded from a file / MIME-типы картинок, встраиваемых из файла */
const IMAGE_TYPES = {
  '.gif': 'image/gif',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp'
}

/** Address that counts the files of a page by the list of loaded ones / Адрес, считающий файлы страницы по списку загруженных */
const STATUS_URL = '/__dxt-boot'

/** Marker of an SSR page template / Признак шаблона SSR-страницы */
const SSR_OUTLET = '<!--ssr-outlet-->'

/** Common styles of the full screen message: text in the middle, counter at the bottom / Общие стили сообщения: текст по центру, счётчик внизу */
const SCREEN_STYLE = `
  .dxt-boot { position: fixed; inset: 0; z-index: 2147483647; display: grid; place-items: center; color-scheme: light dark; background: Canvas; color: CanvasText; font: 14px monospace; }
  .dxt-boot__center { display: grid; justify-items: center; gap: 12px; font-size: 20px; }
  .dxt-boot__description { font-size: 14px; opacity: 0.6; text-align: center; max-width: 80vw; }
  .dxt-boot__image { max-width: min(240px, 60vw); max-height: 40vh; }
  .dxt-boot__counter { position: absolute; bottom: 24px; left: 50%; transform: translateX(-50%); white-space: nowrap; opacity: 0.6; }
`

/**
 * Escapes a value for HTML text and attributes.
 *
 * Экранирует значение для текста и атрибутов HTML.
 * @param {string} value raw value / исходное значение
 * @returns {string} safe value / безопасное значение
 */
function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

/**
 * Returns the image address. A local file is embedded as a data URL, so it is visible before the server is ready.
 *
 * Возвращает адрес картинки. Локальный файл встраивается как data URL, поэтому виден до готовности сервера.
 * @param {string} image URL or path to a file / URL или путь к файлу
 * @returns {string} image address / адрес картинки
 */
function getImageSource(image) {
  const path = resolve(image)
  const type = IMAGE_TYPES[extname(path).toLowerCase()]

  if (type && existsSync(path) && statSync(path).isFile()) {
    return `data:${type};base64,${Buffer.from(readFileSync(path)).toString('base64')}`
  }

  // An address starting with `/` or a protocol is requested by the browser itself
  if (!/^(\/|https?:|data:)/.test(image)) {
    console.warn(`[dxt-boot-loader] Image file not found: ${path}`)
  }

  return image
}

/**
 * Builds the middle of the screen: the image, the text and the description.
 *
 * Формирует центр экрана: картинку, текст и описание.
 * @param {import('./vitePluginBootLoader').VitePluginBootLoaderOptions} options plugin options / настройки плагина
 * @returns {string} markup / разметка
 */
function getCenter({ text = DEFAULT_TEXT, image, description }) {
  // A lazy image does not delay the `load` event, so a slow external address does not keep the screen open
  const picture = image
    ? `<img class="dxt-boot__image" src="${escapeHtml(getImageSource(image))}" alt="" loading="lazy">`
    : ''

  const note = description
    ? `<span class="dxt-boot__description">${escapeHtml(description)}</span>`
    : ''

  return `<span class="dxt-boot__center">${picture}<span>${escapeHtml(text)}</span>${note}</span>`
}

/**
 * Startup page shown until the server renders its first response.
 *
 * Стартовая страница до первого ответа сервера.
 * @param {string} center markup of the middle of the screen / разметка центра экрана
 * @returns {string} page / страница
 */
const getServerPage = center => `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="color-scheme" content="light dark"><title>Starting…</title><style>${SCREEN_STYLE}</style></head>
<body>
<div class="dxt-boot" role="status">
  ${center}
  <span class="dxt-boot__counter" aria-hidden="true"><span id="seconds">0</span> s</span>
</div>
<script>
  let seconds = 0
  setInterval(() => document.getElementById('seconds').textContent = ++seconds, 1000)
  fetch(location.href, { headers: { accept: 'text/html', '${BOOT_HEADER}': '1' } })
    .finally(() => location.reload())
</script>
</body>
</html>`

/**
 * Indicator of the files loaded by the browser: a full screen message during the first load,
 * then a small counter at the top while something else is being loaded.
 *
 * Индикатор файлов, загружаемых браузером: сообщение на весь экран при первой загрузке,
 * затем небольшой счётчик сверху, пока подгружается что-то ещё.
 * @param {string} center markup of the middle of the screen / разметка центра экрана
 * @returns {string} markup / разметка
 */
const getClientLoader = center => `
<style>${SCREEN_STYLE}
  .dxt-boot-badge { position: fixed; top: 8px; left: 50%; transform: translateX(-50%); z-index: 2147483647; padding: 2px 10px; border-radius: 999px; color-scheme: light dark; background: CanvasText; color: Canvas; font: 12px monospace; white-space: nowrap; pointer-events: none; }
  .dxt-boot-badge[hidden] { display: none; }
</style>
<div id="dxt-boot-loader" class="dxt-boot" role="status">
  ${center}
  <span class="dxt-boot__counter" aria-hidden="true">0 files</span>
</div>
<div id="dxt-boot-badge" class="dxt-boot-badge" aria-hidden="true" hidden></div>
<script>
  (() => {
    const loader = document.getElementById('dxt-boot-loader')
    const badge = document.getElementById('dxt-boot-badge')
    const urls = []
    let sent = 0
    let isSending = false
    let isLoaded = false
    let total = 0
    let batch = 0
    let found = 0
    let timer

    const show = () => {
      loader.lastElementChild.textContent = found > 0
        ? total + ' / ' + Math.max(total, found) + ' files'
        : total + ' files'
    }

    // The number of files grows while the server reads the imports of the loaded ones.
    // The page sends its own list, so that other tabs do not change the number
    const update = () => {
      if (isSending || isLoaded || urls.length === sent) {
        return
      }

      isSending = true
      sent = urls.length
      fetch('${STATUS_URL}', { method: 'POST', body: JSON.stringify(urls) })
        .then(response => response.json())
        .then((status) => {
          found = status.total

          if (!isLoaded) {
            show()
          }
        })
        .catch(() => {})
        .finally(() => setTimeout(() => {
          isSending = false
          update()
        }, 300))
    }

    new PerformanceObserver((list) => {
      const entries = list.getEntries().filter(entry => !entry.name.includes('${STATUS_URL}'))
      const count = entries.length

      if (!count) {
        return
      }

      if (!isLoaded) {
        entries.forEach((entry) => {
          const address = new URL(entry.name)

          if (address.origin === location.origin) {
            urls.push(address.pathname + address.search)
          }
        })

        total += count
        show()
        update()
        return
      }

      batch += count
      badge.textContent = 'Loading: ' + batch
      badge.hidden = false
      clearTimeout(timer)
      timer = setTimeout(() => {
        badge.hidden = true
        batch = 0
      }, 1000)
    }).observe({ type: 'resource', buffered: true })

    window.addEventListener('load', () => {
      isLoaded = true
      loader.remove()
    })
  })()
</script>`

/**
 * Inserts the loading indicator after the opening `<body>` tag.
 *
 * Вставляет индикатор загрузки после открывающего тега `<body>`.
 * @param {string} html page or module code with the page / страница или код модуля со страницей
 * @param {string} loader markup of the indicator / разметка индикатора
 * @returns {string} page with the indicator / страница с индикатором
 */
function insertLoader(html, loader) {
  return html.replace(/<body[^>]*>/, body => `${body}${loader}`)
}

/**
 * Returns the address of a file without the marks of its version and update time.
 *
 * Возвращает адрес файла без меток версии и времени обновления.
 * @param {string} url address of the file / адрес файла
 * @returns {string} address / адрес
 */
function getKey(url) {
  return url.replace(/([?&])[tv]=[^&]*&?/g, '$1').replace(/[?&]$/, '')
}

/**
 * Returns the module of a loaded file.
 *
 * Возвращает модуль загруженного файла.
 * @param {import('vite').ViteDevServer} server dev server / dev-сервер
 * @param {string} url address of the file / адрес файла
 * @returns {Promise<import('vite').EnvironmentModuleNode | undefined>} module / модуль
 */
async function getModule(server, url) {
  try {
    return await server.environments?.client?.moduleGraph.getModuleByUrl(url)
  } catch {
    // The number of files is only a hint, so a failed lookup must not stop the server
    return undefined
  }
}

/**
 * Counts the files of a page: the loaded ones and everything they import.
 * The search goes deeper through files that have already been requested, so the number is known early,
 * while the imports of files that no page has asked for are not followed.
 *
 * Считает файлы страницы: загруженные и всё, что они импортируют.
 * Поиск идёт вглубь по уже запрашивавшимся файлам, поэтому число известно заранее,
 * а импорты файлов, которые не запрашивала ни одна страница, не раскрываются.
 * @param {import('vite').ViteDevServer} server dev server / dev-сервер
 * @param {string[]} urls addresses of the loaded files / адреса загруженных файлов
 * @param {Set<string>} requested files requested from the server / файлы, запрашивавшиеся у сервера
 * @returns {Promise<number>} number of files / число файлов
 */
async function countFiles(server, urls, requested) {
  const files = new Set(urls.map(getKey))
  const modules = (await Promise.all(urls.map(url => getModule(server, url)))).filter(Boolean)
  const visited = new Set(modules)

  // The list grows while it is read, until no new modules are found
  for (const module of modules) {
    module.importedModules.forEach((imported) => {
      const key = getKey(imported.url)

      files.add(key)

      if (!visited.has(imported) && requested.has(key)) {
        visited.add(imported)
        modules.push(imported)
      }
    })
  }

  return files.size
}

/**
 * Reads the list of addresses from the request body.
 *
 * Читает список адресов из тела запроса.
 * @param {string} body request body / тело запроса
 * @returns {string[]} addresses, empty for an invalid body / адреса, пустой список при неверном теле
 */
function getUrls(body) {
  try {
    const urls = JSON.parse(body)

    return Array.isArray(urls) ? urls.filter(url => typeof url === 'string') : []
  } catch {
    return []
  }
}

/**
 * Answers the page with the number of its files, counted from its own list.
 *
 * Отвечает странице числом её файлов, посчитанным по её собственному списку.
 * @param {import('vite').ViteDevServer} server dev server / dev-сервер
 * @param {import('node:http').IncomingMessage} request request with the list of files / запрос со списком файлов
 * @param {import('node:http').ServerResponse} response response / ответ
 * @param {Set<string>} requested files requested from the server / файлы, запрашивавшиеся у сервера
 */
function sendTotal(server, request, response, requested) {
  const chunks = []

  request.on('data', chunk => chunks.push(Buffer.from(chunk)))
  request.on('end', async () => {
    const total = await countFiles(server, getUrls(Buffer.concat(chunks).toString()), requested)

    response.setHeader('Content-Type', 'application/json')
    response.setHeader('Cache-Control', 'no-store')
    response.end(JSON.stringify({ total }))
  })
}

/**
 * Shows that the dev server is working instead of a white window: a startup page until the server
 * answers for the first time, and a counter while the browser loads files. Dev server only.
 *
 * Показывает, что dev-сервер работает, вместо белого окна: стартовую страницу до первого ответа сервера
 * и счётчик, пока браузер загружает файлы. Только для dev-сервера.
 * @param {import('./vitePluginBootLoader').VitePluginBootLoaderOptions} [options] text and image / текст и картинка
 * @returns {import('./vitePluginBootLoader').VitePluginBootLoader} Vite plugin / плагин Vite
 */
export function vitePluginBootLoader(options = {}) {
  const center = getCenter(options)
  const serverPage = getServerPage(center)
  const clientLoader = getClientLoader(center)
  const requested = new Set()
  let isReady = false

  return {
    name: 'dxt-boot-loader',
    apply: (_config, env) => env.command === 'serve' && env.mode !== 'test',

    // Runs before the other plugins, so that their middlewares do not answer the first request
    configureServer: {
      order: 'pre',
      handler(server) {
        server.middlewares.use((request, response, next) => {
          if (request.url === STATUS_URL) {
            sendTotal(server, request, response, requested)
            return
          }

          const isPage = request.headers.accept?.includes('text/html')

          if (request.method === 'GET' && !isPage) {
            requested.add(getKey(request.url ?? ''))
          }

          if (
            isReady
            || request.method !== 'GET'
            || !isPage
          ) {
            next()
            return
          }

          if (request.headers[BOOT_HEADER]) {
            response.on('close', () => {
              isReady = true
            })
            next()
            return
          }

          response.setHeader('Content-Type', 'text/html; charset=utf-8')
          response.setHeader('Cache-Control', 'no-store')
          response.end(serverPage)
        })
      }
    },

    transformIndexHtml(html) {
      return html.includes('dxt-boot-loader') ? html : insertLoader(html, clientLoader)
    },

    // An SSR template imported with `?raw` does not pass through `transformIndexHtml`
    transform(code, id) {
      if (
        !id.endsWith('.html?raw')
        || !code.includes(SSR_OUTLET)
        || code.includes('dxt-boot-loader')
      ) {
        return undefined
      }

      // The module is `export default "<html>"`, so the inserted markup is escaped as a string
      return {
        code: insertLoader(code, JSON.stringify(clientLoader).slice(1, -1)),
        map: null
      }
    }
  }
}
