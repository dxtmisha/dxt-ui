import { isArray, isFunction, isObjectNotArray, isString } from '@dxtmisha/functional-basic'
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
import { linkAbortSignals } from '../../functions/linkAbortSignals'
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

/**
 * Combined execution abort signal context for caller cancellation /
 * Контекст объединённого сигнала отмены вызывающего кода
 */
type AiExecutionSignalContext = {
  /** Combined abort signal passed to Vercel AI SDK / Объединённый сигнал отмены для Vercel AI SDK */
  signal?: AbortSignal

  /** Checks whether cancellation was triggered by an external or config caller signal / Проверяет, вызвана ли отмена внешним сигналом */
  isCallerAborted: () => boolean

  /** Returns the first caller signal that triggered cancellation, if any / Возвращает первый сработавший внешний сигнал отмены */
  getCallerAbortSignal: () => AbortSignal | undefined

  /** Detaches external signal listeners / Снимает слушатели сигналов */
  cleanup: () => void
}

/**
 * Executes text, structured-output, tool-calling, and streaming generation requests
 * against a resolved Vercel AI SDK `LanguageModel`.
 * Encapsulates model resolution, pre-request hooks (such as image compression), `maxRetries` forwarding,
 * abort signal and timeout forwarding, token usage and finish-reason metadata collection, and diagnostic logging.
 *
 * Выполняет запросы текстовой, структурированной, инструментальной и потоковой генерации через `LanguageModel` Vercel AI SDK.
 * Инкапсулирует инициализацию модели, хуки перед запросом (например, сжатие изображений), проброс `maxRetries`,
 * сигнала отмены и таймаута, сбор метаданных (`usage`, `finishReason`) и логирование.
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
   * Executes non-streaming generation via Vercel AI SDK `generateText()` with `maxRetries` forwarding,
   * optional structured `output`, optional `tools`/`stopWhen`, request timeout,
   * and full status/usage/error reporting.
   *
   * Выполняет непотоковую генерацию через `generateText()` Vercel AI SDK с пробросом `maxRetries`,
   * опциональным структурированным `output`, инструментами `tools`/`stopWhen`, таймаутом запроса
   * и полным отчётом о статусе, токенах и ошибках.
   * @param createMessages callback constructing `ModelMessage[]` after `onBeforeRequest` runs / функция формирования `ModelMessage[]` после выполнения `onBeforeRequest`
   * @param options generation execution options / параметры выполнения генерации
   * @returns structured generation result / структурированный результат генерации
   */
  async generate<TOutput = undefined>(
    createMessages: () => ModelMessage[],
    options: AiRunnerGenerateOptions<TOutput> = {}
  ): Promise<AiGenerateResult<TOutput>> {
    const exitOnError = options.exitOnError ?? false
    const executionSignal = this.createExecutionSignal(options.abortSignal)

    try {
      if (executionSignal.isCallerAborted()) {
        return this.recordResult(this.createAbortedResult<TOutput>(executionSignal.getCallerAbortSignal()))
      }

      const model = await this.model.ensure()

      if (executionSignal.isCallerAborted()) {
        return this.recordResult(this.createAbortedResult<TOutput>(executionSignal.getCallerAbortSignal()))
      }

      if (!model) {
        return this.recordResult({
          status: 'no-model',
          completed: false,
          text: ''
        })
      }

      if (options.onBeforeRequest) {
        await options.onBeforeRequest()

        if (executionSignal.isCallerAborted()) {
          return this.recordResult(this.createAbortedResult<TOutput>(executionSignal.getCallerAbortSignal()))
        }
      }

      this.logger.log('Generating')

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

      const failedResult = this.recordResult<TOutput>({
        status: 'error',
        completed: false,
        text: '',
        ...(error !== undefined ? { error } : {})
      })
      this.logger.error('Generation error:', error)

      if (exitOnError && typeof process !== 'undefined' && isFunction(process.exit)) {
        process.exit(1)
      }

      return failedResult
    } finally {
      executionSignal.cleanup()
    }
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
    yield* this.executeStream(createMessages, options, true)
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
    for await (const event of this.executeStream(createMessages, options, false)) {
      if (event.type === 'text') {
        yield event.text
      }
    }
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

    const [
      finishReasonSettled,
      usageSettled,
      toolCallsSettled,
      toolResultsSettled,
      responseMessagesSettled
    ] = await Promise.allSettled([
      'finishReason' in result && result.finishReason !== undefined
        ? Promise.resolve(result.finishReason as PromiseLike<FinishReason>)
        : Promise.resolve(undefined),
      'usage' in result && result.usage !== undefined
        ? Promise.resolve(result.usage as PromiseLike<LanguageModelUsage>)
        : Promise.resolve(undefined),
      'toolCalls' in result && result.toolCalls !== undefined
        ? Promise.resolve(result.toolCalls as PromiseLike<Array<TypedToolCall<ToolSet>>>)
        : Promise.resolve(undefined),
      'toolResults' in result && result.toolResults !== undefined
        ? Promise.resolve(result.toolResults as PromiseLike<Array<TypedToolResult<ToolSet>>>)
        : Promise.resolve(undefined),
      'responseMessages' in result && result.responseMessages !== undefined
        ? Promise.resolve(result.responseMessages as PromiseLike<ModelMessage[]>)
        : Promise.resolve(undefined)
    ])

    const metadata: Partial<AiGenerateResult<undefined>> = {}

    if (finishReasonSettled.status === 'fulfilled' && finishReasonSettled.value !== undefined) {
      metadata.finishReason = finishReasonSettled.value
    }

    if (usageSettled.status === 'fulfilled' && usageSettled.value !== undefined) {
      metadata.usage = usageSettled.value
    }

    if (
      toolCallsSettled.status === 'fulfilled'
      && isArray(toolCallsSettled.value)
      && toolCallsSettled.value.length > 0
    ) {
      metadata.toolCalls = [...toolCallsSettled.value]
    }

    if (
      toolResultsSettled.status === 'fulfilled'
      && isArray(toolResultsSettled.value)
      && toolResultsSettled.value.length > 0
    ) {
      metadata.toolResults = [...toolResultsSettled.value]
    }

    if (
      responseMessagesSettled.status === 'fulfilled'
      && isArray(responseMessagesSettled.value)
      && responseMessagesSettled.value.length > 0
    ) {
      metadata.responseMessages = [...responseMessagesSettled.value]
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
   * Builds an execution `AbortSignal` combining optional external and configured `options.abortSignal`s.
   *
   * Формирует `AbortSignal` выполнения, объединяя внешний и конфигурационный сигналы отмены.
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

    if (callerSignals.length <= 1) {
      return {
        ...(callerSignals[0] ? { signal: callerSignals[0] } : {}),
        isCallerAborted,
        getCallerAbortSignal,
        cleanup: () => {}
      }
    }

    const linked = linkAbortSignals(callerSignals)

    return {
      signal: linked.controller.signal,
      isCallerAborted,
      getCallerAbortSignal,
      cleanup: linked.cleanup
    }
  }

  /**
   * Builds shared Vercel AI SDK request options (`maxRetries`, headers, timeout, abort signal, tools, system prompt).
   *
   * Формирует общие параметры запроса Vercel AI SDK (`maxRetries`, заголовки, таймаут, сигнал отмены, инструменты, системный prompt).
   * @param model active language model / активная языковая модель
   * @param messages message array to send / массив сообщений для отправки
   * @param options shared request options / общие параметры запроса
   * @returns normalized request payload for `generateText()` / `streamText()` / нормализованный объект параметров запроса
   */
  protected createRequestParams(
    model: LanguageModel,
    messages: ModelMessage[],
    options: Pick<AiRunnerStreamOptions, 'system' | 'tools' | 'abortSignal'>
  ): Parameters<typeof generateText>[0] {
    const configOptions = this.config.getOptions()
    const maxRetries = configOptions.maxRetries ?? this.config.getMaxRetries()
    const headers = this.config.getHeaders()
    const timeoutMs = this.config.getTimeoutMs()

    return {
      ...configOptions,
      maxRetries,
      ...(options.tools ?? {}),
      ...(headers ? { headers } : {}),
      ...(options.abortSignal ? { abortSignal: options.abortSignal } : {}),
      ...(timeoutMs !== undefined ? { timeout: timeoutMs } : {}),
      model,
      ...(options.system ? { system: options.system } : {}),
      messages
    }
  }

  /**
   * Invokes Vercel AI SDK `generateText()` and extracts text, structured output, usage,
   * finish reason, and tool execution details.
   *
   * Вызывает `generateText()` Vercel AI SDK и извлекает текст, структурированный вывод,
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
    const output = options.output

    const result = await generateText({
      ...this.createRequestParams(model, messages, options),
      ...(output ? { output } : {})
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
   * Executes unified streaming lifecycle via Vercel AI SDK `streamText()` for both `generateFullStream()` and `generateStream()`.
   *
   * Выполняет единый жизненный цикл потоковой генерации через `streamText()` Vercel AI SDK для `generateFullStream()` и `generateStream()`.
   * @param createMessages callback constructing `ModelMessage[]` after `onBeforeRequest` runs / функция формирования `ModelMessage[]` после `onBeforeRequest`
   * @param options stream execution options / параметры выполнения потока
   * @param preferFullStream whether to consume `result.stream` / `result.fullStream` when available / использовать ли `result.stream` / `result.fullStream` при наличии
   * @returns async generator yielding typed stream events / асинхронный генератор типизированных событий потока
   */
  protected async* executeStream(
    createMessages: () => ModelMessage[],
    options: AiRunnerStreamOptions,
    preferFullStream: boolean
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

        this.logger.error('Stream generation error:', error)
        options.onError?.(error)
        const recorded = this.recordResult({
          status: 'error',
          completed: false,
          text: '',
          ...(error !== undefined ? { error } : {})
        })
        isRecorded = true
        yield { type: 'error', error }
        yield { type: 'finish', result: recorded }
        return
      }

      if (executionSignal.isCallerAborted()) {
        const aborted = this.recordResult(this.createAbortedResult(executionSignal.getCallerAbortSignal()))
        isRecorded = true
        yield { type: 'finish', result: aborted }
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

      const notifyError = (error: unknown): void => {
        if (!errorNotified) {
          errorNotified = true
          this.logger.error('Stream generation error:', error)
          options.onError?.(error)
        }
      }

      try {
        if (options.onBeforeRequest) {
          await options.onBeforeRequest()

          if (executionSignal.isCallerAborted()) {
            const aborted = this.recordResult(this.createAbortedResult(executionSignal.getCallerAbortSignal()))
            isRecorded = true
            yield { type: 'finish', result: aborted }
            return
          }
        }

        options.onStart?.()

        const result = streamText({
          ...this.createRequestParams(model, createMessages(), {
            ...options,
            abortSignal: executionSignal.signal
          }),
          onError: ({ error }) => {
            if (executionSignal.isCallerAborted()) {
              return
            }

            hasStreamError = true
            streamError = error
            notifyError(error)
          }
        })

        const eventStream = preferFullStream && isObjectNotArray(result)
          ? (('stream' in result && result.stream) || ('fullStream' in result && result.fullStream))
          : undefined

        if (eventStream) {
          for await (const part of eventStream as AsyncIterable<Record<string, unknown>>) {
            const event = this.toStreamEvent(part)

            if (!event) {
              continue
            }

            if (event.type === 'text') {
              fullText += event.text
            } else if (event.type === 'error') {
              if (executionSignal.isCallerAborted()) {
                continue
              }

              hasStreamError = true
              streamError = event.error
              errorEventYielded = true
              notifyError(event.error)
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
          isRecorded = true
        } else if (hasStreamError) {
          finalResult = this.recordResult({
            status: 'error',
            completed: false,
            text: fullText,
            ...(streamError !== undefined ? { error: streamError } : {})
          })
          isRecorded = true

          if (!errorEventYielded) {
            errorEventYielded = true
            yield { type: 'error', error: streamError }
          }
        } else {
          const metadata = await this.collectStreamMetadata(result)
          finalResult = this.recordResult({
            status: 'success',
            completed: true,
            text: fullText,
            ...metadata
          })
          isRecorded = true
        }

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

        notifyError(error)

        const finalResult = this.recordResult({
          status: 'error',
          completed: false,
          text: fullText,
          ...(error !== undefined ? { error } : {})
        })
        isRecorded = true

        if (!errorEventYielded) {
          yield { type: 'error', error }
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
   * Maps a raw Vercel AI SDK `stream` / `fullStream` chunk into a normalized `AiStreamEvent`, or `undefined` if irrelevant.
   *
   * Преобразует сырой элемент `stream` / `fullStream` Vercel AI SDK в нормализованное событие `AiStreamEvent` или `undefined`.
   * @param part raw stream part / сырой элемент потока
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
}
