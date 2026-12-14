import type { FilePart, ModelMessage, TextPart } from 'ai'
import { AiConfig } from './AiConfig'
import { AiContents } from './AiContents'
import { AiFiles } from './AiFiles'
import { AiImages } from './AiImages'
import { AiLogger } from './AiLogger'
import { AiModel } from './AiModel'
import { AiPrompt } from './AiPrompt'
import { AiRunner } from './AiRunner'
import { AiTools } from './AiTools'
import type {
  AiBaseConfigOptions,
  AiGenerateResult,
  AiToolCallParams,
  AiTotalUsage
} from '../../types/aiTypes'

/**
 * Abstract base AI client orchestrating shared managers (`AiConfig`, `AiLogger`, `AiModel`, `AiRunner`,
 * `AiTools`, `AiPrompt`, `AiImages`, `AiFiles`, `AiContents`) and common user-message assembly logic.
 * Extended by stateless (`Ai`) and stateful multi-turn (`AiChat`) clients.
 *
 * Абстрактный базовый AI-клиент, объединяющий общие менеджеры (`AiConfig`, `AiLogger`, `AiModel`, `AiRunner`,
 * `AiTools`, `AiPrompt`, `AiImages`, `AiFiles`, `AiContents`) и общую логику сборки пользовательских сообщений.
 * Расширяется клиентом одиночных запросов (`Ai`) и чат-клиентом с историей (`AiChat`).
 */
export abstract class AiBase {
  /** Client configuration manager / Менеджер конфигурации клиента */
  protected readonly config: AiConfig

  /** Client diagnostic logger (lazily initialized) / Логгер диагностики клиента (ленивая инициализация) */
  protected logger?: AiLogger

  /** Client language model manager (lazily initialized) / Менеджер языковой модели клиента (ленивая инициализация) */
  protected model?: AiModel

  /** Client generation runner (lazily initialized) / Исполнитель генерации клиента (ленивая инициализация) */
  protected runner?: AiRunner

  /** Client tools and multi-step loop manager (lazily initialized) / Менеджер инструментов и цикла шагов клиента (ленивая инициализация) */
  protected tools?: AiTools

  /** Client image attachments manager (lazily initialized) / Менеджер изображений клиента (ленивая инициализация) */
  protected images?: AiImages

  /** Client file attachments manager (lazily initialized) / Менеджер файлов клиента (ленивая инициализация) */
  protected files?: AiFiles

  /** Client system prompt manager (lazily initialized) / Менеджер системного prompt клиента (ленивая инициализация) */
  protected prompt?: AiPrompt

  /** Client text contents manager (lazily initialized) / Менеджер текстового содержимого клиента (ленивая инициализация) */
  protected contents?: AiContents

  /**
   * Constructor initializes configuration manager and optional initial tool definitions.
   *
   * Конструктор инициализирует менеджер конфигурации и опциональные начальные настройки инструментов.
   * @param config configuration options / опции конфигурации
   */
  constructor(config: AiBaseConfigOptions = {}) {
    const { tools, toolChoice, stopWhen, ...baseConfig } = config
    this.config = new AiConfig(baseConfig, resetClient => this.model?.invalidate(resetClient))

    if (tools !== undefined || stopWhen !== undefined || toolChoice !== undefined) {
      this.tools = new AiTools(tools, stopWhen, toolChoice)
    }
  }

  /**
   * Returns the `AiConfig` manager instance for reading and updating client configuration.
   *
   * Возвращает экземпляр менеджера конфигурации `AiConfig` для чтения и обновления настроек клиента.
   * @returns configuration manager instance / экземпляр менеджера конфигурации
   */
  getConfig(): AiConfig {
    return this.config
  }

  /**
   * Returns the `AiContents` manager instance for reading, adding, and resetting text contents.
   *
   * Возвращает экземпляр менеджера содержимого `AiContents` для чтения, добавления и очистки содержимого.
   * @returns contents manager instance / экземпляр менеджера содержимого
   */
  getContents(): AiContents {
    if (!this.contents) {
      this.contents = new AiContents()
    }

    return this.contents
  }

  /**
   * Returns the `AiFiles` manager instance for reading, adding, and resetting file attachments.
   *
   * Возвращает экземпляр менеджера файлов `AiFiles` для чтения, добавления и очистки файлов.
   * @returns file attachments manager instance / экземпляр менеджера файлов
   */
  getFiles(): AiFiles {
    if (!this.files) {
      this.files = new AiFiles()
    }

    return this.files
  }

  /**
   * Returns the `AiImages` manager instance for reading, adding, and resetting image attachments.
   *
   * Возвращает экземпляр менеджера изображений `AiImages` для чтения, добавления и очистки изображений.
   * @returns image attachments manager instance / экземпляр менеджера изображений
   */
  getImages(): AiImages {
    if (!this.images) {
      this.images = new AiImages(this.config)
    }

    return this.images
  }

  /**
   * Returns a defensive snapshot of the most recent generation or stream result (`status`, `text`, `usage`, `finishReason`, `error`), if any.
   *
   * Возвращает защитную копию результата последнего запроса или потока (`status`, `text`, `usage`, `finishReason`, `error`), если он выполнялся.
   * @returns last generation result or undefined / результат последней генерации или undefined
   */
  getLastResult(): AiGenerateResult<unknown> | undefined {
    return this.runner?.getLastResult()
  }

  /**
   * Returns the `AiLogger` manager instance for diagnostic logging.
   *
   * Возвращает экземпляр логгера `AiLogger` для диагностического логирования.
   * @returns logger instance / экземпляр логгера
   */
  getLogger(): AiLogger {
    if (!this.logger) {
      this.logger = new AiLogger(this.config)
    }

    return this.logger
  }

  /**
   * Returns the `AiModel` manager instance for language model resolution and caching.
   *
   * Возвращает экземпляр менеджера модели `AiModel` для инициализации и кэширования языковой модели.
   * @returns model manager instance / экземпляр менеджера модели
   */
  getModel(): AiModel {
    if (!this.model) {
      this.model = new AiModel(this.config, this.getLogger())
    }

    return this.model
  }

  /**
   * Returns the `AiPrompt` manager instance for reading, adding, and resetting system prompt text.
   *
   * Возвращает экземпляр менеджера prompt `AiPrompt` для чтения, добавления и очистки системного prompt.
   * @returns prompt manager instance / экземпляр менеджера prompt
   */
  getPrompt(): AiPrompt {
    if (!this.prompt) {
      this.prompt = new AiPrompt()
    }

    return this.prompt
  }

  /**
   * Returns the `AiRunner` instance responsible for executing `generateText()` and `streamText()`.
   *
   * Возвращает экземпляр `AiRunner`, отвечающий за выполнение `generateText()` и `streamText()`.
   * @returns generation runner instance / экземпляр исполнителя генерации
   */
  getRunner(): AiRunner {
    if (!this.runner) {
      this.runner = new AiRunner(
        this.config,
        this.getModel(),
        this.getLogger()
      )
    }

    return this.runner
  }

  /**
   * Returns the `AiTools` manager instance for registering tools, `toolChoice`, and `stopWhen` conditions.
   *
   * Возвращает экземпляр менеджера инструментов `AiTools` для регистрации инструментов, `toolChoice` и условий `stopWhen`.
   * @returns tools manager instance / экземпляр менеджера инструментов
   */
  getTools(): AiTools {
    if (!this.tools) {
      this.tools = new AiTools()
    }

    return this.tools
  }

  /**
   * Returns cumulative token usage statistics accumulated across completed requests on this client.
   *
   * Возвращает суммарную статистику расхода токенов по всем завершённым запросам данного клиента.
   * @returns cumulative token usage / суммарная статистика токенов
   */
  getTotalUsage(): AiTotalUsage {
    if (!this.runner) {
      return {
        inputTokens: 0,
        outputTokens: 0,
        totalTokens: 0,
        requests: 0
      }
    }

    return this.runner.getTotalUsage()
  }

  /**
   * Clears all accumulated prompt, images, files, and contents.
   *
   * Очищает накопленные prompt, изображения, файлы и содержимое.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.prompt?.reset()
    this.resetInput()

    return this
  }

  /**
   * Resets cumulative token usage statistics to zero.
   *
   * Сбрасывает суммарную статистику расхода токенов в ноль.
   * @returns current instance / текущий экземпляр
   */
  resetTotalUsage(): this {
    this.runner?.resetTotalUsage()

    return this
  }

  /**
   * Combines persistent prompt prefix with provided contents.
   *
   * Объединяет постоянный префикс prompt с переданным содержимым.
   * @param contents input contents / входное содержимое
   * @returns combined prompt content / объединенное содержимое prompt
   */
  protected getMainContents(contents: string = ''): string {
    return `${this.prompt?.get() ?? ''}\n${contents}`
  }

  /**
   * Returns resolved tool execution parameters when `AiTools` is configured, or `undefined` when empty.
   *
   * Возвращает параметры вызова инструментов, если `AiTools` настроен, либо `undefined`, если инструменты не заданы.
   * @returns tool execution parameters or undefined / параметры вызова инструментов или undefined
   */
  protected getToolParams(): AiToolCallParams | undefined {
    if (!this.tools) {
      return undefined
    }

    const toolParameters = this.tools.toCallParams()
    return Object.keys(toolParameters).length > 0 ? toolParameters : undefined
  }

  /**
   * Clears accumulated per-request input attachments (`images`, `files`, and `contents`) without touching `prompt` or `tools`.
   *
   * Очищает накопленные вложения запроса (`images`, `files` и `contents`), не затрагивая системный `prompt` и `tools`.
   * @returns current instance / текущий экземпляр
   */
  protected resetInput(): this {
    this.images?.reset()
    this.files?.reset()
    this.contents?.reset()

    return this
  }

  /**
   * Compresses accumulated images in place when `AiImages` is initialized and compression is enabled in `AiConfig`.
   *
   * Сжимает накопленные изображения, если `AiImages` инициализирован и сжатие включено в `AiConfig`.
   */
  protected async compressImages(): Promise<void> {
    if (this.images && this.config.isCompress()) {
      await this.images.compress()
    }
  }

  /**
   * Builds a Vercel AI SDK user `ModelMessage` combining accumulated images, files, static contents, and dynamic input.
   *
   * Собирает пользовательское сообщение `ModelMessage` Vercel AI SDK из накопленных изображений, файлов, статического контента и динамического ввода.
   * @param contents dynamic user input / динамический ввод пользователя
   * @returns user model message / сообщение пользователя модели
   */
  protected createUserMessage(contents: string = ''): ModelMessage {
    const parts: Array<FilePart | TextPart> = [
      ...(this.images?.toParts() ?? []),
      ...(this.files?.toParts() ?? []),
      ...(this.contents?.toParts() ?? [])
    ]

    if (contents.length > 0 || parts.length === 0) {
      parts.push({ type: 'text', text: contents })
    }

    return {
      role: 'user',
      content: parts
    }
  }
}
