import { spawn } from 'node:child_process'
import { ServerStorage } from '@dxtmisha/functional-basic'

import { PropertiesFile } from '../Properties/PropertiesFile'
import { BrowserItem } from '../BrowserItem'
import { DesignScreenshotDescription } from './DesignScreenshotDescription'

/**
 * Automates the capturing of full-page component screenshots and extraction of DOM/CSS styles.
 * Spawns a local development server, navigates headless browser, captures screenshots, dumps HTML and CSS artifacts, and generates AI visual metadata.
 *
 * Автоматизирует создание полностраничных скриншотов компонентов и извлечение DOM/CSS стилей.
 * Запускает локальный сервер разработки, открывает headless-браузер, делает скриншоты, сохраняет HTML и CSS артефакты и генерирует визуальные метаданные с помощью ИИ.
 */
export class DesignScreenshot {
  /** Indicates if screenshot process is running / Указывает, запущен ли процесс создания скриншота */
  protected isReading: boolean = false

  /** Server URL / URL сервера */
  protected url?: string

  /**
   * Constructor initializes output screenshot file path.
   *
   * Конструктор инициализирует путь к выходному файлу скриншота.
   * @param file output path / путь к файлу
   */
  constructor(
    protected readonly file: string = './ai-screenshot/screenshot'
  ) {
    ServerStorage.setErrorStatus(true)
  }

  /**
   * Returns an instance of DesignScreenshotDescription for AI metadata analysis.
   *
   * Возвращает экземпляр DesignScreenshotDescription для ИИ анализа метаданных.
   * @returns instance of DesignScreenshotDescription / экземпляр DesignScreenshotDescription
   */
  getDescription(): DesignScreenshotDescription {
    return new DesignScreenshotDescription(this.file)
  }

  /**
   * Starts the screenshot process.
   *
   * Запускает процесс создания скриншота.
   * @returns this instance / этот экземпляр
   */
  async make(): Promise<this> {
    console.info('Screenshot')

    const pathDir = PropertiesFile.getPathDir(`${this.file}.file`)

    PropertiesFile.removeDir(pathDir)
    PropertiesFile.createDir(pathDir)

    this.makeServer()

    return this
  }

  /**
   * screenshot trigger listener.
   *
   * Слушатель триггера для создания скриншота.
   * @returns capture success status / статус успешного захвата
   */
  protected readonly listener = async (): Promise<boolean> => {
    if (
      this.url
      && !this.isReading
    ) {
      this.isReading = true

      console.info('URL', this.url)

      const browser = new BrowserItem(this.url, {
        width: 1080,
        height: 1024 * 12,
        quality: 60
      })
      await browser.screenshot(this.file)

      PropertiesFile.writeGzip(
        `${this.file}-code.html.gz`,
        await browser.getBody()
      )
      PropertiesFile.writeGzip(
        `${this.file}-styles.css.gz`,
        await browser.getStyles()
      )

      await this.getDescription().make()

      return true
    }

    return false
  }

  /**
   * spawns development server.
   *
   * Запускает сервер разработки.
   * @returns this instance / этот экземпляр
   */
  protected makeServer(): this {
    const server = spawn(
      'npm',
      ['run', 'dev'],
      {
        shell: true,
        stdio: 'pipe'
      }
    )

    server.stdout?.on('data', (data) => {
      console.log('Server', 'start')

      const dataString = data.toString()
      this.makeUrl(dataString)

      if (this.url) {
        console.info('Server', 'init')

        this.listener()
          .then((success: boolean) => {
            if (success) {
              server.kill()

              console.info('Server', 'kill')
              process.exit(0)
            }
          })
      }
    })

    server.stderr?.on('data', (data) => {
      console.error(`Server Error: ${data.toString()}`)
    })

    return this
  }

  /**
   * extracts server url from console output.
   *
   * Извлекает URL сервера из консольного вывода.
   * @param data command output / вывод команды
   * @returns this instance / этот экземпляр
   */
  makeUrl(data: string): this {
    const match = data.match(/(https?:\/\/localhost\S+)/)

    if (match) {
      this.url = match[1]
    }

    return this
  }
}
