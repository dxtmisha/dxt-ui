import { isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import type {
  AiCliCallOptions,
  AiCliGenerateResult,
  AiCliLanguageModel,
  AiCliStreamPart,
  AiCliStreamResult,
  AiCliUsage
} from '../types/aiCliTypes'
import type {
  AiConfigOptions,
  AiEndpointOptions,
  AiEndpointRequestPayload,
  AiEndpointResponsePayload,
  AiEndpointStreamChunk,
  AiProviderFactory
} from '../types/aiTypes'

/** Supported HTTP(S) URL patterns forwarded directly to backend endpoint / Шаблоны HTTP(S) URL, передаваемые на бэкенд-эндпоинт напрямую */
const ENDPOINT_SUPPORTED_URLS: AiCliLanguageModel['supportedUrls'] = {
  '*/*': [/^https?:\/\//i]
}

/**
 * Browser-safe and SSR-safe HTTP/SSE backend proxy provider implementing the Vercel AI SDK v4 `LanguageModel` contract.
 * Routes `generateText()` (JSON) and `streamText()` (SSE / chunked text) through a custom application backend endpoint
 * (such as `/api/chat`) so provider API keys and private prompts never leak into browser bundles.
 *
 * Безопасный для браузера и SSR HTTP/SSE прокси-провайдер, реализующий контракт `LanguageModel` Vercel AI SDK v4.
 * Направляет `generateText()` (JSON) и `streamText()` (SSE / потоковый текст) через собственный бэкенд-эндпоинт
 * (например, `/api/chat`), чтобы API-ключи провайдеров и закрытые промпты не попадали в клиентский бандл.
 */
export class AiEndpoint {
  /** Merged endpoint configuration options / Объединённые параметры конфигурации эндпоинта */
  protected readonly options: AiEndpointOptions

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

    const mergedHeaders: Record<string, string> = {
      ...(config.headers ?? {}),
      ...(providerEndpointOptions.headers ?? {})
    }

    const endpoint = config.endpoint
      ?? providerEndpointOptions.endpoint
      ?? config.baseURL
      ?? ''

    this.options = {
      ...providerEndpointOptions,
      ...config,
      endpoint,
      headers: mergedHeaders
    }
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
    const resolvedModelId = modelId.trim() || 'default'

    return {
      specificationVersion: 'v4',
      provider: 'endpoint',
      modelId: resolvedModelId,
      supportedUrls: ENDPOINT_SUPPORTED_URLS,
      doGenerate: (callOptions: AiCliCallOptions): Promise<AiCliGenerateResult> =>
        this.executeGenerate(resolvedModelId, callOptions),
      doStream: (callOptions: AiCliCallOptions): Promise<AiCliStreamResult> =>
        this.executeStream(resolvedModelId, callOptions)
    }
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
    const payload: AiEndpointRequestPayload = {
      model: modelId,
      stream,
      prompt: prompt as unknown[],
      ...(Object.keys(restOptions).length > 0 ? { options: restOptions as Record<string, unknown> } : {})
    }

    if (this.options.buildBody) {
      return this.options.buildBody(payload)
    }

    return payload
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
    const rawData: unknown = contentType.includes('application/json')
      ? await response.json()
      : await response.text()

    const parsed = this.parseGeneratePayload(rawData)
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
      usage: this.toSdkUsage(parsed.usage),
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

    if (!response.body) {
      const fallbackText = await response.text()
      const stream = new ReadableStream<AiCliStreamPart>({
        start: (controller) => {
          controller.enqueue({ type: 'stream-start', warnings: [] })
          if (fallbackText.length > 0) {
            controller.enqueue({ type: 'text-start', id: 'text-0' })
            controller.enqueue({ type: 'text-delta', id: 'text-0', delta: fallbackText })
            controller.enqueue({ type: 'text-end', id: 'text-0' })
          }
          controller.enqueue({
            type: 'finish',
            finishReason: { unified: 'stop', raw: undefined },
            usage: this.toSdkUsage()
          })
          controller.close()
        }
      })
      return { stream }
    }

    const isSse = contentType.includes('text/event-stream')
    const reader = response.body.getReader()
    const decoder = new TextDecoder('utf-8')
    let textStarted = false
    let reasoningStarted = false
    let finished = false
    let sseBuffer = ''

    const closeOpenBlocks = (controller: ReadableStreamDefaultController<AiCliStreamPart>): void => {
      if (reasoningStarted) {
        controller.enqueue({ type: 'reasoning-end', id: 'reasoning-0' })
        reasoningStarted = false
      }
      if (textStarted) {
        controller.enqueue({ type: 'text-end', id: 'text-0' })
        textStarted = false
      }
    }

    const emitChunk = (
      controller: ReadableStreamDefaultController<AiCliStreamPart>,
      chunk: AiEndpointStreamChunk
    ): void => {
      if (chunk.type === 'reasoning') {
        if (chunk.text.length === 0) {
          return
        }
        if (!reasoningStarted) {
          controller.enqueue({ type: 'reasoning-start', id: 'reasoning-0' })
          reasoningStarted = true
        }
        controller.enqueue({ type: 'reasoning-delta', id: 'reasoning-0', delta: chunk.text })
        return
      }

      if (chunk.type === 'text') {
        if (chunk.text.length === 0) {
          return
        }
        if (reasoningStarted) {
          controller.enqueue({ type: 'reasoning-end', id: 'reasoning-0' })
          reasoningStarted = false
        }
        if (!textStarted) {
          controller.enqueue({ type: 'text-start', id: 'text-0' })
          textStarted = true
        }
        controller.enqueue({ type: 'text-delta', id: 'text-0', delta: chunk.text })
        return
      }

      if (chunk.type === 'error') {
        controller.enqueue({ type: 'error', error: chunk.error })
        return
      }

      if (chunk.type === 'finish' && !finished) {
        closeOpenBlocks(controller)
        controller.enqueue({
          type: 'finish',
          finishReason: { unified: chunk.finishReason ?? 'stop', raw: chunk.finishReason },
          usage: this.toSdkUsage(chunk.usage)
        })
        finished = true
      }
    }

    const processSseFrame = (
      controller: ReadableStreamDefaultController<AiCliStreamPart>,
      frame: string
    ): void => {
      const lines = frame.split(/\r?\n/)
      let eventName: string | undefined
      const dataLines: string[] = []

      for (const line of lines) {
        if (line.startsWith('event:')) {
          eventName = line.slice(6).trim()
        } else if (line.startsWith('data:')) {
          dataLines.push(line.slice(5).trimStart())
        }
      }

      if (dataLines.length === 0) {
        return
      }

      const data = dataLines.join('\n')
      const chunk = this.parseSseChunk(data, eventName)

      if (chunk) {
        emitChunk(controller, chunk)
      }
    }

    const stream = new ReadableStream<AiCliStreamPart>({
      start: async (controller) => {
        controller.enqueue({ type: 'stream-start', warnings: [] })

        try {
          while (true) {
            const { done, value } = await reader.read()

            if (done) {
              break
            }

            const decoded = decoder.decode(value, { stream: true })

            if (!isSse) {
              if (decoded.length > 0) {
                emitChunk(controller, { type: 'text', text: decoded })
              }
              continue
            }

            sseBuffer += decoded
            const frames = sseBuffer.split(/\r?\n\r?\n/)
            sseBuffer = frames.pop() ?? ''

            for (const frame of frames) {
              if (frame.trim().length > 0) {
                processSseFrame(controller, frame)
              }
            }
          }

          const remaining = decoder.decode()
          if (remaining.length > 0) {
            if (isSse) {
              sseBuffer += remaining
            } else {
              emitChunk(controller, { type: 'text', text: remaining })
            }
          }

          if (isSse && sseBuffer.trim().length > 0) {
            processSseFrame(controller, sseBuffer)
          }

          if (!finished) {
            closeOpenBlocks(controller)
            controller.enqueue({
              type: 'finish',
              finishReason: { unified: 'stop', raw: undefined },
              usage: this.toSdkUsage()
            })
            finished = true
          }

          controller.close()
        } catch (error) {
          controller.error(error)
        } finally {
          reader.releaseLock()
        }
      },
      cancel: async () => {
        await reader.cancel().catch(() => {})
      }
    })

    return { stream }
  }

  /**
   * Parses a non-streaming response body into `AiEndpointResponsePayload`.
   *
   * Парсит тело непотокового ответа в `AiEndpointResponsePayload`.
   * @param data parsed JSON or plain text response / распарсенный JSON или обычный текст ответа
   * @returns normalized response payload / нормализованный ответ
   */
  protected parseGeneratePayload(data: unknown): AiEndpointResponsePayload {
    if (this.options.parseResponse) {
      return this.options.parseResponse(data)
    }

    if (isString(data)) {
      return { text: data }
    }

    if (isObjectNotArray(data)) {
      const text = isString(data.text)
        ? data.text
        : isString(data.content)
          ? data.content
          : isString(data.message)
            ? data.message
            : ''
      const reasoning = isString(data.reasoning) ? data.reasoning : undefined
      const finishReason = isString(data.finishReason)
        ? data.finishReason as AiEndpointResponsePayload['finishReason']
        : undefined
      const usage = isObjectNotArray(data.usage)
        ? data.usage as AiEndpointResponsePayload['usage']
        : undefined

      return {
        text,
        ...(reasoning !== undefined ? { reasoning } : {}),
        ...(finishReason !== undefined ? { finishReason } : {}),
        ...(usage !== undefined ? { usage } : {})
      }
    }

    return { text: '' }
  }

  /**
   * Parses a single SSE `data:` payload into a normalized `AiEndpointStreamChunk`.
   *
   * Парсит полезную нагрузку одного SSE-события `data:` в `AiEndpointStreamChunk`.
   * @param data raw SSE data string / сырая строка данных SSE
   * @param event optional SSE event name / опциональное имя SSE-события
   * @returns normalized stream chunk or undefined / нормализованный фрагмент потока или undefined
   */
  protected parseSseChunk(data: string, event?: string): AiEndpointStreamChunk | undefined {
    if (this.options.parseSseEvent) {
      return this.options.parseSseEvent(data, event)
    }

    const trimmed = data.trim()

    if (trimmed.length === 0) {
      return undefined
    }

    if (trimmed === '[DONE]') {
      return { type: 'finish' }
    }

    try {
      const parsed: unknown = JSON.parse(trimmed)

      if (isObjectNotArray(parsed)) {
        const type = isString(parsed.type) ? parsed.type : event

        if (type === 'error') {
          return {
            type: 'error',
            error: parsed.error ?? parsed.message ?? 'Endpoint stream error'
          }
        }

        if (type === 'finish' || type === 'done') {
          return {
            type: 'finish',
            ...(isString(parsed.finishReason)
              ? { finishReason: parsed.finishReason as AiEndpointResponsePayload['finishReason'] }
              : {}),
            ...(isObjectNotArray(parsed.usage)
              ? { usage: parsed.usage as AiEndpointResponsePayload['usage'] }
              : {})
          }
        }

        if (type === 'reasoning' || type === 'reasoning-delta') {
          const reasoning = isString(parsed.text)
            ? parsed.text
            : isString(parsed.delta)
              ? parsed.delta
              : ''
          return reasoning.length > 0 ? { type: 'reasoning', text: reasoning } : undefined
        }

        const text = isString(parsed.delta)
          ? parsed.delta
          : isString(parsed.text)
            ? parsed.text
            : isString(parsed.content)
              ? parsed.content
              : ''

        return text.length > 0 ? { type: 'text', text } : undefined
      }
    } catch {
      return { type: 'text', text: data }
    }

    return undefined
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
    const endpoint = this.options.endpoint?.trim()

    if (!endpoint) {
      throw new Error('AiEndpoint requires a non-empty `endpoint` or `baseURL`.')
    }

    const fetchFunction = this.options.fetch ?? globalThis.fetch

    if (typeof fetchFunction !== 'function') {
      throw new Error('Global `fetch` is unavailable; provide a custom `fetch` implementation in AiEndpointOptions.')
    }

    const headers: Record<string, string> = {
      'content-type': 'application/json',
      ...(stream ? { accept: 'text/event-stream, text/plain, application/json' } : { accept: 'application/json, text/plain' }),
      ...(this.options.headers ?? {}),
      ...(callOptions.headers ? this.normalizeHeaders(callOptions.headers) : {})
    }

    const response = await fetchFunction(endpoint, {
      method: this.options.method ?? 'POST',
      headers,
      body: JSON.stringify(this.buildRequestBody(modelId, stream, callOptions)),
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

  /**
   * Strips undefined header entries from call-level headers.
   *
   * Удаляет неопределённые значения из заголовков вызова.
   * @param headers raw call headers / сырые заголовки вызова
   * @returns clean string header map / очищенный словарь строковых заголовков
   */
  protected normalizeHeaders(headers: Record<string, string | undefined>): Record<string, string> {
    const normalized: Record<string, string> = {}

    for (const [key, value] of Object.entries(headers)) {
      if (value !== undefined) {
        normalized[key] = value
      }
    }

    return normalized
  }

  /**
   * Converts optional simplified endpoint usage counts into Vercel AI SDK v4 `LanguageModelUsage`.
   *
   * Преобразует упрощённые счётчики токенов эндпоинта в формат `LanguageModelUsage` Vercel AI SDK v4.
   * @param usage optional endpoint token counts / опциональные счётчики токенов эндпоинта
   * @returns normalized v4 usage metrics / нормализованные метрики токенов v4
   */
  protected toSdkUsage(usage?: AiEndpointResponsePayload['usage']): AiCliUsage {
    return {
      inputTokens: {
        total: usage?.inputTokens,
        noCache: usage?.inputTokens,
        cacheRead: undefined,
        cacheWrite: undefined
      },
      outputTokens: {
        total: usage?.outputTokens,
        text: usage?.outputTokens,
        reasoning: undefined
      }
    }
  }
}
