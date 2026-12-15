import { linkAbortSignals, type AiLinkedAbortController } from '../../functions/linkAbortSignals'
import type { AiChatConcurrency, AiChatStatus } from '../../types/aiTypes'

/**
 * Concurrency slot handle returned by `AiChatLifecycle.acquireSlot()` /
 * Дескриптор слота конкурентности, возвращаемый `AiChatLifecycle.acquireSlot()`
 */
export type AiChatTurnSlot = {
  /** Whether the turn is allowed to proceed / Разрешено ли выполнение хода */
  allowed: boolean

  /** Optional slot-scoped abort signal cancelled if the turn is superseded before starting / Опциональный сигнал отмены слота при вытеснении хода до старта */
  signal?: AbortSignal

  /** Releases the acquired slot (and advances queued turns) / Освобождает захваченный слот (и продвигает очередь) */
  release: () => void
}

/**
 * Manages active chat generation lifecycle state (`status`, `concurrency` policy, sequential promise queue,
 * and active `AbortController` tracking) for `AiChat`.
 *
 * Управляет состоянием жизненного цикла генерации чата (`status`, политикой `concurrency`, очередью промисов
 * и отслеживанием активных `AbortController`) для `AiChat`.
 */
export class AiChatLifecycle {
  /** Active abort controllers for currently executing requests / Активные контроллеры отмены для текущих выполняемых запросов */
  protected readonly activeControllers: Set<AbortController> = new Set()

  /** Slot-scoped abort controllers reserved before `createAbortContext()` / Контроллеры отмены слотов, зарезервированные до `createAbortContext()` */
  protected readonly pendingSlotControllers: Set<AbortController> = new Set()

  /** Synchronously reserved execution slots for non-overlapping policies / Синхронно зарезервированные слоты выполнения для непересекающихся политик */
  protected activeSlots: number = 0

  /** Current chat lifecycle status / Текущий статус жизненного цикла чата */
  protected status: AiChatStatus = 'idle'

  /** Concurrency policy for overlapping chat requests / Политика конкурентности для одновременных запросов чата */
  protected concurrency: AiChatConcurrency = 'reject'

  /** Tail promise for sequential request queuing when `concurrency === 'queue'` / Хвост очереди промисов при `concurrency === 'queue'` */
  protected queueTail: Promise<void> = Promise.resolve()

  /**
   * Constructor initializes optional concurrency policy.
   *
   * Конструктор инициализирует опциональную политику конкурентности.
   * @param concurrency initial concurrency policy (defaults to `'reject'`) / начальная политика конкурентности (по умолчанию `'reject'`)
   */
  constructor(concurrency: AiChatConcurrency = 'reject') {
    this.concurrency = concurrency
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
   * Returns the active concurrency policy for overlapping chat requests.
   *
   * Возвращает текущую политику конкурентности для одновременных запросов чата.
   * @returns concurrency policy / политика конкурентности
   */
  getConcurrency(): AiChatConcurrency {
    return this.concurrency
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
   * Updates current chat lifecycle status and invokes `onStatusChange` when it changes.
   *
   * Обновляет текущий статус чата и вызывает `onStatusChange` при изменении.
   * @param status next chat lifecycle status / следующий статус чата
   * @param onStatusChange optional status change listener / опциональный обработчик смены статуса
   * @returns current instance / текущий экземпляр
   */
  setStatus(
    status: AiChatStatus,
    onStatusChange?: (status: AiChatStatus) => void
  ): this {
    if (this.status !== status) {
      this.status = status
      onStatusChange?.(status)
    }

    return this
  }

  /**
   * Aborts all currently active tracked requests and reserved/queued slots.
   *
   * Отменяет все отслеживаемые активные запросы, а также зарезервированные и поставленные в очередь слоты.
   * @param reason optional abort reason / опциональная причина отмены
   * @returns current instance / текущий экземпляр
   */
  abort(reason?: unknown): this {
    if (this.activeControllers.size === 0 && this.pendingSlotControllers.size === 0) {
      return this
    }

    for (const controller of [...this.activeControllers]) {
      if (!controller.signal.aborted) {
        controller.abort(reason)
      }
    }

    for (const controller of [...this.pendingSlotControllers]) {
      if (!controller.signal.aborted) {
        controller.abort(reason)
      }
    }

    return this
  }

  /**
   * Acquires an execution slot according to the configured `concurrency` policy.
   *
   * Захватывает слот выполнения запроса согласно настроенной политике `concurrency`.
   * @returns slot authorization flag, optional abort signal, and release callback / флаг разрешения, опциональный сигнал отмены и функция освобождения слота
   */
  async acquireSlot(): Promise<AiChatTurnSlot> {
    if (this.concurrency === 'allow') {
      return { allowed: true, release: () => {} }
    }

    if (this.concurrency === 'reject') {
      if (this.activeSlots > 0 || this.isGenerating()) {
        return { allowed: false, release: () => {} }
      }

      this.activeSlots += 1
      let released = false

      return {
        allowed: true,
        release: () => {
          if (!released) {
            released = true
            this.activeSlots = Math.max(0, this.activeSlots - 1)
          }
        }
      }
    }

    if (this.concurrency === 'abort-previous') {
      if (this.isGenerating() || this.pendingSlotControllers.size > 0) {
        this.abort(new Error('Superseded by a newer chat request.'))
      }

      const slotController = new AbortController()
      this.pendingSlotControllers.add(slotController)

      return {
        allowed: true,
        signal: slotController.signal,
        release: () => {
          this.pendingSlotControllers.delete(slotController)
        }
      }
    }

    const previousTail = this.queueTail
    const slotController = new AbortController()
    let releaseQueue: () => void = () => {}
    let released = false

    this.pendingSlotControllers.add(slotController)
    this.queueTail = new Promise<void>((resolve) => {
      releaseQueue = resolve
    })

    await previousTail

    return {
      allowed: true,
      signal: slotController.signal,
      release: () => {
        if (!released) {
          released = true
          this.pendingSlotControllers.delete(slotController)
          releaseQueue()
        }
      }
    }
  }

  /**
   * Creates an `AbortController` registered in `activeControllers` and linked to optional source `AbortSignal`s.
   *
   * Создаёт `AbortController`, регистрирует его в `activeControllers` и связывает с опциональными `AbortSignal`.
   * @param signals optional source abort signals to link / опциональные исходные сигналы отмены для связывания
   * @returns abort controller and cleanup callback / контроллер отмены и функция очистки
   */
  createAbortContext(
    signals: ReadonlyArray<AbortSignal | null | undefined> = []
  ): AiLinkedAbortController {
    const linked = linkAbortSignals(signals)
    this.activeControllers.add(linked.controller)

    return {
      controller: linked.controller,
      cleanup: () => {
        linked.cleanup()
        this.activeControllers.delete(linked.controller)
      }
    }
  }
}
