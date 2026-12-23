import { isDomRuntime } from '@dxtmisha/functional'

/** Contract for subscribers participating in two-phase ResizeObserver flushes / Контракт подписчиков двухфазного обновления ResizeObserver */
export interface ResizeObserverBatchItem {
  /** Reads DOM geometry and returns whether the write phase should run / Читает геометрию DOM и возвращает необходимость фазы записи */
  measure(): boolean
  /** Applies calculated DOM updates in the batched write phase / Применяет вычисленные обновления DOM в пакетной фазе записи */
  apply(): void
}

/**
 * Shared SSR-safe ResizeObserver manager that pools a single observer instance across subscribers
 * and flushes updates in separate read and write phases to prevent layout thrashing.
 *
 * Общий SSR-безопасный менеджер ResizeObserver, объединяющий подписки в один экземпляр наблюдателя
 * и выполняющий обновления в раздельные фазы чтения и записи для предотвращения layout thrashing.
 */
export class ResizeObserverInstance {
  /** Shared singleton instance for browser runtimes / Общий экземпляр-синглтон для браузерной среды */
  protected static instance?: ResizeObserverInstance

  /** Pending animation frame handle for batched resize flushes / Идентификатор ожидающего кадра анимации для пакетного обновления */
  protected frameId?: number

  /** Number of currently observed DOM elements / Количество текущих отслеживаемых DOM-элементов */
  protected observedCount: number = 0

  /** Underlying native ResizeObserver instance / Базовый нативный экземпляр ResizeObserver */
  protected observer?: ResizeObserver

  /** Subscribers queued for the next batched resize flush / Подписчики, ожидающие следующего пакетного обновления */
  protected readonly pending = new Set<ResizeObserverBatchItem>()

  /** Map of observed DOM elements to subscribed items / Карта отслеживаемых DOM-элементов и подписанных объектов */
  protected targets = new WeakMap<Element, Set<ResizeObserverBatchItem>>()

  /**
   * Returns the shared ResizeObserverInstance singleton.
   *
   * Возвращает общий экземпляр ResizeObserverInstance.
   * @returns shared ResizeObserverInstance / общий экземпляр ResizeObserverInstance
   */
  static getInstance(): ResizeObserverInstance {
    if (!this.instance) {
      this.instance = new ResizeObserverInstance()
    }

    return this.instance
  }

  /**
   * Removes a subscriber from the pending flush queue and cancels the scheduled frame if empty.
   *
   * Удаляет подписчика из очереди обновления и отменяет запланированный кадр, если очередь пуста.
   * @param subscriber batch subscriber / объект-подписчик
   */
  cancel(subscriber: ResizeObserverBatchItem): void {
    this.pending.delete(subscriber)

    if (this.pending.size === 0 && this.frameId !== undefined) {
      if (typeof cancelAnimationFrame !== 'undefined') {
        cancelAnimationFrame(this.frameId)
      }

      this.frameId = undefined
    }
  }

  /**
   * Disconnects the underlying ResizeObserver and clears queued work and tracked targets.
   *
   * Отключает базовый ResizeObserver и очищает очередь обновлений и отслеживаемые цели.
   */
  disconnect(): void {
    if (this.frameId !== undefined && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(this.frameId)
    }

    this.frameId = undefined
    this.pending.clear()
    this.targets = new WeakMap()
    this.observer?.disconnect()
    this.observer = undefined
    this.observedCount = 0
  }

  /**
   * Subscribes a batch item to size changes on the specified DOM element.
   *
   * Подписывает объект на изменение размеров указанного DOM-элемента.
   * @param target DOM element to observe / отслеживаемый DOM-элемент
   * @param subscriber batch subscriber / объект-подписчик
   */
  observe(target: Element, subscriber: ResizeObserverBatchItem): void {
    const observer = this.getObserver()

    if (!observer) {
      return
    }

    let subscribers = this.targets.get(target)

    if (!subscribers) {
      subscribers = new Set()
      this.targets.set(target, subscribers)
      observer.observe(target)
      this.observedCount += 1
    }

    subscribers.add(subscriber)
  }

  /**
   * Synchronizes a subscriber's tracked DOM element set with the next target set.
   *
   * Синхронизирует набор отслеживаемых DOM-элементов подписчика с новым набором целей.
   * @param currentTargets mutable set of currently observed elements / изменяемый набор текущих отслеживаемых элементов
   * @param nextTargets desired set of elements to observe / целевой набор элементов для наблюдения
   * @param subscriber batch subscriber / объект-подписчик
   */
  sync(
    currentTargets: Set<Element>,
    nextTargets: Set<Element>,
    subscriber: ResizeObserverBatchItem
  ): void {
    if (!isDomRuntime() || typeof ResizeObserver === 'undefined') {
      return
    }

    for (const previousTarget of currentTargets) {
      if (!nextTargets.has(previousTarget)) {
        this.unobserve(previousTarget, subscriber)
        currentTargets.delete(previousTarget)
      }
    }

    for (const nextTarget of nextTargets) {
      if (!currentTargets.has(nextTarget)) {
        this.observe(nextTarget, subscriber)
        currentTargets.add(nextTarget)
      }
    }
  }

  /**
   * Unsubscribes a batch item from the specified DOM element and disconnects the observer when idle.
   *
   * Отписывает объект от указанного DOM-элемента и отключает наблюдатель при отсутствии подписок.
   * @param target DOM element to stop observing / DOM-элемент для отписки
   * @param subscriber batch subscriber / объект-подписчик
   */
  unobserve(target: Element, subscriber: ResizeObserverBatchItem): void {
    const subscribers = this.targets.get(target)

    if (!subscribers) {
      return
    }

    subscribers.delete(subscriber)

    if (subscribers.size === 0) {
      this.targets.delete(target)
      this.observer?.unobserve(target)
      this.observedCount = Math.max(0, this.observedCount - 1)

      if (this.observedCount === 0 && this.observer) {
        this.observer.disconnect()
        this.observer = undefined
      }
    }
  }

  /**
   * Unsubscribes a batch item from all tracked elements and cancels its pending flush.
   *
   * Отписывает объект от всех отслеживаемых элементов и отменяет его ожидающее обновление.
   * @param currentTargets mutable set of currently observed elements / изменяемый набор текущих отслеживаемых элементов
   * @param subscriber batch subscriber / объект-подписчик
   */
  unobserveAll(
    currentTargets: Set<Element>,
    subscriber: ResizeObserverBatchItem
  ): void {
    this.cancel(subscriber)

    for (const target of currentTargets) {
      this.unobserve(target, subscriber)
    }

    currentTargets.clear()
  }

  /**
   * Returns or lazily creates the underlying ResizeObserver in DOM runtimes.
   *
   * Возвращает или лениво создаёт базовый ResizeObserver в браузерной среде.
   * @returns native ResizeObserver or undefined outside DOM / нативный ResizeObserver или undefined вне DOM
   */
  protected getObserver(): ResizeObserver | undefined {
    if (!isDomRuntime() || typeof ResizeObserver === 'undefined') {
      return undefined
    }

    if (!this.observer) {
      this.observer = new ResizeObserver(this.onResize)
    }

    return this.observer
  }

  /**
   * Queues affected subscribers and schedules a single batched flush on the next animation frame.
   *
   * Добавляет затронутых подписчиков в очередь и планирует одно пакетное обновление на следующем кадре.
   * @param entries resize observer entries / записи ResizeObserver
   */
  protected readonly onResize = (entries: ResizeObserverEntry[]): void => {
    for (const entry of entries) {
      const subscribers = this.targets.get(entry.target)

      if (subscribers) {
        for (const subscriber of subscribers) {
          this.pending.add(subscriber)
        }
      }
    }

    if (this.pending.size > 0 && this.frameId === undefined) {
      if (typeof requestAnimationFrame !== 'undefined') {
        this.frameId = requestAnimationFrame(this.flush)
      } else {
        this.flush()
      }
    }
  }

  /**
   * Flushes all queued subscribers in separate read and write phases.
   *
   * Выполняет обновление всех подписчиков из очереди в раздельные фазы чтения и записи.
   */
  protected readonly flush = (): void => {
    this.frameId = undefined
    const batch = Array.from(this.pending)
    this.pending.clear()

    // Phase 1: read layout geometry for all invalidated subscribers
    const pendingWrites = batch.filter(subscriber => subscriber.measure())

    // Phase 2: apply DOM writes together
    for (const subscriber of pendingWrites) {
      subscriber.apply()
    }
  }
}
