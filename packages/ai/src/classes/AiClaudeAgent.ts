import { ErrorCenter, isArray, isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import type {
  AiClaudeAgentMessage,
  AiClaudeAgentOptions,
  AiClaudeAgentQueryFn
} from '../types/aiClaudeAgentTypes'
import type {
  AiCliCallOptions,
  AiCliGenerateResult,
  AiCliLanguageModel,
  AiCliStreamPart,
  AiCliStreamResult,
  AiCliUsage
} from '../types/aiCliTypes'
import type { AiConfigOptions, AiProviderFactory } from '../types/aiTypes'
import { AiClaudeCliParser } from './cli/AiClaudeCLI/AiClaudeCliParser'
import { AiCliPrompt } from './cli/AiCli/AiCliPrompt'

/** Supported HTTP(S) URL patterns forwarded directly to prompt serialization / Шаблоны HTTP(S) URL, передаваемые напрямую в сериализацию prompt */
const CLAUDE_AGENT_SUPPORTED_URLS: AiCliLanguageModel['supportedUrls'] = {
  '*/*': [/^https?:\/\//i]
}

/**
 * Provider orchestrator integrating `@anthropic-ai/claude-agent-sdk` with the Vercel AI SDK v4 (`LanguageModel`).
 * Supports both `doGenerate()` and `doStream()` using the Claude Agent SDK `query()` async iterator.
 *
 * Оркестратор провайдера для интеграции `@anthropic-ai/claude-agent-sdk` с Vercel AI SDK v4 (`LanguageModel`).
 * Поддерживает как `doGenerate()`, так и `doStream()` через асинхронный итератор `query()` из Claude Agent SDK.
 */
export class AiClaudeAgent {
  /** Base client configuration / Базовая конфигурация клиента */
  protected readonly config: AiConfigOptions

  /** Prompt serializer instance / Экземпляр сериализатора prompt */
  protected prompt?: AiCliPrompt

  /** Claude usage/result parser instance / Экземпляр парсера результатов и токенов Claude */
  protected parser?: AiClaudeCliParser

  /** Cached `query()` function from `@anthropic-ai/claude-agent-sdk` / Кэшированная функция `query()` из `@anthropic-ai/claude-agent-sdk` */
  protected queryFn?: AiClaudeAgentQueryFn

  /**
   * Constructor initializes Claude Agent SDK provider configuration.
   *
   * Конструктор инициализирует конфигурацию провайдера Claude Agent SDK.
   * @param config client configuration options / параметры конфигурации клиента
   */
  constructor(config: AiConfigOptions = {}) {
    this.config = config
  }

  /**
   * Lazily initializes and returns the `AiCliPrompt` serializer instance.
   *
   * Лениво инициализирует и возвращает сериализатор `AiCliPrompt`.
   * @returns prompt serializer instance / экземпляр сериализатора prompt
   */
  getPrompt(): AiCliPrompt {
    if (!this.prompt) {
      this.prompt = new AiCliPrompt()
    }

    return this.prompt
  }

  /**
   * Lazily initializes and returns the `AiClaudeCliParser` instance for usage normalization.
   *
   * Лениво инициализирует и возвращает экземпляр `AiClaudeCliParser` для нормализации статистики токенов.
   * @returns parser instance / экземпляр парсера
   */
  getParser(): AiClaudeCliParser {
    if (!this.parser) {
      this.parser = new AiClaudeCliParser()
    }

    return this.parser
  }

  /**
   * Lazily imports `@anthropic-ai/claude-agent-sdk` and returns a Vercel AI SDK provider factory function.
   *
   * Лениво импортирует `@anthropic-ai/claude-agent-sdk` и возвращает функцию-фабрику провайдера Vercel AI SDK.
   * @returns Claude Agent SDK provider factory / фабрика провайдера Claude Agent SDK
   */
  async createFactory(): Promise<AiProviderFactory> {
    await this.ensureQuery()

    return (modelId: string): AiCliLanguageModel => this.createModel(modelId)
  }

  /**
   * Creates a Vercel AI SDK v4 compatible `LanguageModel` bound to the specified model identifier.
   *
   * Создаёт совместимую с Vercel AI SDK v4 модель `LanguageModel`, привязанную к указанному идентификатору модели.
   * @param modelId model identifier (optional; defaults to SDK default) / идентификатор модели (опционально; по умолчанию модель SDK)
   * @returns language model instance / экземпляр языковой модели
   */
  createModel(modelId: string = ''): AiCliLanguageModel {
    const resolvedModelId = modelId.trim()
    const displayModelId = resolvedModelId || 'default'

    return {
      specificationVersion: 'v4',
      provider: 'claude-agent',
      modelId: displayModelId,
      supportedUrls: CLAUDE_AGENT_SUPPORTED_URLS,
      doGenerate: (callOptions: AiCliCallOptions): Promise<AiCliGenerateResult> =>
        this.executeGenerate(resolvedModelId, displayModelId, callOptions),
      doStream: (callOptions: AiCliCallOptions): Promise<AiCliStreamResult> =>
        this.executeStream(resolvedModelId, displayModelId, callOptions)
    }
  }

  /**
   * Lazily imports `@anthropic-ai/claude-agent-sdk` and caches its `query` function.
   *
   * Лениво импортирует `@anthropic-ai/claude-agent-sdk` и кэширует функцию `query`.
   * @returns `query` function / функция `query`
   */
  protected async ensureQuery(): Promise<AiClaudeAgentQueryFn> {
    if (!this.queryFn) {
      const sdkModule = await import('@anthropic-ai/claude-agent-sdk')
      this.queryFn = sdkModule.query as unknown as AiClaudeAgentQueryFn
    }

    return this.queryFn
  }

  /**
   * Executes a non-streaming `doGenerate()` call via Claude Agent SDK `query()`.
   *
   * Выполняет непотоковый вызов `doGenerate()` через `query()` Claude Agent SDK.
   * @param resolvedModelId target model identifier / идентификатор целевой модели
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @param callOptions Vercel AI SDK call options / параметры вызова Vercel AI SDK
   * @returns generation result / результат генерации
   */
  protected async executeGenerate(
    resolvedModelId: string,
    displayModelId: string,
    callOptions: AiCliCallOptions
  ): Promise<AiCliGenerateResult> {
    const queryFn = await this.ensureQuery()
    const promptText = this.getPrompt().toText(callOptions.prompt)
    const sdkOptions = this.buildSdkOptions(resolvedModelId, callOptions, false)

    let sessionId: string | undefined
    let resultText = ''
    let finishSubtype: string | undefined
    let usage: AiCliUsage | undefined
    let errorMessage: string | undefined
    let errorPayload: AiClaudeAgentMessage | undefined

    for await (const message of queryFn({ prompt: promptText, options: sdkOptions })) {
      if (message.type === 'system' && message.subtype === 'init' && isString(message.session_id)) {
        sessionId = message.session_id
      } else if (message.type === 'result') {
        finishSubtype = isString(message.subtype) ? message.subtype : undefined
        resultText = isString(message.result) ? message.result : ''
        usage = isObjectNotArray(message.usage) ? this.getParser().toUsage(message.usage) : undefined

        if (message.is_error === true || (finishSubtype && finishSubtype !== 'success' && !resultText)) {
          errorMessage = this.toResultErrorMessage(message)
          errorPayload = message
        }
      }
    }

    if (errorMessage) {
      ErrorCenter.on({
        group: 'claude-agent',
        code: 'error',
        message: errorMessage,
        details: errorPayload
      })
      throw new Error(errorMessage)
    }

    return this.getParser().createGenerateResult(resultText, displayModelId, {
      id: sessionId,
      rawFinishReason: finishSubtype,
      usage
    })
  }

  /**
   * Executes a streaming `doStream()` call via Claude Agent SDK `query()`.
   *
   * Выполняет потоковый вызов `doStream()` через `query()` Claude Agent SDK.
   * @param resolvedModelId target model identifier / идентификатор целевой модели
   * @param displayModelId model identifier reported in metadata / идентификатор модели для метаданных
   * @param callOptions Vercel AI SDK call options / параметры вызова Vercel AI SDK
   * @returns stream result / результат потоковой генерации
   */
  protected async executeStream(
    resolvedModelId: string,
    displayModelId: string,
    callOptions: AiCliCallOptions
  ): Promise<AiCliStreamResult> {
    const queryFn = await this.ensureQuery()
    const promptText = this.getPrompt().toText(callOptions.prompt)
    const sdkOptions = this.buildSdkOptions(resolvedModelId, callOptions, true)
    const textBlockId = 'text-0'

    const stream = new ReadableStream<AiCliStreamPart>({
      start: async (controller): Promise<void> => {
        let textStarted = false
        let hasEmittedText = false
        let closed = false

        const emitTextDelta = (delta: string): void => {
          if (delta.length === 0) {
            return
          }

          if (!textStarted) {
            textStarted = true
            controller.enqueue({ type: 'text-start', id: textBlockId })
          }

          hasEmittedText = true
          controller.enqueue({ type: 'text-delta', id: textBlockId, delta })
        }

        const closeTextBlock = (): void => {
          if (textStarted) {
            controller.enqueue({ type: 'text-end', id: textBlockId })
            textStarted = false
          }
        }

        controller.enqueue({ type: 'stream-start', warnings: [] })

        try {
          for await (const message of queryFn({ prompt: promptText, options: sdkOptions })) {
            if (message.type === 'system' && message.subtype === 'init' && isString(message.session_id)) {
              controller.enqueue({
                type: 'response-metadata',
                id: message.session_id,
                modelId: displayModelId,
                timestamp: new Date()
              })
            } else if (
              message.type === 'stream_event'
              && message.event?.type === 'content_block_delta'
              && message.event.delta?.type === 'text_delta'
              && isString(message.event.delta.text)
            ) {
              emitTextDelta(message.event.delta.text)
            } else if (message.type === 'result') {
              const finishSubtype = isString(message.subtype) ? message.subtype : undefined
              const usage = isObjectNotArray(message.usage)
                ? this.getParser().toUsage(message.usage)
                : this.getParser().toEmptyUsage()
              const isError = message.is_error === true
                || (finishSubtype !== undefined && finishSubtype !== 'success' && !isString(message.result))

              if (isError) {
                const errorMessage = this.toResultErrorMessage(message)
                ErrorCenter.on({
                  group: 'claude-agent',
                  code: 'error',
                  message: errorMessage,
                  details: message
                })
                closeTextBlock()
                controller.enqueue({ type: 'error', error: new Error(errorMessage) })
                controller.close()
                closed = true
                break
              }

              if (!hasEmittedText && isString(message.result) && message.result.length > 0) {
                emitTextDelta(message.result)
              }

              closeTextBlock()
              controller.enqueue({
                type: 'finish',
                finishReason: {
                  unified: finishSubtype === 'success' || finishSubtype === undefined ? 'stop' : 'other',
                  raw: finishSubtype
                },
                usage
              })
              controller.close()
              closed = true
              break
            }
          }

          if (!closed) {
            closeTextBlock()
            controller.enqueue({
              type: 'finish',
              finishReason: { unified: 'stop', raw: undefined },
              usage: this.getParser().toEmptyUsage()
            })
            controller.close()
          }
        } catch (error) {
          closeTextBlock()
          controller.enqueue({ type: 'error', error })
          controller.close()
        }
      }
    })

    return { stream }
  }

  /**
   * Builds options object passed to `@anthropic-ai/claude-agent-sdk` `query()`.
   *
   * Формирует объект опций, передаваемый в `query()` из `@anthropic-ai/claude-agent-sdk`.
   * @param resolvedModelId target model identifier / идентификатор целевой модели
   * @param callOptions Vercel AI SDK call options / параметры вызова Vercel AI SDK
   * @param includePartialMessages whether to enable partial streaming events / включать ли частичные потоковые события
   * @returns SDK query options / опции запроса SDK
   */
  protected buildSdkOptions(
    resolvedModelId: string,
    callOptions: AiCliCallOptions,
    includePartialMessages: boolean
  ): Record<string, unknown> {
    const providerAgentOptions = isObjectNotArray(callOptions.providerOptions?.claudeAgent)
      ? callOptions.providerOptions.claudeAgent as AiClaudeAgentOptions
      : isObjectNotArray(this.config.options?.providerOptions?.claudeAgent)
        ? this.config.options.providerOptions.claudeAgent as AiClaudeAgentOptions
        : {}

    const apiKey = isString(providerAgentOptions.apiKey) && providerAgentOptions.apiKey.trim().length > 0
      ? providerAgentOptions.apiKey.trim()
      : isString(this.config.key) && this.config.key.trim().length > 0
        ? this.config.key.trim()
        : undefined

    const baseEnv = typeof process !== 'undefined' ? process.env : {}
    const customEnv = isObjectNotArray(providerAgentOptions.env) ? providerAgentOptions.env : {}
    const mergedEnv: Record<string, string | undefined> = {
      ...baseEnv,
      ...customEnv,
      ...(apiKey ? { ANTHROPIC_API_KEY: apiKey } : {})
    }

    const abortController = this.toAbortController(callOptions.abortSignal)

    return {
      ...providerAgentOptions,
      ...(resolvedModelId ? { model: resolvedModelId } : {}),
      env: mergedEnv,
      includePartialMessages,
      ...(abortController ? { abortController } : {})
    }
  }

  /**
   * Creates an `AbortController` linked to an optional `AbortSignal` for SDK cancellation.
   *
   * Создаёт `AbortController`, связанный с опциональным `AbortSignal` для отмены запроса SDK.
   * @param signal optional abort signal / опциональный сигнал отмены
   * @returns linked abort controller or undefined / связанный контроллер отмены или undefined
   */
  protected toAbortController(signal?: AbortSignal): AbortController | undefined {
    if (!signal) {
      return undefined
    }

    const controller = new AbortController()

    if (signal.aborted) {
      controller.abort(signal.reason)
    } else {
      signal.addEventListener('abort', () => controller.abort(signal.reason), { once: true })
    }

    return controller
  }

  /**
   * Formats an error message from a failed Claude Agent SDK `result` message.
   *
   * Форматирует сообщение об ошибке из неуспешного сообщения `result` Claude Agent SDK.
   * @param message SDK result message / сообщение результата SDK
   * @returns formatted error message / отформатированное сообщение об ошибке
   */
  protected toResultErrorMessage(message: AiClaudeAgentMessage): string {
    const subtypePart = isString(message.subtype) ? ` "${message.subtype}"` : ''
    const detailText = isString(message.result) && message.result.trim().length > 0
      ? message.result.trim()
      : isArray(message.errors) && message.errors.length > 0
        ? message.errors.filter(isString).join('; ')
        : ''
    const detailPart = detailText ? `: ${detailText}` : ''

    return `Claude Agent SDK returned error${subtypePart}${detailPart}`
  }
}
