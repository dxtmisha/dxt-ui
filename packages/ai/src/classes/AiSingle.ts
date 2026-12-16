import type { ModelMessage } from 'ai'
import { AiBase } from './Ai/AiBase'
import { toAiOutput } from '../functions/toAiOutput'
import type { AiGenerateResult, AiObjectSchema, AiStreamEvent } from '../types/aiTypes'

/**
 * Concrete stateless AI client class powered by the `ai` (Vercel AI SDK) library, `AiConfig`, and `AiProviders`.
 * Extends `AiBase` for single-request text, structured-object, tool-calling, and streaming generation
 * with native Vercel AI SDK `maxRetries` and `timeout` forwarding.
 *
 * Конкретный класс AI-клиента для одиночных запросов на базе `ai` (Vercel AI SDK), `AiConfig` и `AiProviders`.
 * Расширяет `AiBase` для непотоковой, структурированной (JSON по схеме), инструментальной и потоковой генерации
 * с нативным пробросом `maxRetries` и `timeout` в Vercel AI SDK.
 */
export class AiSingle extends AiBase {
  /**
   * Generates AI response text using active model, accumulated context, and Vercel AI SDK `generateText()`.
   * Forwards `maxRetries` and `timeoutMs` natively to Vercel AI SDK, and supports abort signals and configurable error handling.
   *
   * Генерирует текстовый отклик ИИ, используя активную модель, собранный контекст и `generateText()` из Vercel AI SDK.
   * Нативно пробрасывает `maxRetries` и `timeoutMs` в Vercel AI SDK, поддерживает сигнал отмены и настраиваемую обработку ошибок.
   * @param contents input contents for generation (optional when context/attachments are pre-populated) / входное содержимое для генерации (опционально при заполненном контексте/вложениях)
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `true`) / завершать ли процесс при неустранимой ошибке (по умолчанию `true`)
   * @param abortSignal optional abort signal cancelling generation / опциональный сигнал отмены генерации
   * @returns generated response text / сгенерированный текст ответа
   */
  async generate(
    contents: string = '',
    exitOnError: boolean = true,
    abortSignal?: AbortSignal
  ): Promise<string> {
    const result = await this.generateResult(contents, exitOnError, abortSignal)
    return result.text
  }

  /**
   * Streams typed generation events (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`)
   * via Vercel AI SDK `streamText()`.
   *
   * Потоково возвращает типизированные события генерации (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`)
   * через `streamText()` из Vercel AI SDK.
   * @param contents input contents for generation (optional when context/attachments are pre-populated) / входное содержимое для генерации (опционально при заполненном контексте/вложениях)
   * @param abortSignal optional abort signal cancelling streaming / опциональный сигнал отмены потоковой генерации
   * @returns async generator yielding typed stream events / асинхронный генератор типизированных событий потока
   */
  async* generateFullStream(
    contents: string = '',
    abortSignal?: AbortSignal
  ): AsyncGenerator<AiStreamEvent> {
    yield* this.getRunner().generateFullStream(
      () => this.toMessages(contents),
      {
        system: this.prompt?.toSystem(),
        tools: this.getToolParams(),
        abortSignal,
        onBeforeRequest: () => this.compressImages()
      }
    )
  }

  /**
   * Generates a schema-validated structured object via Vercel AI SDK `Output.object()` and returns the parsed object
   * (or `undefined` when aborted, unconfigured, or failed).
   *
   * Генерирует валидированный по схеме JSON-объект через `Output.object()` Vercel AI SDK и возвращает распарсенный объект
   * (или `undefined` при отмене, отсутствии провайдера или ошибке).
   * @param schema target validation schema (Zod, Standard Schema, AI SDK `Schema`, `JSONSchema7`, or `AiSchemaOptions`) / целевая схема ответа (Zod, Standard Schema, `Schema` AI SDK, `JSONSchema7` или `AiSchemaOptions`)
   * @param contents input contents for generation (optional when context/attachments are pre-populated) / входное содержимое для генерации (опционально при заполненном контексте/вложениях)
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке (по умолчанию `false`)
   * @param abortSignal optional abort signal cancelling generation / опциональный сигнал отмены генерации
   * @returns parsed structured object or undefined / распарсенный объект по схеме или undefined
   */
  async generateObject<TOutput = Record<string, unknown>>(
    schema: AiObjectSchema<TOutput>,
    contents: string = '',
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<TOutput | undefined> {
    const result = await this.generateObjectResult<TOutput>(
      schema,
      contents,
      exitOnError,
      abortSignal
    )
    return result.output
  }

  /**
   * Generates a schema-validated structured object and returns the full `AiGenerateResult<TOutput>`
   * containing `status`, `output`, raw `text`, `usage`, `finishReason`, tool calls, and `error`.
   *
   * Генерирует валидированный по схеме объект и возвращает полный результат `AiGenerateResult<TOutput>`,
   * включающий `status`, `output`, сырой `text`, `usage`, `finishReason`, вызовы инструментов и `error`.
   * @param schema target validation schema (Zod, Standard Schema, AI SDK `Schema`, `JSONSchema7`, or `AiSchemaOptions`) / целевая схема ответа (Zod, Standard Schema, `Schema` AI SDK, `JSONSchema7` или `AiSchemaOptions`)
   * @param contents input contents for generation (optional when context/attachments are pre-populated) / входное содержимое для генерации (опционально при заполненном контексте/вложениях)
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке (по умолчанию `false`)
   * @param abortSignal optional abort signal cancelling generation / опциональный сигнал отмены генерации
   * @returns full structured generation result / полный структурированный результат генерации
   */
  async generateObjectResult<TOutput = Record<string, unknown>>(
    schema: AiObjectSchema<TOutput>,
    contents: string = '',
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<AiGenerateResult<TOutput>> {
    return this.getRunner().generate<TOutput>(
      () => this.toMessages(contents),
      {
        system: this.prompt?.toSystem(),
        tools: this.getToolParams(),
        output: toAiOutput<TOutput>(schema),
        exitOnError,
        abortSignal,
        onBeforeRequest: () => this.compressImages()
      }
    )
  }

  /**
   * Executes single-request AI generation and returns the full `AiGenerateResult` object
   * containing `status`, `text`, `usage`, `finishReason`, tool execution metadata, and `error`.
   *
   * Выполняет одиночный запрос генерации ИИ и возвращает полный объект `AiGenerateResult`,
   * содержащий `status`, `text`, `usage`, `finishReason`, метаданные вызова инструментов и `error`.
   * @param contents input contents for generation (optional when context/attachments are pre-populated) / входное содержимое для генерации (опционально при заполненном контексте/вложениях)
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке (по умолчанию `false`)
   * @param abortSignal optional abort signal cancelling generation / опциональный сигнал отмены генерации
   * @returns full generation result / полный результат генерации
   */
  async generateResult(
    contents: string = '',
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<AiGenerateResult> {
    return this.getRunner().generate(
      () => this.toMessages(contents),
      {
        system: this.prompt?.toSystem(),
        tools: this.getToolParams(),
        exitOnError,
        abortSignal,
        onBeforeRequest: () => this.compressImages()
      }
    )
  }

  /**
   * Streams generated text chunks incrementally via Vercel AI SDK `streamText()`.
   *
   * Потоково возвращает фрагменты сгенерированного текста через `streamText()` из Vercel AI SDK.
   * @param contents input contents for generation (optional when context/attachments are pre-populated) / входное содержимое для генерации (опционально при заполненном контексте/вложениях)
   * @param abortSignal optional abort signal cancelling streaming / опциональный сигнал отмены потоковой генерации
   * @returns async generator yielding text chunks / асинхронный генератор текстовых фрагментов
   */
  async* generateStream(
    contents: string = '',
    abortSignal?: AbortSignal
  ): AsyncGenerator<string> {
    yield* this.getRunner().generateStream(
      () => this.toMessages(contents),
      {
        system: this.prompt?.toSystem(),
        tools: this.getToolParams(),
        abortSignal,
        onBeforeRequest: () => this.compressImages()
      }
    )
  }

  /**
   * Builds Vercel AI SDK `ModelMessage[]` containing a single user message with accumulated attachments and input.
   *
   * Собирает массив `ModelMessage[]` Vercel AI SDK с одним сообщением пользователя из накопленных вложений и ввода.
   * @param contents dynamic user input / динамический ввод пользователя
   * @returns array of model messages / массив сообщений модели
   */
  protected toMessages(contents: string = ''): ModelMessage[] {
    return [this.createUserMessage(contents)]
  }
}
