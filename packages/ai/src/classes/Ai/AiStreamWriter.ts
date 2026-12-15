import { toAiUsage } from '../../functions/toAiUsage'
import type {
  AiCliGenerateResult,
  AiCliStreamPart,
  AiCliUsage
} from '../../types/aiCliTypes'

/**
 * Stateful writer for Vercel AI SDK v4 `LanguageModel` `ReadableStreamDefaultController<AiCliStreamPart>`.
 * Encapsulates `stream-start`, `response-metadata`, `reasoning-start`/`delta`/`end`,
 * `text-start`/`delta`/`end`, `error`, and `finish` block lifecycle transitions.
 *
 * Писатель состояния для `ReadableStreamDefaultController<AiCliStreamPart>` формата Vercel AI SDK v4.
 * Инкапсулирует переходы блоков `stream-start`, `response-metadata`, `reasoning-start`/`delta`/`end`,
 * `text-start`/`delta`/`end`, `error` и `finish`.
 */
export class AiStreamWriter {
  /** Whether a text block is currently open / Открыт ли сейчас текстовый блок */
  protected textStarted: boolean = false

  /** Whether a reasoning block is currently open / Открыт ли сейчас блок рассуждений */
  protected reasoningStarted: boolean = false

  /** Whether at least one non-empty text chunk has been emitted / Был ли отправлен хотя бы один непустой текстовый фрагмент */
  protected emittedText: boolean = false

  /** Whether a terminal `finish` part has been emitted / Было ли отправлено завершающее событие `finish` */
  protected finished: boolean = false

  /** Whether the underlying stream controller has been closed / Закрыт ли контроллер потока */
  protected closed: boolean = false

  /**
   * Constructor binds the writer to a `ReadableStreamDefaultController<AiCliStreamPart>`.
   *
   * Конструктор связывает писатель с `ReadableStreamDefaultController<AiCliStreamPart>`.
   * @param controller readable stream controller / контроллер потока чтения
   * @param textBlockId text block identifier (defaults to `'text-0'`) / идентификатор текстового блока (по умолчанию `'text-0'`)
   * @param reasoningBlockId reasoning block identifier (defaults to `'reasoning-0'`) / идентификатор блока рассуждений (по умолчанию `'reasoning-0'`)
   */
  constructor(
    protected readonly controller: ReadableStreamDefaultController<AiCliStreamPart>,
    protected readonly textBlockId: string = 'text-0',
    protected readonly reasoningBlockId: string = 'reasoning-0'
  ) {
  }

  /**
   * Checks whether the stream has been closed.
   *
   * Проверяет, закрыт ли поток.
   * @returns true if closed / true, если поток закрыт
   */
  isClosed(): boolean {
    return this.closed
  }

  /**
   * Checks whether a terminal `finish` event has already been emitted.
   *
   * Проверяет, было ли уже отправлено завершающее событие `finish`.
   * @returns true if finished / true, если событие `finish` уже отправлено
   */
  isFinished(): boolean {
    return this.finished
  }

  /**
   * Checks whether at least one text delta has been emitted.
   *
   * Проверяет, был ли отправлен хотя бы один текстовый фрагмент.
   * @returns true if text has been emitted / true, если текст уже отправлялся
   */
  hasEmittedText(): boolean {
    return this.emittedText
  }

  /**
   * Closes the underlying stream controller if not already closed.
   *
   * Закрывает контроллер потока, если он ещё не закрыт.
   * @returns current instance / текущий экземпляр
   */
  close(): this {
    if (!this.closed) {
      this.closed = true
      this.controller.close()
    }

    return this
  }

  /**
   * Closes any open reasoning or text blocks without closing the stream.
   *
   * Закрывает открытые блоки рассуждений и текста без закрытия самого потока.
   * @returns current instance / текущий экземпляр
   */
  closeBlocks(): this {
    if (this.closed) {
      return this
    }

    this.closeReasoningBlock()
    this.closeTextBlock()
    return this
  }

  /**
   * Emits an `error` stream part and optionally closes the stream controller.
   *
   * Отправляет событие ошибки `error` и опционально закрывает контроллер потока.
   * @param error error payload / объект ошибки
   * @param closeStream whether to close the stream after emitting (defaults to `false`) / закрывать ли поток после отправки (по умолчанию `false`)
   * @returns current instance / текущий экземпляр
   */
  error(error: unknown, closeStream: boolean = false): this {
    if (this.closed) {
      return this
    }

    if (closeStream) {
      this.closeBlocks()
    }

    this.controller.enqueue({ type: 'error', error })

    if (closeStream) {
      this.close()
    }

    return this
  }

  /**
   * Errors the underlying stream controller (failing consumers) if not already closed.
   *
   * Завершает контроллер потока с исключением, если он ещё не закрыт.
   * @param error failure reason / причина ошибки
   * @returns current instance / текущий экземпляр
   */
  fail(error: unknown): this {
    if (!this.closed) {
      this.closed = true
      this.controller.error(error)
    }

    return this
  }

  /**
   * Closes open blocks, emits the terminal `finish` part once, and optionally closes the stream controller.
   *
   * Закрывает открытые блоки, однократно отправляет событие `finish` и опционально закрывает контроллер потока.
   * @param finishReason finish reason metadata / метаданные причины завершения
   * @param usage normalized token usage / нормализованная статистика токенов
   * @param closeStream whether to close the stream after emitting (defaults to `false`) / закрывать ли поток после отправки (по умолчанию `false`)
   * @returns current instance / текущий экземпляр
   */
  finish(
    finishReason: AiCliGenerateResult['finishReason'] = { unified: 'stop', raw: undefined },
    usage: AiCliUsage = toAiUsage(),
    closeStream: boolean = false
  ): this {
    if (this.closed) {
      return this
    }

    if (!this.finished) {
      this.closeBlocks()
      this.controller.enqueue({
        type: 'finish',
        finishReason,
        usage
      })
      this.finished = true
    }

    if (closeStream) {
      this.close()
    }

    return this
  }

  /**
   * Marks the writer as closed without invoking `controller.close()` (e.g. when the consumer cancels the stream).
   *
   * Помечает писатель как закрытый без вызова `controller.close()` (например, при отмене потока потребителем).
   * @returns current instance / текущий экземпляр
   */
  markClosed(): this {
    this.closed = true
    return this
  }

  /**
   * Emits a `response-metadata` part.
   *
   * Отправляет событие метаданных ответа `response-metadata`.
   * @param modelId model identifier / идентификатор модели
   * @param id optional response or session identifier / опциональный идентификатор ответа или сессии
   * @returns current instance / текущий экземпляр
   */
  metadata(modelId: string, id?: string): this {
    if (!this.closed) {
      this.controller.enqueue({
        type: 'response-metadata',
        ...(id ? { id } : {}),
        modelId,
        timestamp: new Date()
      })
    }

    return this
  }

  /**
   * Emits a reasoning delta chunk, opening a reasoning block if needed.
   *
   * Отправляет фрагмент рассуждений, при необходимости открывая блок рассуждений.
   * @param delta reasoning chunk / фрагмент текста рассуждений
   * @returns current instance / текущий экземпляр
   */
  reasoning(delta: string): this {
    if (this.closed || delta.length === 0) {
      return this
    }

    this.closeTextBlock()

    if (!this.reasoningStarted) {
      this.reasoningStarted = true
      this.controller.enqueue({ type: 'reasoning-start', id: this.reasoningBlockId })
    }

    this.controller.enqueue({
      type: 'reasoning-delta',
      id: this.reasoningBlockId,
      delta
    })

    return this
  }

  /**
   * Emits the initial `stream-start` part with empty warnings.
   *
   * Отправляет начальное событие `stream-start` с пустым списком предупреждений.
   * @returns current instance / текущий экземпляр
   */
  start(): this {
    if (!this.closed) {
      this.controller.enqueue({ type: 'stream-start', warnings: [] })
    }

    return this
  }

  /**
   * Emits a text delta chunk, closing any active reasoning block and opening a text block if needed.
   *
   * Отправляет текстовый фрагмент, закрывая открытый блок рассуждений и открывая текстовый блок при необходимости.
   * @param delta text chunk / текстовый фрагмент
   * @returns current instance / текущий экземпляр
   */
  text(delta: string): this {
    if (this.closed || delta.length === 0) {
      return this
    }

    this.closeReasoningBlock()

    if (!this.textStarted) {
      this.textStarted = true
      this.controller.enqueue({ type: 'text-start', id: this.textBlockId })
    }

    this.emittedText = true
    this.controller.enqueue({
      type: 'text-delta',
      id: this.textBlockId,
      delta
    })

    return this
  }

  /**
   * Closes the active reasoning block if open.
   *
   * Закрывает активный блок рассуждений, если он открыт.
   */
  protected closeReasoningBlock(): void {
    if (!this.closed && this.reasoningStarted) {
      this.controller.enqueue({ type: 'reasoning-end', id: this.reasoningBlockId })
      this.reasoningStarted = false
    }
  }

  /**
   * Closes the active text block if open.
   *
   * Закрывает активный текстовый блок, если он открыт.
   */
  protected closeTextBlock(): void {
    if (!this.closed && this.textStarted) {
      this.controller.enqueue({ type: 'text-end', id: this.textBlockId })
      this.textStarted = false
    }
  }
}
