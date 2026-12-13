import { sleep } from '@dxtmisha/functional-basic'
import {
  generateText,
  streamText,
  type LanguageModel,
  type ModelMessage
} from 'ai'
import { AiConfig } from './Ai/AiConfig'
import { AiContents } from './Ai/AiContents'
import { AiFiles } from './Ai/AiFiles'
import { AiImages } from './Ai/AiImages'
import { AiLogger } from './Ai/AiLogger'
import { AiModel } from './Ai/AiModel'
import { AiPrompt } from './Ai/AiPrompt'
import type { AiConfigOptions } from '../types/aiTypes'

/**
 * Concrete AI client class powered by the `ai` (Vercel AI SDK) library, `AiConfig`, and `AiProviders`.
 * Handles prompt, image, and content accumulation, lazy provider wrapper initialization,
 * retry with exponential backoff, and text/streaming generation.
 *
 * Конкретный класс AI-клиента на базе библиотеки `ai` (Vercel AI SDK), `AiConfig` и реестра `AiProviders`.
 * Обеспечивает накопление prompt, изображений и контента, ленивую инициализацию обёртки провайдера,
 * повторные попытки с экспоненциальной задержкой и генерацию (обычную и потоковую).
 */
export class Ai {
  /** Client configuration manager / Менеджер конфигурации клиента */
  protected readonly config: AiConfig

  /** Client diagnostic logger (lazily initialized) / Логгер диагностики клиента (ленивая инициализация) */
  protected logger?: AiLogger

  /** Client language model manager (lazily initialized) / Менеджер языковой модели клиента (ленивая инициализация) */
  protected model?: AiModel

  /** Client image attachments manager (lazily initialized) / Менеджер изображений клиента (ленивая инициализация) */
  protected images?: AiImages

  /** Client file attachments manager (lazily initialized) / Менеджер файлов клиента (ленивая инициализация) */
  protected files?: AiFiles

  /** Client system prompt manager (lazily initialized) / Менеджер системного prompt клиента (ленивая инициализация) */
  protected prompt?: AiPrompt

  /** Client text contents manager (lazily initialized) / Менеджер текстового содержимого клиента (ленивая инициализация) */
  protected contents?: AiContents

  /**
   * Constructor initializes configuration manager with initial options.
   *
   * Конструктор инициализирует менеджер конфигурации начальными опциями.
   * @param config configuration options / опции конфигурации
   */
  constructor(config: AiConfigOptions = {}) {
    this.config = new AiConfig(config, resetClient => this.model?.invalidate(resetClient))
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
   * Clears all accumulated prompt, images, files, and contents.
   *
   * Очищает накопленные prompt, изображения, файлы и содержимое.
   * @returns current instance / текущий экземпляр
   */
  reset(): this {
    this.prompt?.reset()
    this.images?.reset()
    this.files?.reset()
    this.contents?.reset()

    return this
  }

  /**
   * Generates AI response using active model, accumulated context, and Vercel AI SDK `generateText()`.
   * Supports retry with exponential delay and configurable error handling.
   *
   * Генерирует отклик ИИ, используя активную модель, собранный контекст и `generateText()` из Vercel AI SDK.
   * Поддерживает повторные попытки с экспоненциальной задержкой и настраиваемой обработкой ошибок.
   * @param contents input contents for generation / входное содержимое для генерации
   * @param exitOnError whether to terminate the process on unrecoverable failure / завершать ли процесс при неустранимой ошибке
   * @returns generated response text / сгенерированный текст ответа
   */
  async generate(
    contents: string,
    exitOnError: boolean = true
  ): Promise<string> {
    const model = await this.getModel().ensure()

    if (model) {
      if (
        this.images
        && this.config.isCompress()
      ) {
        await this.images.compress()
      }

      const totalAttempts = 1 + this.config.getMaxRetries()
      let delayMs = 1000

      for (let attempt = 1; attempt <= totalAttempts; attempt++) {
        this.getLogger().log(`Generating${totalAttempts > 1 ? ` (attempt ${attempt}/${totalAttempts})` : ''}`)

        try {
          const text = await this.response(model, contents)
          this.getLogger().log(`End (length: ${text.length})`)
          return text
        } catch (error) {
          this.getLogger().error(`Generation error (attempt ${attempt}/${totalAttempts}):`, error)

          if (attempt < totalAttempts) {
            this.getLogger().log(`Retrying in ${Math.round(delayMs)}ms...`)
            await sleep(delayMs)
            delayMs = Math.round(delayMs * 1.6)
          } else if (exitOnError && typeof process !== 'undefined' && typeof process.exit === 'function') {
            process.exit(1)
          }
        }
      }
    }

    return ''
  }

  /**
   * Streams generated text chunks incrementally via Vercel AI SDK `streamText()`.
   *
   * Потоково возвращает фрагменты сгенерированного текста через `streamText()` из Vercel AI SDK.
   * @param contents input contents for generation / входное содержимое для генерации
   * @returns async generator yielding text chunks / асинхронный генератор текстовых фрагментов
   */
  async* generateStream(contents: string): AsyncGenerator<string> {
    const model = await this.getModel().ensure()

    if (!model) {
      return
    }

    if (this.images && this.config.isCompress()) {
      await this.images.compress()
    }

    const system = this.prompt?.toSystem()
    const result = streamText({
      ...(this.config.getOptions()),
      model,
      ...(system ? { system } : {}),
      messages: this.toMessages(contents)
    })

    for await (const chunk of result.textStream) {
      if (chunk) {
        yield chunk
      }
    }
  }

  /**
   * Combines persistent prompt prefix with provided contents.
   *
   * Объединяет постоянный префикс prompt с переданным содержимым.
   * @param contents input contents / входное содержимое
   * @returns combined prompt content / объединенное содержимое prompt
   */
  protected getMainContents(contents: string): string {
    return `${this.prompt?.get() ?? ''}\n${contents}`
  }

  /**
   * Builds Vercel AI SDK `ModelMessage[]` combining accumulated images, files, static contents, and dynamic input.
   *
   * Собирает массив `ModelMessage[]` Vercel AI SDK из накопленных изображений, файлов, статического контента и динамического ввода.
   * @param contents dynamic user input / динамический ввод пользователя
   * @returns array of model messages / массив сообщений модели
   */
  protected toMessages(contents: string): ModelMessage[] {
    return [
      {
        role: 'user',
        content: [
          ...(this.images?.toParts() ?? []),
          ...(this.files?.toParts() ?? []),
          ...(this.contents?.toParts() ?? []),
          { type: 'text', text: contents }
        ]
      }
    ]
  }

  /**
   * Executes model generation via Vercel AI SDK `generateText()` and returns the generated text.
   *
   * Выполняет генерацию через `generateText()` Vercel AI SDK и возвращает сгенерированный текст.
   * @param _model active model id / идентификатор активной модели
   * @param contents dynamic contents / динамическое содержимое
   * @returns generated response string / сгенерированная строка ответа
   */
  protected async response(
    model: LanguageModel,
    contents: string
  ): Promise<string> {
    const system = this.prompt?.toSystem()
    const result = await generateText({
      ...(this.config.getOptions()),
      model,
      ...(system ? { system } : {}),
      messages: this.toMessages(contents)
    })

    return result.text
  }
}
