import { isArray, isObjectNotArray } from '@dxtmisha/functional-basic'
import type { ModelMessage } from 'ai'
import { AiBase } from './Ai/AiBase'
import { AiMessages } from './Ai/AiMessages'
import { toAiOutput } from '../functions/toAiOutput'
import type {
  AiChatCallbacks,
  AiChatConcurrency,
  AiChatConfigOptions,
  AiChatSnapshot,
  AiChatStatus,
  AiGenerateResult,
  AiMessageMeta,
  AiObjectSchema,
  AiStreamEvent
} from '../types/aiTypes'

/**
 * Stateful multi-turn AI chat client extending `AiBase` with conversation history (`AiMessages`),
 * structured result & schema output (`sendResult`, `sendObject`, `sendObjectResult`, `regenerateResult`),
 * typed event streaming (`sendFullStream`, `regenerateFullStream`), message editing (`editMessage*`),
 * concurrency control (`reject`, `abort-previous`, `queue`, `allow`), lifecycle callbacks,
 * session serialization (`toJSON`, `fromJSON`), partial-on-abort commit, and request cancellation (`abort()`).
 * Works seamlessly with SDK providers, HTTP/SSE endpoint providers (`aiProviderEndpoint`), and CLI providers.
 *
 * Многоходовый AI чат-клиент, расширяющий `AiBase` историей диалога (`AiMessages`),
 * структурированным выводом (`sendResult`, `sendObject`, `sendObjectResult`, `regenerateResult`),
 * потоком типизированных событий (`sendFullStream`, `regenerateFullStream`), редактированием сообщений (`editMessage*`),
 * контролем конкурентности (`reject`, `abort-previous`, `queue`, `allow`), хуками жизненного цикла,
 * сериализацией сессии (`toJSON`, `fromJSON`), сохранением частичного ответа при отмене и отменой запросов (`abort()`).
 * Совместим с SDK-провайдерами, HTTP/SSE-эндпоинтами (`aiProviderEndpoint`) и CLI-провайдерами.
 */
export class AiChat extends AiBase {
  /** Conversation message history manager (lazily initialized unless pre-configured) / Менеджер истории сообщений диалога (ленивая инициализация, если не задана заранее) */
  protected messages?: AiMessages

  /** Active abort controllers for currently executing requests / Активные контроллеры отмены для текущих выполняемых запросов */
  protected readonly activeControllers: Set<AbortController> = new Set()

  /** Current chat lifecycle status / Текущий статус жизненного цикла чата */
  protected status: AiChatStatus = 'idle'

  /** Concurrency policy for overlapping chat requests / Политика конкурентности для одновременных запросов чата */
  protected concurrency: AiChatConcurrency = 'reject'

  /** Whether partial streamed assistant text is committed on abort / Сохранять ли частичный текст потока в историю при отмене */
  protected commitPartialOnAbort: boolean = false

  /** Optional lifecycle event callbacks / Опциональные колбэки жизненного цикла чата */
  protected callbacks: AiChatCallbacks = {}

  /** Tail promise for sequential request queuing when `concurrency === 'queue'` / Хвост очереди промисов при `concurrency === 'queue'` */
  protected queueTail: Promise<void> = Promise.resolve()

  /**
   * Constructor initializes chat configuration, optional initial conversation history,
   * concurrency policy, partial-abort flag, and lifecycle callbacks.
   *
   * Конструктор инициализирует конфигурацию чата, опциональную начальную историю сообщений,
   * политику конкурентности, флаг сохранения при отмене и колбэки жизненного цикла.
   * @param config chat client configuration options / параметры конфигурации чат-клиента
   */
  constructor(config: AiChatConfigOptions = {}) {
    const {
      messages,
      maxMessages,
      trimToUserStart,
      concurrency,
      commitPartialOnAbort,
      callbacks,
      ...baseConfig
    } = config
    super(baseConfig)

    if (messages !== undefined || maxMessages !== undefined || trimToUserStart !== undefined) {
      this.messages = new AiMessages(messages, maxMessages, trimToUserStart)
    }

    if (concurrency !== undefined) {
      this.concurrency = concurrency
    }

    if (commitPartialOnAbort !== undefined) {
      this.commitPartialOnAbort = commitPartialOnAbort
    }

    if (callbacks) {
      this.callbacks = { ...callbacks }
    }
  }

  /**
   * Checks whether partial streamed text will be committed to history when a stream is aborted.
   *
   * Проверяет, сохраняется ли частичный текст потока в историю при отмене запроса.
   * @returns true if partial text is committed on abort / true, если частичный текст сохраняется при отмене
   */
  isCommitPartialOnAbort(): boolean {
    return this.commitPartialOnAbort
  }

  /**
   * Checks whether at least one chat generation or stream request is currently in progress.
   *
   * Проверяет, выполняется ли в данный момент хотя бы один запрос генерации или потоковой передачи в чате.
   * @returns true if a request is active / true, если запрос выполняется
   */
  isGenerating(): boolean {
    return this.activeControllers.size > 0
  }

  /**
   * Returns a shallow copy of the registered lifecycle callbacks.
   *
   * Возвращает поверхностную копию зарегистрированных колбэков жизненного цикла.
   * @returns lifecycle callbacks copy / копия колбэков жизненного цикла
   */
  getCallbacks(): AiChatCallbacks {
    return { ...this.callbacks }
  }

  /**
   * Returns the active concurrency policy for overlapping chat requests.
   *
   * Возвращает текущую политику конкурентности для одновременных запросов чата.
   * @returns concurrency policy / политика конкурентности
   */
  getConcurrency(): AiChatConcurrency {
    return this.concurrency
  }

  /**
   * Returns the `AiMessages` history manager instance for reading, adding, trimming, and resetting conversation messages.
   *
   * Возвращает экземпляр менеджера истории `AiMessages` для чтения, добавления, ограничения и очистки сообщений диалога.
   * @returns messages history manager instance / экземпляр менеджера истории сообщений
   */
  getMessages(): AiMessages {
    if (!this.messages) {
      this.messages = new AiMessages()
    }

    return this.messages
  }

  /**
   * Returns the current chat lifecycle status (`'idle'`, `'loading'`, `'streaming'`, or `'error'`).
   *
   * Возвращает текущий статус жизненного цикла чата (`'idle'`, `'loading'`, `'streaming'` или `'error'`).
   * @returns current chat status / текущий статус чата
   */
  getStatus(): AiChatStatus {
    return this.status
  }

  /**
   * Replaces registered lifecycle callbacks.
   *
   * Заменяет зарегистрированные колбэки жизненного цикла.
   * @param callbacks lifecycle callback map / словарь колбэков жизненного цикла
   * @returns current instance / текущий экземпляр
   */
  setCallbacks(callbacks: AiChatCallbacks = {}): this {
    this.callbacks = { ...callbacks }
    return this
  }

  /**
   * Enables or disables committing partial streamed assistant text when a stream is aborted.
   *
   * Включает или отключает сохранение частичного текста ответа при отмене потока.
   * @param commitPartialOnAbort whether to commit partial text on abort / сохранять ли частичный текст при отмене
   * @returns current instance / текущий экземпляр
   */
  setCommitPartialOnAbort(commitPartialOnAbort: boolean): this {
    this.commitPartialOnAbort = commitPartialOnAbort
    return this
  }

  /**
   * Sets the concurrency policy for overlapping chat requests (`'reject'`, `'abort-previous'`, `'queue'`, or `'allow'`).
   *
   * Устанавливает политику конкурентности для одновременных запросов чата (`'reject'`, `'abort-previous'`, `'queue'` или `'allow'`).
   * @param concurrency target concurrency policy / целевая политика конкурентности
   * @returns current instance / текущий экземпляр
   */
  setConcurrency(concurrency: AiChatConcurrency): this {
    this.concurrency = concurrency
    return this
  }

  /**
   * Clears system prompt, input attachments (`images`, `files`, `contents`), and conversation message history.
   *
   * Очищает системный prompt, вложения ввода (`images`, `files`, `contents`) и историю сообщений диалога.
   * @returns current instance / текущий экземпляр
   */
  override reset(): this {
    super.reset()
    this.messages?.reset()
    this.notifyMessagesChange()

    if (!this.isGenerating()) {
      this.setStatus('idle')
    }

    return this
  }

  /**
   * Clears only the conversation message history while preserving system prompt, tools, and configuration.
   *
   * Очищает только историю сообщений диалога, сохраняя системный prompt, инструменты и конфигурацию.
   * @returns current instance / текущий экземпляр
   */
  resetMessages(): this {
    this.messages?.reset()
    this.notifyMessagesChange()

    if (!this.isGenerating()) {
      this.setStatus('idle')
    }

    return this
  }

  /**
   * Aborts all currently active `send*()`, `regenerate*()`, and `editMessage*()` requests.
   *
   * Отменяет все выполняющиеся в данный момент запросы `send*()`, `regenerate*()` и `editMessage*()`.
   * @param reason optional abort reason / опциональная причина отмены
   * @returns current instance / текущий экземпляр
   */
  abort(reason?: unknown): this {
    for (const controller of this.activeControllers) {
      if (!controller.signal.aborted) {
        controller.abort(reason)
      }
    }

    return this
  }

  /**
   * Edits a past `'user'` message at the given index, truncates all subsequent turns upon success,
   * and generates a new assistant reply.
   *
   * Редактирует прошлое сообщение `'user'` по указанному индексу, отбрасывает все последующие ходы при успехе
   * и генерирует новый ответ ассистента.
   * @param index zero-based index of the target `'user'` message / индекс редактируемого сообщения пользователя (с 0)
   * @param contents updated user message text / обновлённый текст сообщения пользователя
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns regenerated assistant response text / сгенерированный текст ответа ассистента
   */
  async editMessage(
    index: number,
    contents: string,
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<string> {
    const result = await this.editMessageResult(index, contents, exitOnError, abortSignal)
    return result.text
  }

  /**
   * Edits a past `'user'` message at the given index and returns the full `AiGenerateResult`,
   * atomically updating history from that point only when generation succeeds.
   *
   * Редактирует прошлое сообщение `'user'` по указанному индексу и возвращает полный `AiGenerateResult`,
   * атомарно обновляя историю с этой точки только при успешной генерации.
   * @param index zero-based index of the target `'user'` message / индекс редактируемого сообщения пользователя (с 0)
   * @param contents updated user message text / обновлённый текст сообщения пользователя
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns full generation result / полный результат генерации
   */
  async editMessageResult(
    index: number,
    contents: string,
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<AiGenerateResult> {
    const slot = await this.acquireTurnSlot()

    if (!slot.allowed) {
      return this.createBusyResult()
    }

    try {
      const targetEntry = this.getMessages().getEntry(index)

      if (!targetEntry || targetEntry.message.role !== 'user') {
        const errorResult: AiGenerateResult = {
          status: 'error',
          completed: false,
          text: '',
          error: new Error(`Cannot edit message: index ${index} does not reference a user message.`)
        }
        this.callbacks.onError?.(errorResult.error)
        return errorResult
      }

      const abortContext = this.createAbortContext(abortSignal)
      const prefixHistory = this.getMessages().get().slice(0, index)
      let editedUserMessage: ModelMessage | undefined

      this.setStatus('loading')

      try {
        const result = await this.getRunner().generate(
          () => {
            editedUserMessage = this.createUserMessage(contents)
            return [...prefixHistory, editedUserMessage]
          },
          {
            system: this.prompt?.toSystem(),
            tools: this.getToolParams(),
            exitOnError,
            abortSignal: abortContext.controller.signal,
            onBeforeRequest: () => this.compressImages()
          }
        )

        if (result.completed && editedUserMessage) {
          this.commitEditedTurn(
            index,
            editedUserMessage,
            result.text,
            result.responseMessages,
            this.createAssistantMeta(result)
          )
        }

        abortContext.cleanup()
        this.finalizeNonStreamResult(result)
        return result
      } finally {
        abortContext.cleanup()
      }
    } finally {
      slot.release()
    }
  }

  /**
   * Streams a regenerated assistant response after editing a past `'user'` message at the given index,
   * committing the updated branch to history upon successful completion (or partial abort when configured).
   *
   * Потоково генерирует новый ответ ассистента после редактирования сообщения `'user'` по индексу,
   * сохраняя обновлённую ветку истории при завершении (или частичной отмене при включённой опции).
   * @param index zero-based index of the target `'user'` message / индекс редактируемого сообщения пользователя (с 0)
   * @param contents updated user message text / обновлённый текст сообщения пользователя
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns async generator yielding text chunks / асинхронный генератор текстовых фрагментов
   */
  async* editMessageStream(
    index: number,
    contents: string,
    abortSignal?: AbortSignal
  ): AsyncGenerator<string> {
    const slot = await this.acquireTurnSlot()

    if (!slot.allowed) {
      this.createBusyResult()
      return
    }

    try {
      const targetEntry = this.getMessages().getEntry(index)

      if (!targetEntry || targetEntry.message.role !== 'user') {
        const error = new Error(`Cannot edit message: index ${index} does not reference a user message.`)
        this.callbacks.onError?.(error)
        return
      }

      const prefixHistory = this.getMessages().get().slice(0, index)
      const abortContext = this.createAbortContext(abortSignal)
      let editedUserMessage: ModelMessage | undefined
      let hasStarted = false
      let hasError = false
      let completed = false
      let fullText = ''

      this.setStatus('loading')

      try {
        const stream = this.getRunner().generateStream(
          () => {
            editedUserMessage = this.createUserMessage(contents)
            return [...prefixHistory, editedUserMessage]
          },
          {
            system: this.prompt?.toSystem(),
            tools: this.getToolParams(),
            abortSignal: abortContext.controller.signal,
            onBeforeRequest: () => this.compressImages(),
            onStart: () => {
              hasStarted = true
              this.setStatus('streaming')
            },
            onError: (error) => {
              hasError = true
              this.callbacks.onError?.(error)
            }
          }
        )

        for await (const chunk of stream) {
          fullText += chunk
          yield chunk
        }

        completed = true
      } finally {
        const wasAborted = abortContext.controller.signal.aborted
        abortContext.cleanup()

        const lastResult = this.getLastResult()
        const shouldCommitComplete = completed && hasStarted && !hasError && !wasAborted && editedUserMessage
        const shouldCommitPartial = wasAborted && this.commitPartialOnAbort && fullText.length > 0 && editedUserMessage

        if (shouldCommitComplete && editedUserMessage) {
          this.commitEditedTurn(
            index,
            editedUserMessage,
            fullText,
            lastResult?.responseMessages,
            this.createAssistantMeta(lastResult)
          )
        } else if (shouldCommitPartial && editedUserMessage) {
          this.commitEditedTurn(index, editedUserMessage, fullText)
        }

        this.finalizeStreamStatus(hasError, lastResult)
      }
    } finally {
      slot.release()
    }
  }

  /**
   * Restores conversation history, optional system prompt, and cumulative token usage from a serialized `AiChatSnapshot`.
   *
   * Восстанавливает историю сообщений, опциональный системный prompt и суммарную статистику токенов из снимка `AiChatSnapshot`.
   * @param snapshot serialized chat session snapshot / сериализованный снимок чат-сессии
   * @returns current instance / текущий экземпляр
   */
  fromJSON(snapshot: AiChatSnapshot): this {
    if (snapshot.system !== undefined && snapshot.system.length > 0) {
      this.getPrompt().reset().add(snapshot.system)
    } else {
      this.prompt?.reset()
    }

    this.getMessages().fromJSON({
      messages: snapshot.messages,
      ...(snapshot.maxMessages !== undefined ? { maxMessages: snapshot.maxMessages } : {}),
      ...(snapshot.trimToUserStart !== undefined ? { trimToUserStart: snapshot.trimToUserStart } : {})
    })

    if (snapshot.totalUsage) {
      this.getRunner().setTotalUsage(snapshot.totalUsage)
    } else {
      this.runner?.resetTotalUsage()
    }

    this.notifyMessagesChange()
    return this
  }

  /**
   * Regenerates the assistant reply for the most recent user message in history,
   * atomically replacing any trailing assistant/tool responses only upon successful completion.
   *
   * Перегенерирует ответ ассистента на последнее сообщение пользователя в истории,
   * атомарно заменяя предыдущий ответ ассистента только после успешного завершения запроса.
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке (по умолчанию `false`)
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns regenerated assistant response text / перегенерированный текст ответа ассистента
   */
  async regenerate(
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<string> {
    const result = await this.regenerateResult(exitOnError, abortSignal)
    return result.text
  }

  /**
   * Streams typed generation events (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`)
   * while regenerating the assistant reply for the most recent user message.
   *
   * Потоково возвращает типизированные события генерации (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`)
   * при перегенерации ответа ассистента на последнее сообщение пользователя.
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns async generator yielding typed stream events / асинхронный генератор типизированных событий потока
   */
  async* regenerateFullStream(
    abortSignal?: AbortSignal
  ): AsyncGenerator<AiStreamEvent> {
    const slot = await this.acquireTurnSlot()

    if (!slot.allowed) {
      const busy = this.createBusyResult()
      yield { type: 'error', error: busy.error }
      yield { type: 'finish', result: busy }
      return
    }

    try {
      const lastUserIndex = this.getMessages().getLastUserIndex()

      if (lastUserIndex < 0) {
        const errorResult: AiGenerateResult = {
          status: 'error',
          completed: false,
          text: '',
          error: new Error('Cannot regenerate: conversation history contains no user message.')
        }
        this.callbacks.onError?.(errorResult.error)
        yield { type: 'error', error: errorResult.error }
        yield { type: 'finish', result: errorResult }
        return
      }

      const baseHistory = this.getMessages().get().slice(0, lastUserIndex + 1)
      const abortContext = this.createAbortContext(abortSignal)
      let hasStarted = false
      let hasError = false
      let completed = false
      let fullText = ''

      this.setStatus('loading')

      try {
        const stream = this.getRunner().generateFullStream(
          () => baseHistory,
          {
            system: this.prompt?.toSystem(),
            tools: this.getToolParams(),
            abortSignal: abortContext.controller.signal,
            onStart: () => {
              hasStarted = true
              this.setStatus('streaming')
            },
            onError: (error) => {
              hasError = true
              this.callbacks.onError?.(error)
            }
          }
        )

        for await (const event of stream) {
          if (event.type === 'text') {
            fullText += event.text
          } else if (event.type === 'tool-call') {
            this.callbacks.onToolCall?.(event.toolCall)
          } else if (event.type === 'tool-result') {
            this.callbacks.onToolResult?.(event.toolResult)
          } else if (event.type === 'error') {
            hasError = true
          }

          yield event
        }

        completed = true
      } finally {
        const wasAborted = abortContext.controller.signal.aborted
        abortContext.cleanup()

        const lastResult = this.getLastResult()
        const shouldCommitComplete = completed && hasStarted && !hasError && !wasAborted
        const shouldCommitPartial = wasAborted && this.commitPartialOnAbort && fullText.length > 0

        if (shouldCommitComplete) {
          this.commitRegeneratedTurn(
            baseHistory,
            fullText,
            lastResult?.responseMessages,
            this.createAssistantMeta(lastResult)
          )
        } else if (shouldCommitPartial) {
          this.commitRegeneratedTurn(baseHistory, fullText)
        }

        this.finalizeStreamStatus(hasError, lastResult)
      }
    } finally {
      slot.release()
    }
  }

  /**
   * Regenerates the assistant reply for the most recent user message and returns the full `AiGenerateResult`
   * (`status`, `text`, `usage`, `finishReason`, tool execution metadata, and `error`).
   * Preserves existing conversation history untouched if regeneration fails or is aborted.
   *
   * Перегенерирует ответ ассистента на последнее сообщение пользователя и возвращает полный объект `AiGenerateResult`
   * (`status`, `text`, `usage`, `finishReason`, метаданные инструментов и `error`).
   * Сохраняет текущую историю диалога без изменений при ошибке или отмене.
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке (по умолчанию `false`)
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns full regeneration result / полный результат перегенерации
   */
  async regenerateResult(
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<AiGenerateResult> {
    const slot = await this.acquireTurnSlot()

    if (!slot.allowed) {
      return this.createBusyResult()
    }

    try {
      const lastUserIndex = this.getMessages().getLastUserIndex()

      if (lastUserIndex < 0) {
        const errorResult: AiGenerateResult = {
          status: 'error',
          completed: false,
          text: '',
          error: new Error('Cannot regenerate: conversation history contains no user message.')
        }
        this.callbacks.onError?.(errorResult.error)
        return errorResult
      }

      const baseHistory = this.getMessages().get().slice(0, lastUserIndex + 1)
      const abortContext = this.createAbortContext(abortSignal)

      this.setStatus('loading')

      try {
        const result = await this.getRunner().generate(
          () => baseHistory,
          {
            system: this.prompt?.toSystem(),
            tools: this.getToolParams(),
            exitOnError,
            abortSignal: abortContext.controller.signal
          }
        )

        if (result.completed) {
          this.commitRegeneratedTurn(
            baseHistory,
            result.text,
            result.responseMessages,
            this.createAssistantMeta(result)
          )
        }

        abortContext.cleanup()
        this.finalizeNonStreamResult(result)
        return result
      } finally {
        abortContext.cleanup()
      }
    } finally {
      slot.release()
    }
  }

  /**
   * Streams a regenerated assistant response for the most recent user message in history,
   * replacing any trailing assistant/tool responses only when the stream finishes without errors or cancellation
   * (or committing partial text when `commitPartialOnAbort` is enabled).
   *
   * Потоково перегенерирует ответ ассистента на последнее сообщение пользователя в истории,
   * заменяя предыдущий ответ ассистента только после успешного завершения потока без ошибок и отмены
   * (или сохраняя частичный текст при включённом `commitPartialOnAbort`).
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns async generator yielding regenerated text chunks / асинхронный генератор текстовых фрагментов
   */
  async* regenerateStream(
    abortSignal?: AbortSignal
  ): AsyncGenerator<string> {
    const slot = await this.acquireTurnSlot()

    if (!slot.allowed) {
      this.createBusyResult()
      return
    }

    try {
      const lastUserIndex = this.getMessages().getLastUserIndex()

      if (lastUserIndex < 0) {
        this.callbacks.onError?.(
          new Error('Cannot regenerate: conversation history contains no user message.')
        )
        return
      }

      const baseHistory = this.getMessages().get().slice(0, lastUserIndex + 1)
      const abortContext = this.createAbortContext(abortSignal)
      let hasStarted = false
      let hasError = false
      let completed = false
      let fullText = ''

      this.setStatus('loading')

      try {
        const stream = this.getRunner().generateStream(
          () => baseHistory,
          {
            system: this.prompt?.toSystem(),
            tools: this.getToolParams(),
            abortSignal: abortContext.controller.signal,
            onStart: () => {
              hasStarted = true
              this.setStatus('streaming')
            },
            onError: (error) => {
              hasError = true
              this.callbacks.onError?.(error)
            }
          }
        )

        for await (const chunk of stream) {
          fullText += chunk
          yield chunk
        }

        completed = true
      } finally {
        const wasAborted = abortContext.controller.signal.aborted
        abortContext.cleanup()

        const lastResult = this.getLastResult()
        const shouldCommitComplete = completed && hasStarted && !hasError && !wasAborted
        const shouldCommitPartial = wasAborted && this.commitPartialOnAbort && fullText.length > 0

        if (shouldCommitComplete) {
          this.commitRegeneratedTurn(
            baseHistory,
            fullText,
            lastResult?.responseMessages,
            this.createAssistantMeta(lastResult)
          )
        } else if (shouldCommitPartial) {
          this.commitRegeneratedTurn(baseHistory, fullText)
        }

        this.finalizeStreamStatus(hasError, lastResult)
      }
    } finally {
      slot.release()
    }
  }

  /**
   * Sends a user message in the chat session, appends the user/assistant turn to `AiMessages` on success,
   * and clears per-turn input attachments (`images`, `files`, `contents`).
   *
   * Отправляет сообщение пользователя в чат-сессии, сохраняет пару сообщений пользователя и ассистента в `AiMessages` при успехе
   * и очищает вложения этого хода (`images`, `files`, `contents`).
   * @param contents user message text (optional when attachments/contents are pre-populated) / текст сообщения пользователя (опционально при заполненных вложениях/содержимом)
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке (по умолчанию `false`)
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns assistant response text / текст ответа ассистента
   */
  async send(
    contents: string = '',
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<string> {
    const result = await this.sendResult(contents, exitOnError, abortSignal)
    return result.text
  }

  /**
   * Streams typed generation events (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`)
   * for a user message in the chat session, committing the turn to history upon completion.
   *
   * Потоково возвращает типизированные события генерации (`text`, `reasoning`, `tool-call`, `tool-result`, `error`, `finish`)
   * для сообщения пользователя в чате, сохраняя ход в историю при завершении.
   * @param contents user message text (optional when attachments/contents are pre-populated) / текст сообщения пользователя
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns async generator yielding typed stream events / асинхронный генератор типизированных событий потока
   */
  async* sendFullStream(
    contents: string = '',
    abortSignal?: AbortSignal
  ): AsyncGenerator<AiStreamEvent> {
    const slot = await this.acquireTurnSlot()

    if (!slot.allowed) {
      const busy = this.createBusyResult()
      yield { type: 'error', error: busy.error }
      yield { type: 'finish', result: busy }
      return
    }

    try {
      const abortContext = this.createAbortContext(abortSignal)
      let pendingUserMessage: ModelMessage | undefined
      let hasStarted = false
      let hasError = false
      let completed = false
      let fullText = ''

      this.setStatus('loading')

      try {
        const stream = this.getRunner().generateFullStream(
          () => {
            pendingUserMessage = this.createUserMessage(contents)
            return [...this.getMessages().get(), pendingUserMessage]
          },
          {
            system: this.prompt?.toSystem(),
            tools: this.getToolParams(),
            abortSignal: abortContext.controller.signal,
            onBeforeRequest: () => this.compressImages(),
            onStart: () => {
              hasStarted = true
              this.setStatus('streaming')
            },
            onError: (error) => {
              hasError = true
              this.callbacks.onError?.(error)
            }
          }
        )

        for await (const event of stream) {
          if (event.type === 'text') {
            fullText += event.text
          } else if (event.type === 'tool-call') {
            this.callbacks.onToolCall?.(event.toolCall)
          } else if (event.type === 'tool-result') {
            this.callbacks.onToolResult?.(event.toolResult)
          } else if (event.type === 'error') {
            hasError = true
          }

          yield event
        }

        completed = true
      } finally {
        const wasAborted = abortContext.controller.signal.aborted
        abortContext.cleanup()

        const lastResult = this.getLastResult()
        const shouldCommitComplete = completed && hasStarted && !hasError && !wasAborted && pendingUserMessage
        const shouldCommitPartial = wasAborted && this.commitPartialOnAbort && fullText.length > 0 && pendingUserMessage

        if (shouldCommitComplete && pendingUserMessage) {
          this.commitTurn(
            pendingUserMessage,
            fullText,
            lastResult?.responseMessages,
            this.createAssistantMeta(lastResult)
          )
        } else if (shouldCommitPartial && pendingUserMessage) {
          this.commitTurn(pendingUserMessage, fullText)
        }

        this.finalizeStreamStatus(hasError, lastResult)
      }
    } finally {
      slot.release()
    }
  }

  /**
   * Sends a user message and generates a schema-validated structured object in the chat session,
   * committing the turn to `AiMessages` on success and returning the parsed object.
   *
   * Отправляет сообщение пользователя и генерирует валидированный по схеме JSON-объект в чат-сессии,
   * сохраняя ход в `AiMessages` при успехе и возвращая распарсенный объект.
   * @param schema target validation schema (Zod, Standard Schema, AI SDK `Schema`, `JSONSchema7`, or `AiSchemaOptions`) / целевая схема ответа
   * @param contents user message text (optional when attachments/contents are pre-populated) / текст сообщения пользователя
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns parsed structured object or undefined / распарсенный объект по схеме или undefined
   */
  async sendObject<TOutput = Record<string, unknown>>(
    schema: AiObjectSchema<TOutput>,
    contents: string = '',
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<TOutput | undefined> {
    const result = await this.sendObjectResult<TOutput>(schema, contents, exitOnError, abortSignal)
    return result.output
  }

  /**
   * Sends a user message and generates a schema-validated structured object in the chat session,
   * returning the full `AiGenerateResult<TOutput>` and committing the turn to `AiMessages` on success.
   *
   * Отправляет сообщение пользователя и генерирует валидированный по схеме объект в чат-сессии,
   * возвращая полный `AiGenerateResult<TOutput>` и сохраняя ход в `AiMessages` при успехе.
   * @param schema target validation schema (Zod, Standard Schema, AI SDK `Schema`, `JSONSchema7`, or `AiSchemaOptions`) / целевая схема ответа
   * @param contents user message text (optional when attachments/contents are pre-populated) / текст сообщения пользователя
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns full structured generation result / полный структурированный результат генерации
   */
  async sendObjectResult<TOutput = Record<string, unknown>>(
    schema: AiObjectSchema<TOutput>,
    contents: string = '',
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<AiGenerateResult<TOutput>> {
    const slot = await this.acquireTurnSlot()

    if (!slot.allowed) {
      return this.createBusyResult<TOutput>()
    }

    try {
      const abortContext = this.createAbortContext(abortSignal)
      let pendingUserMessage: ModelMessage | undefined

      this.setStatus('loading')

      try {
        const result = await this.getRunner().generate<TOutput>(
          () => {
            pendingUserMessage = this.createUserMessage(contents)
            return [...this.getMessages().get(), pendingUserMessage]
          },
          {
            system: this.prompt?.toSystem(),
            tools: this.getToolParams(),
            output: toAiOutput<TOutput>(schema),
            exitOnError,
            abortSignal: abortContext.controller.signal,
            onBeforeRequest: () => this.compressImages()
          }
        )

        if (result.completed && pendingUserMessage) {
          const assistantText = result.text.length > 0
            ? result.text
            : result.output !== undefined
              ? JSON.stringify(result.output)
              : ''

          this.commitTurn(
            pendingUserMessage,
            assistantText,
            result.responseMessages,
            this.createAssistantMeta(result)
          )
        }

        abortContext.cleanup()
        this.finalizeNonStreamResult(result)
        return result
      } finally {
        abortContext.cleanup()
      }
    } finally {
      slot.release()
    }
  }

  /**
   * Sends a user message in the chat session and returns the full `AiGenerateResult` object
   * (`status`, `text`, `usage`, `finishReason`, tool execution metadata, and `error`),
   * committing the turn to `AiMessages` and clearing per-turn attachments on success.
   *
   * Отправляет сообщение пользователя в чат-сессии и возвращает полный объект `AiGenerateResult`
   * (`status`, `text`, `usage`, `finishReason`, метаданные инструментов и `error`),
   * сохраняя ход в `AiMessages` и очищая вложения хода при успехе.
   * @param contents user message text (optional when attachments/contents are pre-populated) / текст сообщения пользователя (опционально при заполненных вложениях/содержимом)
   * @param exitOnError whether to terminate the process on unrecoverable failure (defaults to `false`) / завершать ли процесс при неустранимой ошибке (по умолчанию `false`)
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns full generation result / полный результат генерации
   */
  async sendResult(
    contents: string = '',
    exitOnError: boolean = false,
    abortSignal?: AbortSignal
  ): Promise<AiGenerateResult> {
    const slot = await this.acquireTurnSlot()

    if (!slot.allowed) {
      return this.createBusyResult()
    }

    try {
      const abortContext = this.createAbortContext(abortSignal)
      let pendingUserMessage: ModelMessage | undefined

      this.setStatus('loading')

      try {
        const result = await this.getRunner().generate(
          () => {
            pendingUserMessage = this.createUserMessage(contents)
            return [...this.getMessages().get(), pendingUserMessage]
          },
          {
            system: this.prompt?.toSystem(),
            tools: this.getToolParams(),
            exitOnError,
            abortSignal: abortContext.controller.signal,
            onBeforeRequest: () => this.compressImages()
          }
        )

        if (result.completed && pendingUserMessage) {
          this.commitTurn(
            pendingUserMessage,
            result.text,
            result.responseMessages,
            this.createAssistantMeta(result)
          )
        }

        abortContext.cleanup()
        this.finalizeNonStreamResult(result)
        return result
      } finally {
        abortContext.cleanup()
      }
    } finally {
      slot.release()
    }
  }

  /**
   * Streams an assistant response in the chat session, appending the completed user/assistant turn to `AiMessages`
   * and clearing per-turn input attachments once the stream finishes without errors or cancellation
   * (or committing partial text when `commitPartialOnAbort` is enabled).
   *
   * Потоково возвращает ответ ассистента в чат-сессии, сохраняя завершённую пару сообщений в `AiMessages`
   * и очищая вложения хода после успешного завершения потока без ошибок и отмены
   * (или сохраняя частичный текст при включённом `commitPartialOnAbort`).
   * @param contents user message text (optional when attachments/contents are pre-populated) / текст сообщения пользователя (опционально при заполненных вложениях/содержимом)
   * @param abortSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns async generator yielding text chunks / асинхронный генератор текстовых фрагментов
   */
  async* sendStream(
    contents: string = '',
    abortSignal?: AbortSignal
  ): AsyncGenerator<string> {
    const slot = await this.acquireTurnSlot()

    if (!slot.allowed) {
      this.createBusyResult()
      return
    }

    try {
      const abortContext = this.createAbortContext(abortSignal)
      let pendingUserMessage: ModelMessage | undefined
      let hasStarted = false
      let hasError = false
      let completed = false
      let fullText = ''

      this.setStatus('loading')

      try {
        const stream = this.getRunner().generateStream(
          () => {
            pendingUserMessage = this.createUserMessage(contents)
            return [...this.getMessages().get(), pendingUserMessage]
          },
          {
            system: this.prompt?.toSystem(),
            tools: this.getToolParams(),
            abortSignal: abortContext.controller.signal,
            onBeforeRequest: () => this.compressImages(),
            onStart: () => {
              hasStarted = true
              this.setStatus('streaming')
            },
            onError: (error) => {
              hasError = true
              this.callbacks.onError?.(error)
            }
          }
        )

        for await (const chunk of stream) {
          fullText += chunk
          yield chunk
        }

        completed = true
      } finally {
        const wasAborted = abortContext.controller.signal.aborted
        abortContext.cleanup()

        const lastResult = this.getLastResult()
        const shouldCommitComplete = completed && hasStarted && !hasError && !wasAborted && pendingUserMessage
        const shouldCommitPartial = wasAborted && this.commitPartialOnAbort && fullText.length > 0 && pendingUserMessage

        if (shouldCommitComplete && pendingUserMessage) {
          this.commitTurn(
            pendingUserMessage,
            fullText,
            lastResult?.responseMessages,
            this.createAssistantMeta(lastResult)
          )
        } else if (shouldCommitPartial && pendingUserMessage) {
          this.commitTurn(pendingUserMessage, fullText)
        }

        this.finalizeStreamStatus(hasError, lastResult)
      }
    } finally {
      slot.release()
    }
  }

  /**
   * Exports the chat session (system prompt, message entries with metadata, history limits, and cumulative token usage)
   * as a JSON-serializable `AiChatSnapshot` for persistence in `localStorage`, Redis, or databases.
   *
   * Экспортирует чат-сессию (системный prompt, записи сообщений с метаданными, лимиты истории и расход токенов)
   * в JSON-сериализуемый снимок `AiChatSnapshot` для сохранения в `localStorage`, Redis или БД.
   * @returns serializable chat session snapshot / сериализованный снимок чат-сессии
   */
  toJSON(): AiChatSnapshot {
    const messagesSnapshot = this.getMessages().toJSON()
    const system = this.prompt?.toSystem()
    const totalUsage = this.getTotalUsage()

    return {
      version: 1,
      ...(system !== undefined ? { system } : {}),
      messages: messagesSnapshot.messages,
      ...(messagesSnapshot.maxMessages !== undefined ? { maxMessages: messagesSnapshot.maxMessages } : {}),
      ...(messagesSnapshot.trimToUserStart ? { trimToUserStart: true } : {}),
      ...(totalUsage.requests > 0 ? { totalUsage } : {})
    }
  }

  /**
   * Checks whether SDK response messages include tool-call or tool-result steps that must be preserved verbatim.
   *
   * Проверяет, содержат ли сообщения ответа SDK шаги вызова или результата инструментов, которые необходимо сохранить целиком.
   * @param responseMessages optional SDK response message sequence / опциональная последовательность сообщений ответа SDK
   * @returns true if tool steps are present / true, если присутствуют шаги инструментов
   */
  protected hasToolResponseMessages(
    responseMessages?: ModelMessage[]
  ): responseMessages is ModelMessage[] {
    if (!responseMessages || responseMessages.length === 0) {
      return false
    }

    return responseMessages.some((message) => {
      if (message.role === 'tool') {
        return true
      }

      return isArray(message.content)
        && message.content.some(part => (
          isObjectNotArray(part)
          && 'type' in part
          && (part.type === 'tool-call' || part.type === 'tool-result')
        ))
    })
  }

  /**
   * Updates current chat lifecycle status and invokes `callbacks.onStatusChange` when it changes.
   *
   * Обновляет текущий статус чата и вызывает `callbacks.onStatusChange` при изменении.
   * @param status next chat lifecycle status / следующий статус чата
   */
  protected setStatus(status: AiChatStatus): void {
    if (this.status !== status) {
      this.status = status
      this.callbacks.onStatusChange?.(status)
    }
  }

  /**
   * Acquires an execution slot according to the configured `concurrency` policy.
   *
   * Захватывает слот выполнения запроса согласно настроенной политике `concurrency`.
   * @returns slot authorization flag and release callback / флаг разрешения и функция освобождения слота
   */
  protected async acquireTurnSlot(): Promise<{ allowed: boolean, release: () => void }> {
    if (this.concurrency === 'allow') {
      return { allowed: true, release: () => {} }
    }

    if (this.concurrency === 'reject') {
      if (this.isGenerating()) {
        return { allowed: false, release: () => {} }
      }

      return { allowed: true, release: () => {} }
    }

    if (this.concurrency === 'abort-previous') {
      if (this.isGenerating()) {
        this.abort(new Error('Superseded by a newer chat request.'))
      }

      return { allowed: true, release: () => {} }
    }

    const previousTail = this.queueTail
    let releaseQueue: () => void = () => {}
    this.queueTail = new Promise<void>((resolve) => {
      releaseQueue = resolve
    })

    await previousTail
    return {
      allowed: true,
      release: releaseQueue
    }
  }

  /**
   * Appends assistant response messages to `AiMessages`, preserving intermediate tool-call and tool-result steps when present.
   *
   * Добавляет ответные сообщения ассистента в `AiMessages`, сохраняя промежуточные шаги вызова инструментов при их наличии.
   * @param assistantText final assistant response text / итоговый текст ответа ассистента
   * @param responseMessages optional full SDK response message sequence / опциональная полная последовательность сообщений ответа SDK
   * @param meta optional metadata for the final assistant message / опциональные метаданные итогового сообщения ассистента
   */
  protected appendAssistantTurn(
    assistantText: string,
    responseMessages?: ModelMessage[],
    meta?: AiMessageMeta
  ): void {
    if (this.hasToolResponseMessages(responseMessages)) {
      this.getMessages().addList(responseMessages, meta)
      return
    }

    this.getMessages().addAssistant(assistantText, meta)
  }

  /**
   * Commits an edited user message and its newly generated assistant turn atomically.
   *
   * Атомарно сохраняет отредактированное сообщение пользователя и новый ответ ассистента.
   * @param index edited message index / индекс отредактированного сообщения
   * @param editedUserMessage updated user message / обновлённое сообщение пользователя
   * @param assistantText generated assistant response text / сгенерированный текст ответа ассистента
   * @param responseMessages optional full SDK response message sequence / опциональная полная последовательность сообщений ответа SDK
   * @param meta optional metadata for the assistant message / опциональные метаданные сообщения ассистента
   */
  protected commitEditedTurn(
    index: number,
    editedUserMessage: ModelMessage,
    assistantText: string,
    responseMessages?: ModelMessage[],
    meta?: AiMessageMeta
  ): void {
    const messages = this.getMessages()
    messages.updateAt(index, editedUserMessage)
    messages.truncateFrom(index + 1)
    this.appendAssistantTurn(assistantText, responseMessages, meta)
    this.resetInput()
    this.notifyMessagesChange()
  }

  /**
   * Atomically replaces trailing messages after the target user message with the regenerated assistant turn.
   *
   * Атомарно заменяет сообщения после целевого хода пользователя на перегенерированный ответ ассистента.
   * @param baseHistory history slice ending with the last user message / срез истории, заканчивающийся последним сообщением пользователя
   * @param assistantText regenerated assistant response text / перегенерированный текст ответа ассистента
   * @param responseMessages optional full SDK response message sequence / опциональная полная последовательность сообщений ответа SDK
   * @param meta optional metadata for the assistant message / опциональные метаданные сообщения ассистента
   */
  protected commitRegeneratedTurn(
    baseHistory: ModelMessage[],
    assistantText: string,
    responseMessages?: ModelMessage[],
    meta?: AiMessageMeta
  ): void {
    this.getMessages().set(baseHistory)
    this.appendAssistantTurn(assistantText, responseMessages, meta)
    this.notifyMessagesChange()
  }

  /**
   * Commits a completed user/assistant exchange to history and clears per-turn input attachments.
   *
   * Сохраняет завершённый обмен сообщениями пользователя и ассистента в историю и очищает вложения текущего хода.
   * @param userMessage sent user message / отправленное сообщение пользователя
   * @param assistantText assistant response text / текст ответа ассистента
   * @param responseMessages optional full SDK response message sequence / опциональная полная последовательность сообщений ответа SDK
   * @param meta optional metadata for the assistant message / опциональные метаданные сообщения ассистента
   */
  protected commitTurn(
    userMessage: ModelMessage,
    assistantText: string,
    responseMessages?: ModelMessage[],
    meta?: AiMessageMeta
  ): void {
    this.getMessages().add(userMessage)
    this.appendAssistantTurn(assistantText, responseMessages, meta)
    this.resetInput()
    this.notifyMessagesChange()
  }

  /**
   * Creates an `AbortController` registered in `activeControllers` and linked to configured and external `AbortSignal`s.
   *
   * Создаёт `AbortController`, регистрирует его в `activeControllers` и связывает с настроенным и внешним `AbortSignal`.
   * @param externalSignal optional external abort signal / опциональный внешний сигнал отмены
   * @returns abort controller and cleanup callback / контроллер отмены и функция очистки
   */
  protected createAbortContext(externalSignal?: AbortSignal): {
    controller: AbortController
    cleanup: () => void
  } {
    const controller = new AbortController()
    const configSignal = this.config.getOptions().abortSignal
    const linkedSignals = [configSignal, externalSignal].filter(
      (signal): signal is AbortSignal => signal !== undefined
    )

    this.activeControllers.add(controller)

    const listeners: Array<{ signal: AbortSignal, handler: () => void }> = []

    for (const signal of linkedSignals) {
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

    return {
      controller,
      cleanup: () => {
        for (const { signal, handler } of listeners) {
          signal.removeEventListener('abort', handler)
        }
        this.activeControllers.delete(controller)
      }
    }
  }

  /**
   * Extracts `AiMessageMeta` (`usage`, `model`) from a generation result for assistant message persistence.
   *
   * Извлекает метаданные `AiMessageMeta` (`usage`, `model`) из результата генерации для сохранения в сообщении ассистента.
   * @param result generation result snapshot / снимок результата генерации
   * @returns message metadata or undefined / метаданные сообщения или undefined
   */
  protected createAssistantMeta(
    result?: AiGenerateResult<unknown>
  ): AiMessageMeta | undefined {
    const model = this.config.getModel()
    const usage = result?.usage

    if (!usage && model === undefined) {
      return undefined
    }

    return {
      ...(usage ? { usage } : {}),
      ...(model !== undefined ? { model } : {})
    }
  }

  /**
   * Builds a standardized error result when a concurrent request is rejected by `concurrency === 'reject'`.
   *
   * Формирует стандартизированный результат ошибки при отклонении параллельного запроса (`concurrency === 'reject'`).
   * @returns busy error generation result / результат ошибки занятости чата
   */
  protected createBusyResult<TOutput = undefined>(): AiGenerateResult<TOutput> {
    const error = new Error('Chat request rejected: another generation is already in progress.')
    this.callbacks.onError?.(error)

    return {
      status: 'error',
      completed: false,
      text: '',
      error
    }
  }

  /**
   * Updates chat status and dispatches lifecycle callbacks after a non-streaming generation completes.
   *
   * Обновляет статус чата и вызывает колбэки жизненного цикла после завершения непотоковой генерации.
   * @param result generation result / результат генерации
   */
  protected finalizeNonStreamResult(result: AiGenerateResult<unknown>): void {
    if (result.toolCalls) {
      for (const toolCall of result.toolCalls) {
        this.callbacks.onToolCall?.(toolCall)
      }
    }

    if (result.toolResults) {
      for (const toolResult of result.toolResults) {
        this.callbacks.onToolResult?.(toolResult)
      }
    }

    if (result.status === 'error') {
      if (!this.isGenerating()) {
        this.setStatus('error')
      }
      if (result.error !== undefined) {
        this.callbacks.onError?.(result.error)
      }
    } else if (!this.isGenerating()) {
      this.setStatus('idle')
    }

    this.callbacks.onFinish?.(result)
  }

  /**
   * Updates chat status and invokes `onFinish` after a streaming turn exits.
   *
   * Обновляет статус чата и вызывает `onFinish` после завершения потокового хода.
   * @param hasError whether stream reported an error / возникла ли ошибка в потоке
   * @param lastResult final recorded runner result / итоговый результат раннера
   */
  protected finalizeStreamStatus(
    hasError: boolean,
    lastResult?: AiGenerateResult<unknown>
  ): void {
    if (hasError || lastResult?.status === 'error') {
      if (!this.isGenerating()) {
        this.setStatus('error')
      }
    } else if (!this.isGenerating()) {
      this.setStatus('idle')
    }

    if (lastResult) {
      this.callbacks.onFinish?.(lastResult)
    }
  }

  /**
   * Notifies `callbacks.onMessagesChange` with defensive copies of messages and entries.
   *
   * Уведомляет `callbacks.onMessagesChange` защитными копиями сообщений и записей.
   */
  protected notifyMessagesChange(): void {
    if (this.callbacks.onMessagesChange) {
      const messages = this.getMessages()
      this.callbacks.onMessagesChange(messages.get(), messages.getEntries())
    }
  }
}
