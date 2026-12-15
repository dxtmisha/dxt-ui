import { isFunction, isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import { AiStreamWriter } from './Ai/AiStreamWriter'
import { AiEndpointParser } from './AiEndpoint/AiEndpointParser'
import {
  AI_SUPPORTED_HTTP_URLS,
  type AiCliCallOptions,
  type AiCliGenerateResult,
  type AiCliLanguageModel,
  type AiCliStreamPart,
  type AiCliStreamResult
} from '../types/aiCliTypes'
import type {
  AiConfigOptions,
  AiEndpointOptions,
  AiEndpointRequestPayload,
  AiEndpointStreamChunk,
  AiProviderFactory
} from '../types/aiTypes'

/** Forbidden header keys ignored to prevent prototype pollution / Запрещённые ключи заголовков для защиты от prototype pollution */
const FORBIDDEN_HEADER_KEYS = /* #__PURE__ */ new Set([
  '__proto__',
  'constructor',
  'prototype'
])

/**
 * Browser-safe and SSR-safe HTTP/SSE backend proxy provider implementing the Vercel AI SDK v4 `LanguageModel` contract.
 * Routes `generateText()` (JSON) and `streamText()` (SSE / chunked text / JSON fallback) through a custom application backend endpoint
 * (such as `/api/chat`) so provider API keys and private prompts never leak into browser bundles.
 *
 * Безопасный для браузера и SSR HTTP/SSE прокси-провайдер, реализующий контракт `LanguageModel` Vercel AI SDK v4.
 * Направляет `generateText()` (JSON) и `streamText()` (SSE / потоковый текст / JSON-резерв) через собственный бэкенд-эндпоинт
 * (например, `/api/chat`), чтобы API-ключи провайдеров и закрытые промпты не попадали в клиентский бандл.
 */
export class AiEndpoint {
  /** Merged endpoint configuration options / Объединённые параметры конфигурации эндпоинта */
  protected readonly options: AiEndpointOptions

  /** Response and SSE chunk parser instance / Экземпляр парсера ответов и SSE-событий */
  protected parser?: AiEndpointParser

  /**
   * Constructor initializes endpoint configuration from `AiConfigOptions` and optional `AiEndpointOptions`.
   *
   * Конструктор инициализирует конфигурацию эндпоинта из `AiConfigOptions` и опциональных `AiEndpointOptions`.
   * @param config client configuration and endpoint overrides / конфигурация клиента и параметры эндпоинта
   */
  constructor(config: AiConfigOptions & AiEndpointOptions = {}) {
    const providerEndpointOptions = isObjectNotArray(config.options?.providerOptions?.endpoint)
      ? config.options.providerOptions.endpoint as AiEndpointOptions
      : {}

    const mergedHeaders = this.mergeHeaders(
      config.headers,
      providerEndpointOptions.headers
    )

    const endpoint = config.endpoint
      ?? providerEndpointOptions.endpoint
      ?? config.baseURL
      ?? ''

    const method = config.method ?? providerEndpointOptions.method
    const credentials = config.credentials ?? providerEndpointOptions.credentials
    const customFetch = config.fetch ?? providerEndpointOptions.fetch
    const buildBody = config.buildBody ?? providerEndpointOptions.buildBody
    const parseResponse = config.parseResponse ?? providerEndpointOptions.parseResponse
    const parseSseEvent = config.parseSseEvent ?? providerEndpointOptions.parseSseEvent

    this.options = {
      endpoint,
      headers: mergedHeaders,
      ...(method !== undefined ? { method } : {}),
      ...(credentials !== undefined ? { credentials } : {}),
      ...(customFetch !== undefined ? { fetch: customFetch } : {}),
      ...(buildBody !== undefined ? { buildBody } : {}),
      ...(parseResponse !== undefined ? { parseResponse } : {}),
      ...(parseSseEvent !== undefined ? { parseSseEvent } : {})
    }
  }

  /**
   * Lazily initializes and returns the `AiEndpointParser` instance.
   *
   * Лениво инициализирует и возвращает экземпляр парсера `AiEndpointParser`.
   * @returns endpoint parser instance / экземпляр парсера эндпоинта
   */
  getParser(): AiEndpointParser {
    if (!this.parser) {
      this.parser = new AiEndpointParser(this.options)
    }

    return this.parser
  }

  /**
   * Returns a Vercel AI SDK provider factory creating `LanguageModel` instances bound to this endpoint.
   *
   * Возвращает фабрику провайдера Vercel AI SDK, создающую экземпляры `LanguageModel` для данного эндпоинта.
   * @returns endpoint provider factory / фабрика провайдера эндпоинта
   */
  createFactory(): AiProviderFactory {
    return (modelId: string): AiCliLanguageModel => this.createModel(modelId)
  }

  /**
   * Creates a Vercel AI SDK v4 compatible `LanguageModel` bound to the specified model identifier.
   *
   * Создаёт совместимую с Vercel AI SDK v4 модель `LanguageModel`, привязанную к указанному идентификатору модели.
   * @param modelId model identifier (optional; defaults to `'default'`) / идентификатор модели (по умолчанию `'default'`)
   * @returns language model instance / экземпляр языковой модели
   */
  createModel(modelId: string = ''): AiCliLanguageModel {
    const resolvedModelId = (isString(modelId) ? modelId.trim() : '') || 'default'

    return {
      specificationVersion: 'v4',
      provider: 'endpoint',
      modelId: resolvedModelId,
      supportedUrls: AI_SUPPORTED_HTTP_URLS,
      doGenerate: (callOptions: AiCliCallOptions): Promise<AiCliGenerateResult> =>
        this.executeGenerate(resolvedModelId, callOptions),
      doStream: (callOptions: AiCliCallOptions): Promise<AiCliStreamResult> =>
        this.executeStream(resolvedModelId, callOptions)
    }
  }

  /**
   * Checks whether a `Content-Type` header indicates a JSON response (case-insensitive, including `+json` subtypes).
   *
   * Проверяет, указывает ли заголовок `Content-Type` на JSON-ответ (без учёта регистра, включая подтипы `+json`).
   * @param contentType raw `Content-Type` header value / сырое значение заголовка `Content-Type`
   * @returns true if JSON content type / true, если тип содержимого — JSON
   */
  protected isJsonContentType(contentType: string): boolean {
    const normalized = contentType.toLowerCase()
    return normalized.includes('application/json') || normalized.includes('+json')
  }

  /**
   * Checks whether a `Content-Type` header indicates a Server-Sent Events stream (case-insensitive).
   *
   * Проверяет, указывает ли заголовок `Content-Type` на поток Server-Sent Events (без учёта регистра).
   * @param contentType raw `Content-Type` header value / сырое значение заголовка `Content-Type`
   * @returns true if SSE content type / true, если тип содержимого — SSE
   */
  protected isSseContentType(contentType: string): boolean {
    return contentType.toLowerCase().includes('text/event-stream')
  }

  /**
   * Builds the request payload forwarded to the backend endpoint.
   *
   * Формирует тело запроса, отправляемое на бэкенд-эндпоинт.
   * @param modelId resolved model identifier / идентификатор модели
   * @param stream whether streaming response is requested / запрошен ли потоковый ответ
   * @param callOptions Vercel AI SDK call options / параметры вызова Vercel AI SDK
   * @returns serialized request payload / сериализованное тело запроса
   */
  protected buildRequestBody(
    modelId: string,
    stream: boolean,
    callOptions: AiCliCallOptions
  ): unknown {
    const { prompt, abortSignal: _abortSignal, headers: _headers, ...restOptions } = callOptions
    const definedOptions: Record<string, unknown> = {}

    for (const [key, value] of Object.entries(restOptions)) {
      if (value !== undefined) {
        definedOptions[key] = value
      }
    }

    const payload: AiEndpointRequestPayload = {
      model: modelId,
      stream,
      prompt: prompt as unknown[],
      ...(Object.keys(definedOptions).length > 0 ? { options: definedOptions } : {})
    }

    if (isFunction(this.options.buildBody)) {
      return this.options.buildBody(payload)
    }

    return payload
  }

  /**
   * Writes a parsed endpoint chunk into the `AiStreamWriter`.
   *
   * Записывает распарсенный фрагмент эндпоинта в `AiStreamWriter`.
   * @param writer stream writer instance / экземпляр писателя потока
   * @param chunk parsed stream chunk / распарсенный фрагмент потока
   */
  protected emitStreamChunk(
    writer: AiStreamWriter,
    chunk: AiEndpointStreamChunk
  ): void {
    if (writer.isClosed() || writer.isFinished()) {
      return
    }

    if (chunk.type === 'reasoning') {
      writer.reasoning(chunk.text)
      return
    }

    if (chunk.type === 'text') {
      writer.text(chunk.text)
      return
    }

    if (chunk.type === 'error') {
      writer.error(chunk.error)
      return
    }

    if (chunk.type === 'finish') {
      writer.finish(
        { unified: chunk.finishReason ?? 'stop', raw: chunk.finishReason },
        this.getParser().toSdkUsage(chunk.usage)
      )
    }
  }

  /**
   * Executes a non-streaming HTTP request to the configured backend endpoint and parses the JSON or text response.
   *
   * Выполняет непотоковый HTTP-запрос к настроенному бэкенд-эндпоинту и парсит JSON- или текстовый ответ.
   * @param modelId resolved model identifier / идентификатор модели
   * @param callOptions Vercel AI SDK call options / параметры вызова Vercel AI SDK
   * @returns Vercel AI SDK v4 generation result / результат генерации Vercel AI SDK v4
   */
  protected async executeGenerate(
    modelId: string,
    callOptions: AiCliCallOptions
  ): Promise<AiCliGenerateResult> {
    const response = await this.performFetch(modelId, false, callOptions)
    const contentType = response.headers.get('content-type') ?? ''
    const rawData: unknown = this.isJsonContentType(contentType)
      ? await response.json()
      : await response.text()

    const parser = this.getParser()
    const parsed = parser.parseGeneratePayload(rawData)
    const content: AiCliGenerateResult['content'] = []

    if (parsed.reasoning && parsed.reasoning.length > 0) {
      content.push({ type: 'reasoning', text: parsed.reasoning })
    }

    if (parsed.text.length > 0) {
      content.push({ type: 'text', text: parsed.text })
    }

    return {
      content,
      finishReason: {
        unified: parsed.finishReason ?? 'stop',
        raw: parsed.finishReason
      },
      usage: parser.toSdkUsage(parsed.usage),
      response: {
        modelId,
        timestamp: new Date()
      },
      warnings: []
    }
  }

  /**
   * Executes a streaming HTTP/SSE request to the configured backend endpoint and returns a Vercel AI SDK v4 stream.
   *
   * Выполняет потоковый HTTP/SSE-запрос к настроенному бэкенд-эндпоинту и возвращает поток Vercel AI SDK v4.
   * @param modelId resolved model identifier / идентификатор модели
   * @param callOptions Vercel AI SDK call options / параметры вызова Vercel AI SDK
   * @returns Vercel AI SDK v4 stream result / результат потока Vercel AI SDK v4
   */
  protected async executeStream(
    modelId: string,
    callOptions: AiCliCallOptions
  ): Promise<AiCliStreamResult> {
    const response = await this.performFetch(modelId, true, callOptions)
    const contentType = response.headers.get('content-type') ?? ''
    const parser = this.getParser()

    if (this.isJsonContentType(contentType)) {
      const parsed = parser.parseGeneratePayload(await response.json())
      const stream = new ReadableStream<AiCliStreamPart>({
        start: (controller) => {
          const writer = new AiStreamWriter(controller)
          writer.start()

          if (parsed.reasoning && parsed.reasoning.length > 0) {
            writer.reasoning(parsed.reasoning)
          }

          if (parsed.text.length > 0) {
            writer.text(parsed.text)
          }

          writer.finish(
            { unified: parsed.finishReason ?? 'stop', raw: parsed.finishReason },
            parser.toSdkUsage(parsed.usage),
            true
          )
        }
      })

      return { stream }
    }

    const isSse = this.isSseContentType(contentType)

    if (!response.body) {
      const fallbackText = await response.text()
      const stream = new ReadableStream<AiCliStreamPart>({
        start: (controller) => {
          const writer = new AiStreamWriter(controller)
          writer.start()

          if (isSse) {
            for (const frame of fallbackText.split(/\r?\n\r?\n/)) {
              if (writer.isFinished()) {
                break
              }

              if (frame.trim().length > 0) {
                const chunk = parser.parseSseFrame(frame)

                if (chunk) {
                  this.emitStreamChunk(writer, chunk)
                }
              }
            }
          } else {
            writer.text(fallbackText)
          }

          writer.finish(undefined, parser.toSdkUsage(), true)
        }
      })

      return { stream }
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder('utf-8')
    let sseBuffer = ''
    let writer: AiStreamWriter | undefined
    let cancelled = false

    const processSseFrame = (activeWriter: AiStreamWriter, frame: string): void => {
      if (cancelled || activeWriter.isClosed() || activeWriter.isFinished()) {
        return
      }

      const chunk = parser.parseSseFrame(frame)

      if (chunk) {
        this.emitStreamChunk(activeWriter, chunk)
      }
    }

    const stream = new ReadableStream<AiCliStreamPart>({
      start: async (controller) => {
        const activeWriter = new AiStreamWriter(controller)
        writer = activeWriter

        if (cancelled) {
          activeWriter.markClosed()
          reader.releaseLock()
          return
        }

        activeWriter.start()

        try {
          while (!cancelled && !activeWriter.isClosed()) {
            const { done, value } = await reader.read()

            if (done || cancelled || activeWriter.isClosed()) {
              break
            }

            const decoded = decoder.decode(value, { stream: true })

            if (!isSse) {
              activeWriter.text(decoded)
              continue
            }

            sseBuffer += decoded
            const frames = sseBuffer.split(/\r?\n\r?\n/)
            sseBuffer = frames.pop() ?? ''

            for (const frame of frames) {
              if (cancelled || activeWriter.isClosed() || activeWriter.isFinished()) {
                break
              }

              if (frame.trim().length > 0) {
                processSseFrame(activeWriter, frame)
              }
            }
          }

          if (cancelled || activeWriter.isClosed()) {
            return
          }

          const remaining = decoder.decode()
          if (remaining.length > 0) {
            if (isSse) {
              sseBuffer += remaining
            } else {
              activeWriter.text(remaining)
            }
          }

          if (isSse && sseBuffer.trim().length > 0) {
            processSseFrame(activeWriter, sseBuffer)
          }

          activeWriter.finish(undefined, parser.toSdkUsage(), true)
        } catch (error) {
          if (!cancelled && !activeWriter.isClosed()) {
            activeWriter.fail(error)
          }
        } finally {
          reader.releaseLock()
        }
      },
      cancel: async () => {
        cancelled = true
        writer?.markClosed()
        await reader.cancel().catch(() => {})
      }
    })

    return { stream }
  }

  /**
   * Merges multiple header records case-insensitively, stripping `undefined`, non-string, and forbidden prototype keys.
   *
   * Объединяет несколько словарей заголовков без учёта регистра, отбрасывая `undefined`, нестроковые и запрещённые ключи прототипа.
   * @param sources header records ordered from lowest to highest precedence / словари заголовков по возрастанию приоритета
   * @returns deduplicated string header map / очищенный словарь строковых заголовков без дубликатов
   */
  protected mergeHeaders(
    ...sources: Array<Record<string, string | undefined> | undefined>
  ): Record<string, string> {
    const merged: Record<string, string> = {}
    const keyByLower = new Map<string, string>()

    for (const source of sources) {
      if (!isObjectNotArray(source)) {
        continue
      }

      for (const [key, value] of Object.entries(source)) {
        if (!isString(value)) {
          continue
        }

        const lowerKey = key.toLowerCase()

        if (FORBIDDEN_HEADER_KEYS.has(lowerKey)) {
          continue
        }

        const existingKey = keyByLower.get(lowerKey)
        if (existingKey !== undefined && existingKey !== key) {
          delete merged[existingKey]
        }

        keyByLower.set(lowerKey, key)
        merged[key] = value
      }
    }

    return merged
  }

  /**
   * Strips undefined, non-string, and forbidden keys from call-level headers with case-insensitive deduplication.
   *
   * Удаляет неопределённые, нестроковые и запрещённые ключи из заголовков вызова с дедупликацией без учёта регистра.
   * @param headers raw call headers / сырые заголовки вызова
   * @returns clean string header map / очищенный словарь строковых заголовков
   */
  protected normalizeHeaders(headers: Record<string, string | undefined>): Record<string, string> {
    return this.mergeHeaders(headers)
  }

  /**
   * Executes the underlying `fetch` call with merged headers, credentials, and abort signal,
   * throwing a status-annotated error on non-2xx HTTP responses.
   *
   * Выполняет HTTP-запрос через `fetch` с объединёнными заголовками, credentials и сигналом отмены,
   * выбрасывая ошибку со `statusCode` при неуспешном HTTP-статусе.
   * @param modelId resolved model identifier / идентификатор модели
   * @param stream whether streaming response is requested / запрошен ли потоковый ответ
   * @param callOptions Vercel AI SDK call options / параметры вызова Vercel AI SDK
   * @returns successful HTTP response / успешный HTTP-ответ
   */
  protected async performFetch(
    modelId: string,
    stream: boolean,
    callOptions: AiCliCallOptions
  ): Promise<Response> {
    const endpoint = isString(this.options.endpoint) ? this.options.endpoint.trim() : ''

    if (!endpoint) {
      throw new Error('AiEndpoint requires a non-empty `endpoint` or `baseURL`.')
    }

    const fetchFunction = this.options.fetch ?? globalThis.fetch

    if (!isFunction(fetchFunction)) {
      throw new Error('Global `fetch` is unavailable; provide a custom `fetch` implementation in AiEndpointOptions.')
    }

    const method = ((isString(this.options.method) ? this.options.method.trim() : '') || 'POST').toUpperCase()
    const hasBody = method !== 'GET' && method !== 'HEAD'

    const headers = this.mergeHeaders(
      {
        ...(hasBody ? { 'content-type': 'application/json' } : {}),
        accept: stream
          ? 'text/event-stream, text/plain, application/json'
          : 'application/json, text/plain'
      },
      this.options.headers,
      callOptions.headers ? this.normalizeHeaders(callOptions.headers) : undefined
    )

    const response = await fetchFunction(endpoint, {
      method,
      headers,
      ...(hasBody ? { body: JSON.stringify(this.buildRequestBody(modelId, stream, callOptions)) } : {}),
      ...(this.options.credentials ? { credentials: this.options.credentials } : {}),
      ...(callOptions.abortSignal ? { signal: callOptions.abortSignal } : {})
    })

    if (!response.ok) {
      const errorText = await response.text().catch(() => '')
      const error = new Error(
        `AiEndpoint HTTP ${response.status}${errorText ? `: ${errorText}` : ''}`
      ) as Error & { statusCode: number }
      error.statusCode = response.status
      throw error
    }

    return response
  }
}
