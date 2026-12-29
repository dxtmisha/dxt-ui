import type {
  Browser,
  EvaluateFunc,
  HTTPResponse,
  Page,
  PuppeteerLifeCycleEvent
} from 'puppeteer'
import { ErrorCenterThrow, sleep } from '@dxtmisha/functional-basic'

import {
  type ScreenshotMetrics,
  type ScreenshotOptions,
  SCREENSHOT_ARGS,
  SCREENSHOT_DISABLE_ANIMATIONS,
  SCREENSHOT_FORMAT,
  SCREENSHOT_HEIGHTS,
  SCREENSHOT_TIMEOUT,
  SCREENSHOT_QUALITY,
  SCREENSHOT_WAIT_UNTIL,
  SCREENSHOT_WIDTHS
} from '../types/screenshotTypes'

/** Attribute marking the injected style element that disables animations / Атрибут для маркировки внедрённого тега style, отключающего анимации */
const DISABLE_ANIMATIONS_ATTRIBUTE = 'data-dxt-disable-animations'

/** CSS rules disabling animations and transitions for deterministic screenshots / CSS-правила отключения анимаций и переходов для стабильных скриншотов */
const DISABLE_ANIMATIONS_CSS = '*, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }'

/** Pattern matching embedded base64 data URIs / Паттерн для поиска встроенных base64 data URI */
const BASE64_DATA_URI_PATTERN = /data:([^;,"'\s)]+);base64,[A-Za-z0-9+/=%_-]+/gi

/** Pattern matching non-visual tags in HTML body / Паттерн для поиска невизуальных тегов в теле HTML */
const HTML_NON_VISUAL_TAGS_PATTERN = /<(script|noscript|style)\b[^>]*>[\s\S]*?<\/\1>/gi

/** Pattern matching HTML comments / Паттерн для поиска HTML-комментариев */
const HTML_COMMENTS_PATTERN = /<!--[\s\S]*?-->/g

/** Pattern matching CSS comments / Паттерн для поиска CSS-комментариев */
const CSS_COMMENTS_PATTERN = /\/\*[\s\S]*?\*\//g

/**
 * Class for managing browser instances and taking screenshots using Puppeteer.
 *
 * Класс для управления экземплярами браузера и создания скриншотов с помощью Puppeteer.
 */
export class BrowserItem {
  /** Browser instance / Экземпляр браузера */
  protected browser?: Browser

  /** Page instance / Экземпляр страницы */
  protected page?: Page

  /** HTTP Response from page loading / HTTP-ответ при загрузке страницы */
  protected response?: HTTPResponse

  /** Total scrollable width of the loaded page / Полная прокручиваемая ширина загруженной страницы */
  protected pageWidth: number = -1

  /** Total scrollable height of the loaded page / Полная прокручиваемая высота загруженной страницы */
  protected pageHeight: number = -1

  /**
   * Constructor for BrowserItem.
   *
   * Конструктор для BrowserItem.
   * @param url component or page URL / URL компонента или страницы
   * @param options additional options for capture / дополнительные опции захвата
   */
  constructor(
    protected url: string,
    protected readonly options: ScreenshotOptions = {}
  ) {
  }

  /** Additional arguments for browser launch / Дополнительные аргументы для запуска браузера */
  get args(): string[] {
    return this.options.args ?? SCREENSHOT_ARGS
  }

  /** Condition to wait for when navigating to the page / Условие, которое нужно дождаться при переходе на страницу */
  get waitUntil(): PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[] {
    return this.options.waitUntil ?? SCREENSHOT_WAIT_UNTIL
  }

  /** Timeout for navigating to the page / Таймаут для перехода на страницу */
  get timeout(): number {
    return this.options.timeout ?? SCREENSHOT_TIMEOUT
  }

  /** Image format for screenshots / Формат изображения для скриншотов */
  get format(): ScreenshotOptions['format'] {
    return this.options.format ?? SCREENSHOT_FORMAT
  }

  /** Viewport width for the initial capture / Ширина порта просмотра для начального захвата */
  get width(): number {
    return this.options.width ?? SCREENSHOT_WIDTHS
  }

  /** Viewport height for the initial capture and page-by-page slicing / Высота порта просмотра для начального захвата и постраничной нарезки */
  get height(): number {
    return this.options.height ?? SCREENSHOT_HEIGHTS
  }

  /** Quality for JPEG/WebP formats (0-100) / Качество для форматов JPEG/WebP (0-100) */
  get quality(): number {
    return this.options.quality ?? SCREENSHOT_QUALITY
  }

  /** Whether to capture the whole scrollable page at once or in slices / Захватывать ли всю прокручиваемую страницу сразу или по частям */
  get fullPage(): boolean {
    return this.options.fullPage ?? false
  }

  /** Whether to disable CSS animations and transitions on the page / Отключать ли CSS-анимации и переходы на странице */
  get disableAnimations(): boolean {
    return this.options.disableAnimations ?? SCREENSHOT_DISABLE_ANIMATIONS
  }

  /** File extension based on the selected format / Расширение файла на основе выбранного формата */
  get extension(): string {
    const format = this.format

    if (format === 'jpeg') {
      return '.jpg'
    }

    return `.${format}`
  }

  /**
   * launches or returns the browser instance.
   *
   * Запускает или возвращает экземпляр браузера.
   * @returns browser instance / экземпляр браузера
   */
  async getBrowser(): Promise<Browser> {
    if (!this.browser) {
      const { launch } = await import('puppeteer')
        .catch((error: unknown) => ErrorCenterThrow.handle(
          {
            group: 'scripts',
            code: 'packageUnavailable',
            message: 'Failed to load "puppeteer". Make sure it is installed: npm install puppeteer',
            details: error
          },
          error
        ))
      this.browser = await launch({
        headless: true,
        args: this.args
      })
    }

    return this.browser
  }

  /**
   * Creates or returns the page instance.
   *
   * Создает или возвращает экземпляр страницы.
   * @returns page instance / экземпляр страницы
   */
  async getPage(): Promise<Page> {
    if (!this.page) {
      this.page = await (await this.getBrowser()).newPage()

      if (this.disableAnimations) {
        await this.applyDisableAnimations(this.page)
      }

      await this.page.setViewport({
        width: this.width,
        height: Math.min(this.height, SCREENSHOT_HEIGHTS)
      })

      this.page.on(
        'console',
        msg => this.toConsole(`Log: ${msg.text()}`)
      )

      this.page.on(
        'pageerror',
        error => this.toConsole(`Error: ${error instanceof Error ? error.message : String(error)}`)
      )
    }

    return this.page
  }

  /**
   * Navigates to the URL and returns the HTTP response.
   *
   * Переходит по URL и возвращает HTTP-ответ.
   * @returns HTTP response or undefined / HTTP-ответ или undefined
   */
  async getResponse(): Promise<HTTPResponse | undefined> {
    if (!this.response) {
      const page = await this.getPage()
      const response = await page.goto(this.url, {
        waitUntil: this.waitUntil,
        timeout: this.timeout
      })

      if (
        response
        && response.ok()
      ) {
        await page.evaluate(async () => {
          await document.fonts?.ready
        })

        if (this.height > SCREENSHOT_HEIGHTS) {
          await page.setViewport({
            width: this.width,
            height: this.height
          })
        }

        this.response = response
      } else {
        this.toConsole(
          `Failed to load page: ${this.url}. Status: ${response?.status()}`
        )
      }
    }

    return this.response
  }

  /**
   * Retrieves the HTML content of the page.
   *
   * Извлекает HTML-содержимое страницы.
   * @returns html content string / HTML-содержимое
   */
  async getDom(): Promise<string> {
    return await (await this.getPage()).content()
  }

  /**
   * Retrieves and compresses the HTML content of the body.
   *
   * Извлекает и сжимает HTML-содержимое тела (body) страницы.
   * @returns compressed body html content string / сжатое HTML-содержимое body
   */
  async getBody(): Promise<string> {
    const html = await this.evaluate(() => document.body.innerHTML) ?? ''

    return this.compressHtml(html)
  }

  /**
   * Retrieves, deduplicates, and minifies all CSS styles from the page.
   *
   * Извлекает, дедуплицирует и минифицирует все CSS-стили со страницы.
   * @returns compressed CSS content string / сжатое CSS-содержимое
   */
  async getStyles(): Promise<string> {
    const styles = await this.evaluate((attributeName: string) => {
      const uniqueRules = new Set<string>()

      Array.from(document.styleSheets)
        .filter((sheet) => {
          const ownerNode = sheet.ownerNode
          return !(
            ownerNode instanceof Element
            && ownerNode.getAttribute(attributeName) === 'true'
          )
        })
        .forEach((sheet) => {
          try {
            Array.from(sheet.cssRules).forEach((rule) => {
              const normalizedRule = rule.cssText
                .replace(/\s+/g, ' ')
                .trim()

              if (normalizedRule) {
                uniqueRules.add(normalizedRule)
              }
            })
          } catch (error) {
            console.error('Error getting CSS rules:', error)
          }
        })

      return Array.from(uniqueRules).join('\n')
    }, DISABLE_ANIMATIONS_ATTRIBUTE) ?? ''

    return this.compressStyles(styles)
  }

  /**
   * Extracts scrollable dimensions of the page.
   *
   * Извлекает прокручиваемые размеры страницы.
   * @returns object with width and height / объект с шириной и высотой
   */
  async getMetrics(): Promise<ScreenshotMetrics> {
    if (
      await this.getResponse()
      && (
        this.pageWidth === -1
        || this.pageHeight === -1
      )
    ) {
      const metrics = await this.evaluate(() => {
        return {
          height: document.documentElement.scrollHeight,
          width: document.documentElement.scrollWidth
        }
      })

      if (metrics) {
        this.pageWidth = metrics.width
        this.pageHeight = metrics.height
      }
    }

    return {
      height: this.pageHeight,
      width: this.pageWidth
    }
  }

  /**
   * Evaluates a function in the browser context.
   *
   * Выполняет функцию в контексте браузера.
   * @param pageFunction function to evaluate / функция для выполнения
   * @param args arguments for the function / аргументы для функции
   * @returns result of evaluation / результат выполнения
   */
  async evaluate<
    Params extends unknown[],
    Func extends EvaluateFunc<Params> = EvaluateFunc<Params>
  >(
    pageFunction: Func | string,
    ...args: Params
  ): Promise<Awaited<ReturnType<Func>> | undefined> {
    return await (await this.getPage()).evaluate<Params, Func>(
      pageFunction,
      ...args
    )
  }

  /**
   * Captures screenshots based on the fullPage option.
   *
   * Создает скриншоты в зависимости от опции fullPage.
   * @param outputPath base path for saving / базовый путь для сохранения
   * @returns this instance / этот экземпляр
   */
  async screenshot(outputPath: string): Promise<this> {
    if (this.fullPage) {
      await this.screenshotFull(outputPath)
    } else {
      await this.screenshotPages(outputPath)
    }

    return this
  }

  /**
   * Resets internal page and response states.
   *
   * Сбрасывает состояние страницы и ответа.
   * @returns this instance / этот экземпляр
   */
  async reset(): Promise<this> {
    this.page = undefined
    this.pageWidth = -1
    this.pageHeight = -1

    this.response = undefined

    return this
  }

  /**
   * Formats the final file path based on current state and index.
   *
   * Форматирует итоговый путь к файлу на основе состояния и индекса.
   * @param outputPath original output path / исходный путь сохранения
   * @param index current page index / текущий индекс страницы
   * @param max total pages count / общее количество страниц
   * @returns formatted path string / отформатированная строка пути
   */
  protected getOutputPath(
    outputPath: string,
    index: number = 1,
    max: number = 1
  ): string {
    if (this.fullPage) {
      return outputPath + this.extension
    }

    return outputPath + `-${max}_${index}` + this.extension
  }

  /**
   * Injects a style element on every new document to disable CSS animations and transitions for stable, timeout-free screenshots.
   *
   * Внедряет тег style при создании нового документа для отключения CSS-анимаций и переходов ради стабильных скриншотов без таймаутов.
   * @param page Puppeteer page instance / Экземпляр страницы Puppeteer
   */
  protected async applyDisableAnimations(page: Page): Promise<void> {
    await page.evaluateOnNewDocument((attributeName: string, cssText: string) => {
      const attachStyle = (): boolean => {
        const container = document.head ?? document.documentElement
        if (!container) {
          return false
        }

        if (container.querySelector(`style[${attributeName}="true"]`)) {
          return true
        }

        const style = document.createElement('style')
        style.setAttribute(attributeName, 'true')
        style.textContent = cssText
        container.appendChild(style)
        return true
      }

      if (attachStyle()) {
        return
      }

      const observer = new MutationObserver(() => {
        if (attachStyle()) {
          observer.disconnect()
        }
      })

      observer.observe(document, {
        childList: true,
        subtree: true
      })

      document.addEventListener(
        'DOMContentLoaded',
        () => {
          attachStyle()
          observer.disconnect()
        },
        { once: true }
      )
    }, DISABLE_ANIMATIONS_ATTRIBUTE, DISABLE_ANIMATIONS_CSS)
  }

  /**
   * Compresses HTML markup by removing non-visual tags, comments, base64 payloads, and redundant whitespace.
   *
   * Сжимает HTML-разметку, удаляя невизуальные теги, комментарии, встроенные base64-данные и лишние пробелы.
   * @param html raw HTML content / исходное HTML-содержимое
   * @returns compressed HTML string / сжатая строка HTML
   */
  protected compressHtml(html: string): string {
    return html
      .replace(HTML_NON_VISUAL_TAGS_PATTERN, '')
      .replace(HTML_COMMENTS_PATTERN, '')
      .replace(BASE64_DATA_URI_PATTERN, 'data:$1;base64,...')
      .replace(/[ \t]+/g, ' ')
      .replace(/\r?\n\s*/g, '\n')
      .replace(/>\s+</g, '><')
      .trim()
  }

  /**
   * Compresses CSS styles by removing comments, base64 payloads, and redundant whitespace while keeping one rule per line.
   *
   * Сжимает CSS-стили, удаляя комментарии, встроенные base64-данные и лишние пробелы, сохраняя по одному правилу на строку.
   * @param styles raw CSS content / исходное CSS-содержимое
   * @returns compressed CSS string / сжатая строка CSS
   */
  protected compressStyles(styles: string): string {
    return styles
      .replace(CSS_COMMENTS_PATTERN, '')
      .replace(BASE64_DATA_URI_PATTERN, 'data:$1;base64,...')
      .split('\n')
      .map(line => line
        .replace(/[ \t]+/g, ' ')
        .replace(/\s*([{},;])\s*/g, '$1')
        .replace(/:\s+/g, ':')
        .replace(/;}/g, '}')
        .trim())
      .filter(Boolean)
      .join('\n')
  }

  /**
   * Internal wrapper for Puppeteer's screenshot method.
   *
   * Внутренняя обертка для метода скриншота Puppeteer.
   * @param path specific file path / путь к конкретному файлу
   * @returns this instance / этот экземпляр
   */
  protected async saveScreenshot(path: string): Promise<this> {
    const type = this.format
    const quality = type === 'png' ? undefined : this.quality

    await (await this.getPage()).screenshot({
      path,
      type,
      quality,
      fullPage: this.fullPage,
      optimizeForSpeed: false
    })

    return this
  }

  /**
   * Iterates through page slices and saves multiple screenshots.
   *
   * Проходит по частям страницы и сохраняет несколько скриншотов.
   * @param outputPath base output path / базовый путь сохранения
   * @returns this instance / этот экземпляр
   */
  protected async screenshotPages(outputPath: string): Promise<this> {
    const {
      height: pageHeight
    } = await this.getMetrics()

    const viewportHeight = this.height
    const pages = Math.ceil(pageHeight / viewportHeight)

    this.toConsole(`Page height: ${pageHeight}px, viewport height: ${viewportHeight}px, total pages: ${pages}`)

    for (let i = 0; i < pages; i++) {
      const currentY = i * viewportHeight
      const fileOutputPath = this.getOutputPath(outputPath, i + 1, pages)

      await this.evaluate(y => window.scrollTo(0, y), currentY)
      await sleep(320)
      await this.saveScreenshot(fileOutputPath)

      this.toConsole(`Saved screenshot page ${i + 1}/${pages} to ${fileOutputPath}`)
    }

    return this
  }

  /**
   * Captures a single full page screenshot.
   *
   * Создает один скриншот всей страницы.
   * @param outputPath output path / путь сохранения
   * @returns this instance / этот экземпляр
   */
  protected async screenshotFull(outputPath: string): Promise<this> {
    const outputPathFull = this.getOutputPath(outputPath)
    await this.saveScreenshot(outputPathFull)

    this.toConsole(`Saved full page screenshot to ${outputPathFull}`)

    return this
  }

  /**
   * Logs text with a "Browser" prefix.
   *
   * Выводит текст в консоль с префиксом "Browser".
   * @param text text to log / текст для вывода
   */
  protected toConsole(text: string): void {
    console.log('Browser', text)
  }
}
