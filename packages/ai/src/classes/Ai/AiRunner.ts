import { isArray, isFunction, isObjectNotArray, isString, sleep } from '@dxtmisha/functional-basic'
import {
  generateText,
  streamText,
  type FinishReason,
  type LanguageModel,
  type LanguageModelUsage,
  type ModelMessage,
  type StreamTextResult,
  type ToolSet,
  type TypedToolCall,
  type TypedToolResult
} from 'ai'
import type { AiConfig } from './AiConfig'
import type { AiLogger } from './AiLogger'
import type { AiModel } from './AiModel'
import type {
  AiGenerateResult,
  AiRunnerGenerateOptions,
  AiRunnerStreamOptions,
  AiStreamEvent,
  AiTotalUsage
} from '../../types/aiTypes'

/** Initial retry backoff delay in milliseconds / Начальная задержка повторной попытки в миллисекундах */
const AI_RETRY_INITIAL_DELAY_MS = 1000

/** Exponential backoff multiplier between retry attempts / Множитель экспоненциальной задержки между повторами */
const AI_RETRY_BACKOFF_MULTIPLIER = 1.6

/** Non-retryable HTTP client status codes / Неповторяемые HTTP-коды ошибок клиента */
const AI_NON_RETRYABLE_STATUS_CODES = /* #__PURE__ */ new Set([400, 401, 403, 404, 405, 422])

/** Non-retryable Vercel AI SDK error names / Имена неповторяемых ошибок Vercel AI SDK */
const AI_NON_RETRYABLE_ERROR_NAMES = /* #__PURE__ */ new Set([
  'AbortError',
  'AI_InvalidArgumentError',
  'AI_InvalidDataContentError',
  'AI_InvalidMessageRoleError',
  'AI_InvalidPromptError',
  'AI_LoadAPIKeyError',
  'AI_NoObjectGeneratedError',
  'AI_NoOutputGeneratedError',
  'AI_NoSuchModelError',
  'AI_NoSuchProviderError',
  'AI_TypeValidationError',
  'AI_UnsupportedFunctionalityError',
  'AI_UnsupportedModelVersionError'
])

/**
 * Combined execution abort signal context distinguishing caller cancellation from `timeoutMs` expiration /
 * Контекст объединённого сигнала отмены, различающий отмену вызывающим кодом и истечение `timeoutMs`
 */
type AiExecutionSignalContext = {
  /** Combined abort signal passed to Vercel AI SDK / Объединённый сигнал отмены для Vercel AI SDK */
  signal?: AbortSignal

  /** Checks whether cancellation was triggered by an external or config caller signal / Проверяет, вызвана ли отмена внешним сигналом */
  isCallerAborted: () => boolean

  /** Returns the first caller signal that triggered cancellation, if any / Возвращает первый сработавший внешний сигнал отмены */
  getCallerAbortSignal: () => AbortSignal | undefined

  /** Checks whether cancellation was triggered by `timeoutMs` / Проверяет, сработал ли таймаут `timeoutMs` */
  isTimedOut: () => boolean

  /** Clears internal timeout timers and detaches external signal listeners / Очищает таймер и снимает слушатели сигналов */
  cleanup: () => void
}

/**
 * Executes text, structured-output, tool-calling, and streaming generation requests
 * against a resolved Vercel AI SDK `LanguageModel`.
 * Encapsulates model resolution, pre-request hooks (such as image compression), exponential backoff retries,
 * abort signal forwarding, token usage and finish-reason metadata collection, and diagnostic logging.
 *
 * Выполняет запросы текстовой, структурированной, инструментальной и потоковой генерации через `LanguageModel` Vercel AI SDK.
 * Инкапсулирует инициализацию модели, хуки перед запросом (например, сжатие изображений), повторные попытки
 * с экспоненциальной задержкой, проброс сигнала отмены, сбор метаданных (`usage`, `finishReason`) и логирование.
 */
export class AiRunner {
  /** Snapshot of the most recent completed, failed, or aborted generation result / Снимок результата последнего завершённого, ошибочного или отменённого запроса */
  protected lastResult?: AiGenerateResult<unknown>

  /** Cumulative token usage statistics across all completed requests / Суммарная статистика расхода токенов по всем успешным запросам */
  protected totalUsage: AiTotalUsage = {
    inputTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
    requests: 0
  }

  /**
   * Constructor binds `AiRunner` to configuration, model manager, and diagnostic logger.
   *
   * Конструктор связывает `AiRunner` с конфигурацией, менеджером модели и логгером диагностики.
   * @param config configuration manager instance / экземпляр менеджера конфигурации
   * @param model language model manager instance / экземпляр менеджера языковой модели
   * @param logger diagnostic logger instance / экземпляр логгера диагностики
   */
  constructor(
    protected readonly config: AiConfig,
    protected readonly model: AiModel,
    protected readonly logger: AiLogger
  ) {
  }

  /**
   * Returns a defensive shallow copy of the most recent generation or stream execution result, if any.
   *
   * Возвращает защитную поверхностную копию результата последнего вызова генерации или потока, если он выполнялся.
   * @returns last generation result or undefined / результат последней генерации или undefined
   */
  getLastResult(): AiGenerateResult<unknown> | undefined {
    if (!this.lastResult) {
      return undefined
    }

    return {
      ...this.lastResult,
      ...(this.lastResult.usage ? { usage: { ...this.lastResult.usage } } : {}),
      ...(this.lastResult.toolCalls ? { toolCalls: [...this.lastResult.toolCalls] } : {}),
      ...(this.lastResult.toolResults ? { toolResults: [...this.lastResult.toolResults] } : {}),
      ...(this.lastResult.responseMessages ? { responseMessages: [...this.lastResult.responseMessages] } : {})
    }
  }

  /**
   * Returns a defensive shallow copy of the cumulative token usage statistics across completed requests.
   *
   * Возвращает защитную копию суммарной статистики расхода токенов по всем завершённым запросам.
   * @returns cumulative token usage / суммарная статистика токенов
   */
  getTotalUsage(): AiTotalUsage {
    return { ...this.totalUsage }
  }

  /**
   * Restores or overwrites cumulative token usage statistics (e.g. when restoring a saved session snapshot).
   *
   * Восстанавливает или перезаписывает суммарную статистику расхода токенов (например, при загрузке сохранённой сессии).
   * @param usage partial or full usage totals / частичные или полные счётчики токенов
   * @returns current instance / текущий экземпляр
   */
  setTotalUsage(usage?: Partial<AiTotalUsage>): this {
    this.totalUsage = {
      inputTokens: this.toNonNegativeNumber(usage?.inputTokens),
      outputTokens: this.toNonNegativeNumber(usage?.outputTokens),
      totalTokens: this.toNonNegativeNumber(usage?.totalTokens),
      requests: this.toNonNegativeNumber(usage?.requests)
    }

    return this
  }

  /**
   * Resets cumulative token usage statistics to zero.
   *
   * Сбрасывает суммарную статистику расхода токенов в ноль.
   * @returns current instance / текущий экземпляр
   */
  resetTotalUsage(): this {
    this.totalUsage = {
      inputTokens: 0,
      outputTokens: 0,
      totalTokens: 0,
      requests: 0
    }

    return this
  }

  /**
   * Executes non-streaming generation via Vercel AI SDK `generateText()` with exponential backoff retries,
   * optional structured `output`, optional `tools`/`stopWhen`, request timeout, smart retry filtering,
   * and full status/usage/error reporting.
   *
   * Выполняет непотоковую генерацию через `generateText()` Vercel AI SDK с повторными попытками и экспоненциальной задержкой,
   * опциональным структурированным `output`, инструментами `tools`/`stopWhen`, таймаутом запроса, умной фильтрацией повторов
   * и полным отчётом о статусе, токенах и ошибках.
   * @param createMessages callback constructing `ModelMessage[]` after `onBeforeRequest` runs / функция формирования `ModelMessage[]` после выполнения `onBeforeRequest`
   * @param options generation execution options / параметры выполнения генерации
   * @returns structured generation result / структурированный результат генерации
   */
  async generate<TOutput = undefined>(
    createMessages: () => ModelMessage[],
    options: AiRunnerGenerateOptions<TOutput> = {}
  ): Promise<AiGenerateResult<TOutput>> {
    const totalAttempts = 1 + this.config.getMaxRetries()
    const exitOnError = options.exitOnError ?? false
    let delayMs = AI_RETRY_INITIAL_DELAY_MS
    let isPrepared = false
    let lastError: unknown

    for (let attempt = 1; attempt <= totalAttempts; attempt++) {
      const executionSignal = this.createExecutionSignal(options.abortSignal)

      try {
        if (executionSignal.isCallerAborted()) {
          return this.recordResult(this.createAbortedResult<TOutput>(executionSignal.getCallerAbortSignal()))
        }

        const model = await this.model.ensure()

        if (executionSignal.isCallerAborted()) {
          return this.recordResult(this.createAbortedResult<TOutput>(executionSignal.getCallerAbortSignal()))
        }

        if (executionSignal.isTimedOut()) {
          throw executionSignal.signal?.reason ?? new Error('AI request timed out.')
        }

        if (!model) {
          return this.recordResult({
            status: 'no-model',
            completed: false,
            text: ''
          })
        }

        if (!isPrepared && options.onBeforeRequest) {
          await options.onBeforeRequest()
          isPrepared = true

          if (executionSignal.isCallerAborted()) {
            return this.recordResult(this.createAbortedResult<TOutput>(executionSignal.getCallerAbortSignal()))
          }

          if (executionSignal.isTimedOut()) {
            throw executionSignal.signal?.reason ?? new Error('AI request timed out.')
          }
        }

        this.logger.log(`Generating${totalAttempts > 1 ? ` (attempt ${attempt}/${totalAttempts})` : ''}`)

        const executed = await this.executeGenerateText<TOutput>(
          model,
          createMessages(),
          {
            ...options,
            ...(executionSignal.signal ? { abortSignal: executionSignal.signal } : {})
          }
        )
        this.logger.log(`End (length: ${executed.text.length})`)

        return this.recordResult(executed)
      } catch (error) {
        if (executionSignal.isCallerAborted()) {
          return this.recordResult(this.createAbortedResult<TOutput>(executionSignal.getCallerAbortSignal()))
        }

        const timedOut = executionSignal.isTimedOut()
        const resolvedError = timedOut
          ? (executionSignal.signal?.reason ?? error)
          : error
        lastError = resolvedError
        this.logger.error(`Generation error (attempt ${attempt}/${totalAttempts}):`, resolvedError)

        const retryable = this.isRetryableError(resolvedError, attempt, timedOut)

        if (attempt < totalAttempts && retryable) {
          executionSignal.cleanup()
          this.logger.log(`Retrying in ${Math.round(delayMs)}ms...`)
          await this.waitRetryDelay(delayMs, options.abortSignal)
          delayMs = Math.round(delayMs * AI_RETRY_BACKOFF_MULTIPLIER)
        } else if (exitOnError && typeof process !== 'undefined' && isFunction(process.exit)) {
          process.exit(1)
          break
        } else {
          break
        }
      } finally {
        executionSignal.cleanup()
      }
    }

    return this.recordResult({
      status: 'error',
      completed: false,
      text: '',
      ...(lastError !== undefined ? { error: lastError } : {})
    })
  }

  /**
   * Executes streaming generation via Vercel AI SDK `streamText()` and yields typed `AiStreamEvent` objects
   * (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`).
   *
   * Выполняет потоковую генерацию через `streamText()` Vercel AI SDK и отдаёт типизированные события `AiStreamEvent`
   * (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`).
   * @param createMessages callback constructing `ModelMessage[]` after `onBeforeRequest` runs / функция формирования `ModelMessage[]` после выполнения `onBeforeRequest`
   * @param options stream execution options / параметры выполнения потоковой генерации
   * @returns async generator yielding typed stream events / асинхронный генератор типизированных событий потока
   */
  async* generateFullStream(
    createMessages: () => ModelMessage[],
    options: AiRunnerStreamOptions = {}
  ): AsyncGenerator<AiStreamEvent> {
    const executionSignal = this.createExecutionSignal(options.abortSignal)
    let fullText = ''
    let isRecorded = false

    try {
      if (executionSignal.isCallerAborted()) {
        const aborted = this.recordResult(this.createAbortedResult(executionSignal.getCallerAbortSignal()))
        isRecorded = true
        yield { type: 'finish', result: aborted }
        return
      }

      let model: LanguageModel | undefined

      try {
        model = await this.model.ensure()
      } catch (error) {
        if (executionSignal.isCallerAborted()) {
          const aborted = this.recordResult(this.createAbortedResult(executionSignal.getCallerAbortSignal()))
          isRecorded = true
          yield { type: 'finish', result: aborted }
          return
        }

        const resolvedError = executionSignal.isTimedOut()
          ? (executionSignal.signal?.reason ?? error)
          : error
        this.logger.error('Stream generation error:', resolvedError)
        options.onError?.(resolvedError)
        const recorded = this.recordResult({
          status: 'error',
          completed: false,
          text: '',
          ...(resolvedError !== undefined ? { error: resolvedError } : {})
        })
        isRecorded = true
        yield { type: 'error', error: resolvedError }
        yield { type: 'finish', result: recorded }
        return
      }

      if (executionSignal.isCallerAborted()) {
        const aborted = this.recordResult(this.createAbortedResult(executionSignal.getCallerAbortSignal()))
        isRecorded = true
        yield { type: 'finish', result: aborted }
        return
      }

      if (executionSignal.isTimedOut()) {
        const timeoutError = executionSignal.signal?.reason ?? new Error('AI request timed out.')
        this.logger.error('Stream generation error:', timeoutError)
        options.onError?.(timeoutError)
        const recorded = this.recordResult({
          status: 'error',
          completed: false,
          text: '',
          error: timeoutError
        })
        isRecorded = true
        yield { type: 'error', error: timeoutError }
        yield { type: 'finish', result: recorded }
        return
      }

      if (!model) {
        const noModel = this.recordResult({
          status: 'no-model',
          completed: false,
          text: ''
        })
        isRecorded = true
        yield { type: 'finish', result: noModel }
        return
      }

      let streamError: unknown
      let hasStreamError = false
      let errorNotified = false
      let errorEventYielded = false

      try {
        if (options.onBeforeRequest) {
          await options.onBeforeRequest()

          if (executionSignal.isCallerAborted()) {
            const aborted = this.recordResult(this.createAbortedResult(executionSignal.getCallerAbortSignal()))
            isRecorded = true
            yield { type: 'finish', result: aborted }
            return
          }

          if (executionSignal.isTimedOut()) {
            throw executionSignal.signal?.reason ?? new Error('AI request timed out.')
          }
        }

        const headers = this.config.getHeaders()
        const system = options.system
        const abortSignal = executionSignal.signal
        const toolParams = options.tools

        options.onStart?.()

        const result = streamText({
          maxRetries: this.config.getMaxRetries(),
          ...(this.config.getOptions()),
          ...(toolParams ?? {}),
          ...(headers ? { headers } : {}),
          ...(abortSignal ? { abortSignal } : {}),
          model,
          ...(system ? { system } : {}),
          messages: createMessages(),
          onError: ({ error }) => {
            hasStreamError = true
            streamError = error
            if (!errorNotified) {
              errorNotified = true
              this.logger.error('Stream generation error:', error)
              options.onError?.(error)
            }
          }
        })

        if (isObjectNotArray(result) && 'fullStream' in result && result.fullStream) {
          for await (const part of result.fullStream as AsyncIterable<Record<string, unknown>>) {
            const event = this.toStreamEvent(part)

            if (!event) {
              continue
            }

            if (event.type === 'text') {
              fullText += event.text
            } else if (event.type === 'error') {
              hasStreamError = true
              streamError = event.error
              errorEventYielded = true

              if (!errorNotified) {
                errorNotified = true
                this.logger.error('Stream generation error:', event.error)
                options.onError?.(event.error)
              }
            }

            yield event
          }
        } else {
          for await (const chunk of result.textStream) {
            if (chunk) {
              fullText += chunk
              yield { type: 'text', text: chunk }
            }
          }
        }

        let finalResult: AiGenerateResult<undefined>

        if (executionSignal.isCallerAborted()) {
          finalResult = this.recordResult(
            this.createAbortedResult(executionSignal.getCallerAbortSignal(), fullText)
          )
        } else if (executionSignal.isTimedOut()) {
          const timeoutError = executionSignal.signal?.reason ?? new Error('AI request timed out.')
          if (!errorNotified) {
            errorNotified = true
            this.logger.error('Stream generation error:', timeoutError)
            options.onError?.(timeoutError)
          }
          if (!errorEventYielded) {
            errorEventYielded = true
            yield { type: 'error', error: timeoutError }
          }
          finalResult = this.recordResult({
            status: 'error',
            completed: false,
            text: fullText,
            error: timeoutError
          })
        } else if (hasStreamError) {
          finalResult = this.recordResult({
            status: 'error',
            completed: false,
            text: fullText,
            ...(streamError !== undefined ? { error: streamError } : {})
          })
        } else {
          const metadata = await this.collectStreamMetadata(result)
          finalResult = this.recordResult({
            status: 'success',
            completed: true,
            text: fullText,
            ...metadata
          })
        }

        isRecorded = true
        yield { type: 'finish', result: finalResult }
      } catch (error) {
        if (executionSignal.isCallerAborted()) {
          const finalResult = this.recordResult(
            this.createAbortedResult(executionSignal.getCallerAbortSignal(), fullText)
          )
          isRecorded = true
          yield { type: 'finish', result: finalResult }
          return
        }

        const resolvedError = executionSignal.isTimedOut()
          ? (executionSignal.signal?.reason ?? error)
          : error

        if (!errorNotified) {
          errorNotified = true
          this.logger.error('Stream generation error:', resolvedError)
          options.onError?.(resolvedError)
        }

        const finalResult = this.recordResult({
          status: 'error',
          completed: false,
          text: fullText,
          ...(resolvedError !== undefined ? { error: resolvedError } : {})
        })
        isRecorded = true

        if (!errorEventYielded) {
          yield { type: 'error', error: resolvedError }
        }

        yield { type: 'finish', result: finalResult }
      }
    } finally {
      if (!isRecorded) {
        this.recordResult(
          executionSignal.isCallerAborted()
            ? this.createAbortedResult(executionSignal.getCallerAbortSignal(), fullText)
            : {
                status: 'aborted',
                completed: false,
                text: fullText
              }
        )
      }

      executionSignal.cleanup()
    }
  }

  /**
   * Executes streaming generation via Vercel AI SDK `streamText()`, yields non-empty text chunks,
   * forwards configured tools, and records final `lastResult` metadata (`status`, `usage`, `finishReason`, `error`).
   *
   * Выполняет потоковую генерацию через `streamText()` Vercel AI SDK, отдаёт непустые текстовые фрагменты,
   * пробрасывает настроенные инструменты и сохраняет итоговые метаданные в `lastResult` (`status`, `usage`, `finishReason`, `error`).
   * @param createMessages callback constructing `ModelMessage[]` after `onBeforeRequest` runs / функция формирования `ModelMessage[]` после выполнения `onBeforeRequest`
   * @param options stream execution options / параметры выполнения потоковой генерации
   * @returns async generator yielding text chunks / асинхронный генератор текстовых фрагментов
   */
  async* generateStream(
    createMessages: () => ModelMessage[],
    options: AiRunnerStreamOptions = {}
  ): AsyncGenerator<string> {
    const executionSignal = this.createExecutionSignal(options.abortSignal)
    let fullText = ''
    let isRecorded = false

    try {
      if (executionSignal.isCallerAborted()) {
        this.recordResult(this.createAbortedResult(executionSignal.getCallerAbortSignal()))
        isRecorded = true
        return
      }

      let model: LanguageModel | undefined

      try {
        model = await this.model.ensure()
      } catch (error) {
        if (executionSignal.isCallerAborted()) {
          this.recordResult(this.createAbortedResult(executionSignal.getCallerAbortSignal()))
          isRecorded = true
          return
        }

        const resolvedError = executionSignal.isTimedOut()
          ? (executionSignal.signal?.reason ?? error)
          : error
        this.logger.error('Stream generation error:', resolvedError)
        options.onError?.(resolvedError)
        this.recordResult({
          status: 'error',
          completed: false,
          text: '',
          ...(resolvedError !== undefined ? { error: resolvedError } : {})
        })
        isRecorded = true
        return
      }

      if (executionSignal.isCallerAborted()) {
        this.recordResult(this.createAbortedResult(executionSignal.getCallerAbortSignal()))
        isRecorded = true
        return
      }

      if (executionSignal.isTimedOut()) {
        const timeoutError = executionSignal.signal?.reason ?? new Error('AI request timed out.')
        this.logger.error('Stream generation error:', timeoutError)
        options.onError?.(timeoutError)
        this.recordResult({
          status: 'error',
          completed: false,
          text: '',
          error: timeoutError
        })
        isRecorded = true
        return
      }

      if (!model) {
        this.recordResult({
          status: 'no-model',
          completed: false,
          text: ''
        })
        isRecorded = true
        return
      }

      let streamError: unknown
      let hasStreamError = false
      let errorNotified = false

      try {
        if (options.onBeforeRequest) {
          await options.onBeforeRequest()

          if (executionSignal.isCallerAborted()) {
            this.recordResult(this.createAbortedResult(executionSignal.getCallerAbortSignal()))
            isRecorded = true
            return
          }

          if (executionSignal.isTimedOut()) {
            throw executionSignal.signal?.reason ?? new Error('AI request timed out.')
          }
        }

        const headers = this.config.getHeaders()
        const system = options.system
        const abortSignal = executionSignal.signal
        const toolParams = options.tools

        options.onStart?.()

        const result = streamText({
          maxRetries: this.config.getMaxRetries(),
          ...(this.config.getOptions()),
          ...(toolParams ?? {}),
          ...(headers ? { headers } : {}),
          ...(abortSignal ? { abortSignal } : {}),
          model,
          ...(system ? { system } : {}),
          messages: createMessages(),
          onError: ({ error }) => {
            hasStreamError = true
            streamError = error
            if (!errorNotified) {
              errorNotified = true
              this.logger.error('Stream generation error:', error)
              options.onError?.(error)
            }
          }
        })

        for await (const chunk of result.textStream) {
          if (chunk) {
            fullText += chunk
            yield chunk
          }
        }

        if (executionSignal.isCallerAborted()) {
          this.recordResult(
            this.createAbortedResult(executionSignal.getCallerAbortSignal(), fullText)
          )
        } else if (executionSignal.isTimedOut()) {
          const timeoutError = executionSignal.signal?.reason ?? new Error('AI request timed out.')
          if (!errorNotified) {
            errorNotified = true
            this.logger.error('Stream generation error:', timeoutError)
            options.onError?.(timeoutError)
          }
          this.recordResult({
            status: 'error',
            completed: false,
            text: fullText,
            error: timeoutError
          })
        } else if (hasStreamError) {
          this.recordResult({
            status: 'error',
            completed: false,
            text: fullText,
            ...(streamError !== undefined ? { error: streamError } : {})
          })
        } else {
          const metadata = await this.collectStreamMetadata(result)
          this.recordResult({
            status: 'success',
            completed: true,
            text: fullText,
            ...metadata
          })
        }

        isRecorded = true
      } catch (error) {
        if (executionSignal.isCallerAborted()) {
          this.recordResult(
            this.createAbortedResult(executionSignal.getCallerAbortSignal(), fullText)
          )
          isRecorded = true
          return
        }

        const resolvedError = executionSignal.isTimedOut()
          ? (executionSignal.signal?.reason ?? error)
          : error

        if (!errorNotified) {
          errorNotified = true
          this.logger.error('Stream generation error:', resolvedError)
          options.onError?.(resolvedError)
        }

        this.recordResult({
          status: 'error',
          completed: false,
          text: fullText,
          ...(resolvedError !== undefined ? { error: resolvedError } : {})
        })
        isRecorded = true
      }
    } finally {
      if (!isRecorded) {
        this.recordResult(
          executionSignal.isCallerAborted()
            ? this.createAbortedResult(executionSignal.getCallerAbortSignal(), fullText)
            : {
                status: 'aborted',
                completed: false,
                text: fullText
              }
        )
      }

      executionSignal.cleanup()
    }
  }

  /**
   * Determines whether an error from a failed attempt should be retried.
   * Uses `config.getShouldRetry()` when provided, treats `timeoutMs` expirations as retryable by default,
   * and skips non-retryable client errors (HTTP 400/401/403/404/405/422, `isRetryable === false`, schema/prompt validation errors).
   *
   * Определяет, следует ли повторять попытку после ошибки.
   * Использует `config.getShouldRetry()`, если задан, по умолчанию повторяет запросы при истечении `timeoutMs`,
   * и пропускает неповторяемые ошибки клиента (HTTP 400/401/403/404/405/422, `isRetryable === false`, ошибки валидации схемы/prompt).
   * @param error caught error value / перехваченная ошибка
   * @param attempt 1-based failed attempt index / номер неудачной попытки (с 1)
   * @param isTimedOut whether the attempt failed due to `timeoutMs` / завершилась ли попытка по таймауту `timeoutMs`
   * @returns true if attempt should be retried / true, если попытку следует повторить
   */
  protected isRetryableError(
    error: unknown,
    attempt: number,
    isTimedOut: boolean = false
  ): boolean {
    const customPredicate = this.config.getShouldRetry()

    if (customPredicate) {
      return customPredicate(error, attempt)
    }

    if (isTimedOut) {
      return true
    }

    if (isObjectNotArray(error)) {
      if ('isRetryable' in error && typeof error.isRetryable === 'boolean') {
        return error.isRetryable
      }

      if ('name' in error && isString(error.name) && AI_NON_RETRYABLE_ERROR_NAMES.has(error.name)) {
        return false
      }

      const statusCode = this.extractStatusCode(error)

      if (statusCode !== undefined) {
        if (AI_NON_RETRYABLE_STATUS_CODES.has(statusCode)) {
          return false
        }

        if (statusCode === 408 || statusCode === 409 || statusCode === 429 || statusCode >= 500) {
          return true
        }
      }
    }

    return true
  }

  /**
   * Adds token counts from a completed request into cumulative `totalUsage`.
   *
   * Добавляет счётчики токенов завершённого запроса к суммарной статистике `totalUsage`.
   * @param usage token usage reported by provider / статистика токенов от провайдера
   */
  protected accumulateUsage(usage?: LanguageModelUsage): void {
    if (!usage) {
      return
    }

    const inputTokens = this.toNonNegativeNumber(usage.inputTokens)
    const outputTokens = this.toNonNegativeNumber(usage.outputTokens)
    const totalTokens = usage.totalTokens !== undefined
      ? this.toNonNegativeNumber(usage.totalTokens)
      : inputTokens + outputTokens

    this.totalUsage = {
      inputTokens: this.totalUsage.inputTokens + inputTokens,
      outputTokens: this.totalUsage.outputTokens + outputTokens,
      totalTokens: this.totalUsage.totalTokens + totalTokens,
      requests: this.totalUsage.requests + 1
    }
  }

  /**
   * Safely resolves optional metadata promises (`finishReason`, `usage`, `toolCalls`, `toolResults`, `responseMessages`)
   * from a completed `StreamTextResult`.
   *
   * Безопасно извлекает метаданные (`finishReason`, `usage`, `toolCalls`, `toolResults`, `responseMessages`)
   * из завершённого `StreamTextResult`.
   * @param result completed Vercel AI SDK stream result / завершённый результат потока Vercel AI SDK
   * @returns extracted stream metadata / извлечённые метаданные потока
   */
  protected async collectStreamMetadata(
    result: StreamTextResult<ToolSet, Record<string, unknown>, never> | unknown
  ): Promise<Partial<AiGenerateResult<undefined>>> {
    if (!isObjectNotArray(result)) {
      return {}
    }

    const metadata: Partial<AiGenerateResult<undefined>> = {}

    try {
      if ('finishReason' in result && result.finishReason !== undefined) {
        metadata.finishReason = await (result.finishReason as PromiseLike<FinishReason>)
      }

      if ('usage' in result && result.usage !== undefined) {
        metadata.usage = await (result.usage as PromiseLike<LanguageModelUsage>)
      }

      if ('toolCalls' in result && result.toolCalls !== undefined) {
        const toolCalls = await (result.toolCalls as PromiseLike<Array<TypedToolCall<ToolSet>>>)
        if (isArray(toolCalls) && toolCalls.length > 0) {
          metadata.toolCalls = [...toolCalls]
        }
      }

      if ('toolResults' in result && result.toolResults !== undefined) {
        const toolResults = await (result.toolResults as PromiseLike<Array<TypedToolResult<ToolSet>>>)
        if (isArray(toolResults) && toolResults.length > 0) {
          metadata.toolResults = [...toolResults]
        }
      }

      if ('responseMessages' in result && result.responseMessages !== undefined) {
        const responseMessages = await (result.responseMessages as PromiseLike<ModelMessage[]>)
        if (isArray(responseMessages) && responseMessages.length > 0) {
          metadata.responseMessages = [...responseMessages]
        }
      }
    } catch {
      // Metadata promises may reject if the stream implementation omits them or closes abruptly
    }

    return metadata
  }

  /**
   * Builds an `'aborted'` `AiGenerateResult` capturing any abort signal reason and partial text.
   *
   * Формирует результат `AiGenerateResult` со статусом `'aborted'`, сохраняя причину отмены и частичный текст.
   * @param abortSignal abort signal that triggered cancellation / сигнал отмены
   * @param text optional partial text collected before cancellation / опциональный частичный текст до отмены
   * @returns aborted generation result / результат отменённой генерации
   */
  protected createAbortedResult<TOutput = undefined>(
    abortSignal?: AbortSignal,
    text: string = ''
  ): AiGenerateResult<TOutput> {
    return {
      status: 'aborted',
      completed: false,
      text,
      ...(abortSignal?.reason !== undefined ? { error: abortSignal.reason } : {})
    }
  }

  /**
   * Builds an execution `AbortSignal` combining optional external and configured `options.abortSignal`s with `timeoutMs`.
   *
   * Формирует `AbortSignal` выполнения, объединяя внешний и конфигурационный сигналы отмены с `timeoutMs`.
   * @param externalSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns combined execution signal context / контекст объединённого сигнала выполнения
   */
  protected createExecutionSignal(externalSignal?: AbortSignal): AiExecutionSignalContext {
    const configSignal = this.config.getOptions().abortSignal
    const callerSignals: AbortSignal[] = []

    if (externalSignal) {
      callerSignals.push(externalSignal)
    }

    if (configSignal && configSignal !== externalSignal) {
      callerSignals.push(configSignal)
    }

    const getCallerAbortSignal = (): AbortSignal | undefined => callerSignals.find(signal => signal.aborted)
    const isCallerAborted = (): boolean => getCallerAbortSignal() !== undefined
    const timeoutMs = this.config.getTimeoutMs()

    if (!timeoutMs && callerSignals.length <= 1) {
      return {
        ...(callerSignals[0] ? { signal: callerSignals[0] } : {}),
        isCallerAborted,
        getCallerAbortSignal,
        isTimedOut: () => false,
        cleanup: () => {}
      }
    }

    const controller = new AbortController()
    let timedOut = false
    const listeners: Array<{ signal: AbortSignal, handler: () => void }> = []

    for (const signal of callerSignals) {
      if (signal.aborted) {
        controller.abort(signal.reason)
        break
      }

      const handler = (): void => {
        if (!controller.signal.aborted) {
          controller.abort(signal.reason)
        }
      }

      signal.addEventListener('abort', handler, { once: true })
      listeners.push({ signal, handler })
    }

    const timer = controller.signal.aborted || !timeoutMs
      ? undefined
      : setTimeout(() => {
          timedOut = true
          if (!controller.signal.aborted) {
            controller.abort(new Error(`AI request timed out after ${timeoutMs}ms.`))
          }
        }, timeoutMs)

    return {
      signal: controller.signal,
      isCallerAborted,
      getCallerAbortSignal,
      isTimedOut: () => timedOut,
      cleanup: () => {
        if (timer !== undefined) {
          clearTimeout(timer)
        }
        for (const { signal, handler } of listeners) {
          signal.removeEventListener('abort', handler)
        }
      }
    }
  }

  /**
   * Invokes Vercel AI SDK `generateText()` for a single attempt and extracts text, structured output, usage,
   * finish reason, and tool execution details.
   *
   * Вызывает `generateText()` Vercel AI SDK для одной попытки и извлекает текст, структурированный вывод,
   * расход токенов, причину завершения и детали вызова инструментов.
   * @param model active language model / активная языковая модель
   * @param messages message array to send / массив сообщений для отправки
   * @param options generation execution options / параметры выполнения генерации
   * @returns completed generation result / результат успешной генерации
   */
  protected async executeGenerateText<TOutput = undefined>(
    model: LanguageModel,
    messages: ModelMessage[],
    options: AiRunnerGenerateOptions<TOutput>
  ): Promise<AiGenerateResult<TOutput>> {
    const headers = this.config.getHeaders()
    const system = options.system
    const abortSignal = options.abortSignal
    const toolParams = options.tools
    const output = options.output

    const result = await generateText({
      ...(this.config.getOptions()),
      ...(toolParams ?? {}),
      ...(output ? { output } : {}),
      maxRetries: 0,
      ...(headers ? { headers } : {}),
      ...(abortSignal ? { abortSignal } : {}),
      model,
      ...(system ? { system } : {}),
      messages
    })

    const text = result.text ?? ''
    const parsedOutput = output
      ? (result.output as TOutput)
      : undefined

    return {
      status: 'success',
      completed: true,
      text,
      ...(parsedOutput !== undefined ? { output: parsedOutput } : {}),
      ...(result.finishReason !== undefined ? { finishReason: result.finishReason } : {}),
      ...(result.usage !== undefined ? { usage: result.usage } : {}),
      ...(isArray(result.toolCalls) && result.toolCalls.length > 0
        ? { toolCalls: [...(result.toolCalls as Array<TypedToolCall<ToolSet>>)] }
        : {}),
      ...(isArray(result.toolResults) && result.toolResults.length > 0
        ? { toolResults: [...(result.toolResults as Array<TypedToolResult<ToolSet>>)] }
        : {}),
      ...(isArray(result.responseMessages) && result.responseMessages.length > 0
        ? { responseMessages: [...(result.responseMessages as ModelMessage[])] }
        : {})
    }
  }

  /**
   * Extracts an HTTP status code from an error object (`statusCode`, `status`, or nested `cause`).
   *
   * Извлекает HTTP-код статуса из объекта ошибки (`statusCode`, `status` или вложенного `cause`).
   * @param error error object / объект ошибки
   * @returns HTTP status code or undefined / HTTP-код статуса или undefined
   */
  protected extractStatusCode(error: Record<string, unknown>): number | undefined {
    if ('statusCode' in error && typeof error.statusCode === 'number') {
      return error.statusCode
    }

    if ('status' in error && typeof error.status === 'number') {
      return error.status
    }

    if ('cause' in error && isObjectNotArray(error.cause)) {
      return this.extractStatusCode(error.cause)
    }

    return undefined
  }

  /**
   * Stores a result snapshot in `lastResult`, accumulates `totalUsage` on success, and returns it unchanged.
   *
   * Сохраняет снимок результата в `lastResult`, добавляет расход токенов в `totalUsage` при успехе и возвращает результат.
   * @param result generation result to store / результат генерации для сохранения
   * @returns stored generation result / сохранённый результат генерации
   */
  protected recordResult<TOutput = undefined>(
    result: AiGenerateResult<TOutput>
  ): AiGenerateResult<TOutput> {
    this.lastResult = result as AiGenerateResult<unknown>

    if (result.completed && result.usage) {
      this.accumulateUsage(result.usage)
    }

    return result
  }

  /**
   * Normalizes an arbitrary numeric input into a non-negative finite number.
   *
   * Нормализует числовое значение в неотрицательное конечное число.
   * @param value candidate numeric value / исходное числовое значение
   * @returns non-negative finite number / неотрицательное конечное число
   */
  protected toNonNegativeNumber(value?: number): number {
    return typeof value === 'number' && Number.isFinite(value) && value > 0
      ? value
      : 0
  }

  /**
   * Maps a raw Vercel AI SDK `fullStream` chunk into a normalized `AiStreamEvent`, or `undefined` if irrelevant.
   *
   * Преобразует сырой элемент `fullStream` Vercel AI SDK в нормализованное событие `AiStreamEvent` или `undefined`.
   * @param part raw fullStream part / сырой элемент fullStream
   * @returns normalized stream event or undefined / нормализованное событие потока или undefined
   */
  protected toStreamEvent(part: Record<string, unknown>): AiStreamEvent | undefined {
    const type = part.type

    if (type === 'text-delta') {
      const text = isString(part.text)
        ? part.text
        : isString(part.textDelta)
          ? part.textDelta
          : ''

      return text.length > 0 ? { type: 'text', text } : undefined
    }

    if (type === 'reasoning-delta' || type === 'reasoning') {
      const text = isString(part.text)
        ? part.text
        : isString(part.textDelta)
          ? part.textDelta
          : ''

      return text.length > 0 ? { type: 'reasoning', text } : undefined
    }

    if (type === 'tool-call') {
      return {
        type: 'tool-call',
        toolCall: part as unknown as TypedToolCall<ToolSet>
      }
    }

    if (type === 'tool-result') {
      return {
        type: 'tool-result',
        toolResult: part as unknown as TypedToolResult<ToolSet>
      }
    }

    if (type === 'error') {
      return {
        type: 'error',
        error: part.error
      }
    }

    return undefined
  }

  /**
   * Waits for the retry backoff duration while waking immediately and clearing timers if a caller `AbortSignal` cancels.
   *
   * Ожидает задержку перед повторной попыткой, немедленно завершая ожидание и очищая таймер при отмене по `AbortSignal`.
   * @param delayMs delay duration in milliseconds / длительность задержки в миллисекундах
   * @param externalSignal optional external abort signal / опциональный внешний сигнал отмены
   */
  protected async waitRetryDelay(
    delayMs: number,
    externalSignal?: AbortSignal
  ): Promise<void> {
    const configSignal = this.config.getOptions().abortSignal
    const signals: AbortSignal[] = []

    if (externalSignal) {
      signals.push(externalSignal)
    }

    if (configSignal && configSignal !== externalSignal) {
      signals.push(configSignal)
    }

    if (signals.length === 0) {
      await sleep(delayMs)
      return
    }

    if (signals.some(signal => signal.aborted)) {
      return
    }

    await new Promise<void>((resolve) => {
      const listeners: Array<{ signal: AbortSignal, handler: () => void }> = []

      const cleanup = (): void => {
        for (const { signal, handler } of listeners) {
          signal.removeEventListener('abort', handler)
        }
      }

      const timer = setTimeout(() => {
        cleanup()
        resolve()
      }, delayMs)

      for (const signal of signals) {
        const handler = (): void => {
          clearTimeout(timer)
          cleanup()
          resolve()
        }
        signal.addEventListener('abort', handler, { once: true })
        listeners.push({ signal, handler })
      }
    })
  }
}
