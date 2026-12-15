import {
  ErrorCenter,
  isArray,
  isFunction,
  isObjectNotArray,
  isString
} from '@dxtmisha/functional-basic'
import { linkAbortSignals } from '../functions/linkAbortSignals'
import type {
  AiClaudeAgentMessage,
  AiClaudeAgentOptions,
  AiClaudeAgentQueryFn
} from '../types/aiClaudeAgentTypes'
import {
  AI_SUPPORTED_HTTP_URLS,
  type AiCliCallOptions,
  type AiCliGenerateResult,
  type AiCliLanguageModel,
  type AiCliStreamPart,
  type AiCliStreamResult,
  type AiCliUsage
} from '../types/aiCliTypes'
import type { AiConfigOptions, AiProviderFactory } from '../types/aiTypes'
import { AiStreamWriter } from './Ai/AiStreamWriter'
import { AiClaudeCliParser } from './cli/AiClaudeCLI/AiClaudeCliParser'
import { AiCliPrompt } from './cli/AiCli/AiCliPrompt'

/** Prototype-polluting keys blocked from custom environment maps / Ключи прототипа, блокируемые в пользовательском окружении */
const FORBIDDEN_ENV_KEYS = /* #__PURE__ */ new Set(['__proto__', 'constructor', 'prototype'])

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

  /** Claude usage/result parser instance / Экземпляр парсера результатов и токенов Claude */
  protected parser?: AiClaudeCliParser

  /** Prompt serializer instance / Экземпляр сериализатора prompt */
  protected prompt?: AiCliPrompt

  /** Cached `query()` function from `@anthropic-ai/claude-agent-sdk` / Кэшированная функция `query()` из `@anthropic-ai/claude-agent-sdk` */
  protected queryFunction?: AiClaudeAgentQueryFn

  /** In-flight `import('@anthropic-ai/claude-agent-sdk')` promise deduplicating concurrent calls / Текущий промис загрузки `@anthropic-ai/claude-agent-sdk` */
  protected queryPromise?: Promise<AiClaudeAgentQueryFn>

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
  createModel(modelId?: string | null): AiCliLanguageModel {
    const resolvedModelId = isString(modelId) ? modelId.trim() : ''
    const displayModelId = resolvedModelId || 'default'

    return {
      specificationVersion: 'v4',
      provider: 'claude-agent',
      modelId: displayModelId,
      supportedUrls: AI_SUPPORTED_HTTP_URLS,
      doGenerate: (callOptions: AiCliCallOptions): Promise<AiCliGenerateResult> =>
        this.executeGenerate(resolvedModelId, displayModelId, callOptions),
      doStream: (callOptions: AiCliCallOptions): Promise<AiCliStreamResult> =>
        this.executeStream(resolvedModelId, displayModelId, callOptions)
    }
  }

  /**
   * Throws immediately when the provided `AbortSignal` is already aborted.
   *
   * Немедленно выбрасывает ошибку, если переданный `AbortSignal` уже находится в отменённом состоянии.
   * @param abortSignal optional abort signal / опциональный сигнал отмены
   */
  protected assertNotAborted(abortSignal?: AbortSignal): void {
    if (abortSignal?.aborted) {
      throw abortSignal.reason ?? new Error('Claude Agent SDK request was aborted')
    }
  }

  /**
   * Builds options object passed to `@anthropic-ai/claude-agent-sdk` `query()` along with a linked `AbortController` and cleanup callback.
   *
   * Формирует объект опций, передаваемый в `query()` из `@anthropic-ai/claude-agent-sdk`, вместе со связанным `AbortController` и функцией очистки.
   * @param resolvedModelId target model identifier / идентификатор целевой модели
   * @param callOptions Vercel AI SDK call options / параметры вызова Vercel AI SDK
   * @param includePartialMessages whether to enable partial streaming events / включать ли частичные потоковые события
   * @returns SDK query options, linked abort controller, and cleanup callback / опции запроса SDK, связанный контроллер отмены и функция очистки
   */
  protected buildSdkOptions(
    resolvedModelId: string,
    callOptions: AiCliCallOptions,
    includePartialMessages: boolean
  ): {
    sdkOptions: Record<string, unknown>
    abortController: AbortController
    cleanup: () => void
  } {
    const configAgentOptions = isObjectNotArray(this.config.options?.providerOptions?.claudeAgent)
      ? this.config.options.providerOptions.claudeAgent as AiClaudeAgentOptions
      : {}
    const callAgentOptions = isObjectNotArray(callOptions.providerOptions?.claudeAgent)
      ? callOptions.providerOptions.claudeAgent as AiClaudeAgentOptions
      : {}
    const providerAgentOptions = this.mergeAgentOptions(configAgentOptions, callAgentOptions)
    const {
      apiKey: optionApiKey,
      env: _optionEnv,
      abortController: optionAbortController,
      ...restAgentOptions
    } = providerAgentOptions

    const apiKey = isString(optionApiKey) && optionApiKey.trim().length > 0
      ? optionApiKey.trim()
      : isString(this.config.key) && this.config.key.trim().length > 0
        ? this.config.key.trim()
        : undefined

    const baseEnv = typeof process !== 'undefined' ? process.env : {}
    const configEnv = this.toSanitizedEnv(configAgentOptions.env)
    const callEnv = this.toSanitizedEnv(callAgentOptions.env)
    const mergedEnv: Record<string, string | undefined> = {
      ...baseEnv,
      ...configEnv,
      ...callEnv,
      ...(apiKey ? { ANTHROPIC_API_KEY: apiKey } : {})
    }

    const optionAbortSignal = isObjectNotArray(optionAbortController) && 'signal' in optionAbortController
      ? optionAbortController.signal as AbortSignal
      : undefined
    const linkedAbort = linkAbortSignals([callOptions.abortSignal, optionAbortSignal])

    return {
      sdkOptions: {
        ...restAgentOptions,
        ...(resolvedModelId ? { model: resolvedModelId } : {}),
        env: mergedEnv,
        includePartialMessages,
        abortController: linkedAbort.controller
      },
      abortController: linkedAbort.controller,
      cleanup: () => {
        linkedAbort.cleanup()
      }
    }
  }

  /**
   * Lazily imports `@anthropic-ai/claude-agent-sdk`, validates its `query` export, and caches it across calls.
   *
   * Лениво импортирует `@anthropic-ai/claude-agent-sdk`, проверяет экспорт `query` и кэширует его между вызовами.
   * @returns `query` function / функция `query`
   */
  protected async ensureQuery(): Promise<AiClaudeAgentQueryFn> {
    if (this.queryFunction) {
      return this.queryFunction
    }

    if (!this.queryPromise) {
      this.queryPromise = import('@anthropic-ai/claude-agent-sdk')
        .then((sdkModule) => {
          const importedQuery = (sdkModule as { query?: unknown }).query

          if (!isFunction(importedQuery)) {
            const message = '@anthropic-ai/claude-agent-sdk does not export a valid `query` function'
            ErrorCenter.on({
              group: 'claude-agent',
              code: 'queryUnavailable',
              message
            })
            throw new Error(message)
          }

          this.queryFunction = importedQuery as unknown as AiClaudeAgentQueryFn
          return this.queryFunction
        })
        .catch((error: unknown) => {
          this.queryPromise = undefined
          throw error
        })
    }

    return this.queryPromise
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
    this.assertNotAborted(callOptions.abortSignal)

    const queryFunction = await this.ensureQuery()
    this.assertNotAborted(callOptions.abortSignal)

    const promptText = this.getPrompt().toText(callOptions.prompt)
    const { sdkOptions, abortController, cleanup } = this.buildSdkOptions(resolvedModelId, callOptions, false)

    if (abortController.signal.aborted) {
      cleanup()
      this.assertNotAborted(abortController.signal)
    }

    let sessionId: string | undefined
    let resultText = ''
    let finishSubtype: string | undefined
    let usage: AiCliUsage | undefined
    let errorMessage: string | undefined
    let errorPayload: AiClaudeAgentMessage | undefined

    try {
      for await (const message of queryFunction({ prompt: promptText, options: sdkOptions })) {
        if (
          message.type === 'system'
          && message.subtype === 'init'
          && isString(message.session_id)
          && message.session_id.length > 0
        ) {
          sessionId = message.session_id
        } else if (message.type === 'result') {
          finishSubtype = isString(message.subtype) && message.subtype.trim().length > 0
            ? message.subtype.trim()
            : undefined
          resultText = isString(message.result) ? message.result : ''
          usage = isObjectNotArray(message.usage) ? this.getParser().toUsage(message.usage) : undefined

          if (
            message.is_error === true
            || (finishSubtype !== undefined && finishSubtype !== 'success' && resultText.length === 0)
          ) {
            errorMessage = this.toResultErrorMessage(message)
            errorPayload = message
          }
        }
      }
    } finally {
      cleanup()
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
    this.assertNotAborted(callOptions.abortSignal)

    const queryFunction = await this.ensureQuery()
    this.assertNotAborted(callOptions.abortSignal)

    const promptText = this.getPrompt().toText(callOptions.prompt)
    const { sdkOptions, abortController, cleanup } = this.buildSdkOptions(resolvedModelId, callOptions, true)

    if (abortController.signal.aborted) {
      cleanup()
      this.assertNotAborted(abortController.signal)
    }

    let writer: AiStreamWriter | undefined
    let cancelled = false

    const stream = new ReadableStream<AiCliStreamPart>({
      start: async (controller): Promise<void> => {
        writer = new AiStreamWriter(controller)
        writer.start()

        try {
          for await (const message of queryFunction({ prompt: promptText, options: sdkOptions })) {
            if (cancelled || writer.isClosed()) {
              break
            }

            if (
              message.type === 'system'
              && message.subtype === 'init'
              && isString(message.session_id)
              && message.session_id.length > 0
            ) {
              writer.metadata(displayModelId, message.session_id)
            } else if (
              message.type === 'stream_event'
              && message.event?.type === 'content_block_delta'
              && message.event.delta?.type === 'text_delta'
              && isString(message.event.delta.text)
            ) {
              writer.text(message.event.delta.text)
            } else if (message.type === 'result') {
              const finishSubtype = isString(message.subtype) && message.subtype.trim().length > 0
                ? message.subtype.trim()
                : undefined
              const resultText = isString(message.result) ? message.result : ''
              const usage = isObjectNotArray(message.usage)
                ? this.getParser().toUsage(message.usage)
                : this.getParser().toEmptyUsage()
              const isError = message.is_error === true
                || (
                  finishSubtype !== undefined
                  && finishSubtype !== 'success'
                  && resultText.length === 0
                  && !writer.hasEmittedText()
                )

              if (isError) {
                const errorMessage = this.toResultErrorMessage(message)
                ErrorCenter.on({
                  group: 'claude-agent',
                  code: 'error',
                  message: errorMessage,
                  details: message
                })
                writer.error(new Error(errorMessage), true)
                break
              }

              if (!writer.hasEmittedText() && resultText.length > 0) {
                writer.text(resultText)
              }

              writer.finish(
                {
                  unified: finishSubtype === 'success' || finishSubtype === undefined ? 'stop' : 'other',
                  raw: finishSubtype
                },
                usage,
                true
              )
              break
            }
          }

          if (!cancelled && !writer.isClosed()) {
            writer.finish(undefined, this.getParser().toEmptyUsage(), true)
          }
        } catch (error) {
          if (!cancelled && !writer.isClosed()) {
            writer.error(error, true)
          }
        } finally {
          cleanup()
        }
      },
      cancel: () => {
        cancelled = true
        writer?.markClosed()
        if (!abortController.signal.aborted) {
          abortController.abort()
        }
        cleanup()
      }
    })

    return { stream }
  }

  /**
   * Non-destructively merges base and per-call `claudeAgent` provider options without overwriting defined base fields with `undefined`.
   *
   * Недеструктивно объединяет базовые и вызово-специфичные опции `claudeAgent`, не затирая заданные базовые поля значением `undefined`.
   * @param baseOptions base configuration options / базовые опции конфигурации
   * @param overrideOptions per-call override options / опции переопределения на уровне вызова
   * @returns merged agent options / объединённые опции агента
   */
  protected mergeAgentOptions(
    baseOptions: AiClaudeAgentOptions,
    overrideOptions: AiClaudeAgentOptions
  ): AiClaudeAgentOptions {
    const merged: AiClaudeAgentOptions = { ...baseOptions }

    for (const [key, value] of Object.entries(overrideOptions)) {
      if (value !== undefined) {
        merged[key] = value
      }
    }

    return merged
  }

  /**
   * Formats an error message from a failed Claude Agent SDK `result` message.
   *
   * Форматирует сообщение об ошибке из неуспешного сообщения `result` Claude Agent SDK.
   * @param message SDK result message / сообщение результата SDK
   * @returns formatted error message / отформатированное сообщение об ошибке
   */
  protected toResultErrorMessage(message: AiClaudeAgentMessage): string {
    const trimmedSubtype = isString(message.subtype) ? message.subtype.trim() : ''
    const subtypePart = trimmedSubtype.length > 0 ? ` "${trimmedSubtype}"` : ''
    const trimmedResult = isString(message.result) ? message.result.trim() : ''
    const detailText = trimmedResult.length > 0
      ? trimmedResult
      : isArray(message.errors) && message.errors.length > 0
        ? message.errors
            .filter(isString)
            .map(entry => entry.trim())
            .filter(entry => entry.length > 0)
            .join('; ')
        : ''
    const detailPart = detailText ? `: ${detailText}` : ''

    return `Claude Agent SDK returned error${subtypePart}${detailPart}`
  }

  /**
   * Filters custom environment variables to safe own string entries, blocking prototype-polluting keys.
   *
   * Фильтрует пользовательские переменные окружения до безопасных строковых значений, блокируя ключи прототипа.
   * @param env raw custom environment map / сырой словарь переменных окружения
   * @returns sanitized environment map / очищенный словарь переменных окружения
   */
  protected toSanitizedEnv(env?: unknown): Record<string, string> {
    if (!isObjectNotArray(env)) {
      return {}
    }

    const sanitized: Record<string, string> = {}

    for (const [key, value] of Object.entries(env)) {
      if (!FORBIDDEN_ENV_KEYS.has(key) && isString(value)) {
        sanitized[key] = value
      }
    }

    return sanitized
  }
}
