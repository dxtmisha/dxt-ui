import { ErrorCenter, type ErrorCenterInstance } from '@dxtmisha/functional-basic'
import type {
  VideoEventListener,
  VideoEventMap,
  VideoEventName
} from '../../types/videoTypes'

/** Internal untyped listener signature / Внутренняя сигнатура слушателя */
type InternalVideoListener = (payload: unknown) => void

/**
 * Typed event emitter for video player lifecycle and playback events.
 * Isolates listener exceptions and routes them through `ErrorCenter`.
 *
 * Типизированный эмиттер событий жизненного цикла и воспроизведения видео.
 * Изолирует исключения в слушателях и передаёт их в `ErrorCenter`.
 */
export class VideoEvents {
  /** Registered listeners keyed by event name / Зарегистрированные слушатели по имени события */
  protected readonly listeners = new Map<VideoEventName, Set<InternalVideoListener>>()

  /** Mapping from original listeners passed to `once()` to their active wrapper functions / Связь слушателей `once()` с их обёртками */
  protected readonly onceWrappers = new WeakMap<
    InternalVideoListener,
    Map<VideoEventName, Set<InternalVideoListener>>
  >()

  /**
   * Constructor initializes event emitter with centralized error reporter.
   *
   * Конструктор инициализирует эмиттер с централизованным обработчиком ошибок.
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly errorCenter: ErrorCenterInstance = ErrorCenter.getItem()
  ) {
  }

  /**
   * Checks whether at least one listener is registered for an event.
   *
   * Проверяет, зарегистрирован ли хотя бы один слушатель для события.
   * @param eventName event identifier / имя события
   * @returns true if listeners exist / true, если слушатели есть
   */
  has(eventName: VideoEventName): boolean {
    const bucket = this.listeners.get(eventName)
    return bucket !== undefined && bucket.size > 0
  }

  /**
   * Returns the number of registered listeners for an event or across all events.
   *
   * Возвращает количество слушателей для конкретного события или для всех событий.
   * @param eventName optional event identifier / опциональное имя события
   * @returns listener count / количество слушателей
   */
  getCount(eventName?: VideoEventName): number {
    if (eventName !== undefined) {
      return this.listeners.get(eventName)?.size ?? 0
    }

    let total = 0

    for (const bucket of this.listeners.values()) {
      total += bucket.size
    }

    return total
  }

  /**
   * Removes all listeners for a specific event or across all events.
   *
   * Удаляет все слушатели для указанного события или для всех событий.
   * @param eventName optional event identifier / опциональное имя события
   * @returns current instance / текущий экземпляр
   */
  clear(eventName?: VideoEventName): this {
    if (eventName !== undefined) {
      this.listeners.delete(eventName)
    } else {
      this.listeners.clear()
    }

    return this
  }

  /**
   * Emits an event to all registered listeners, isolating thrown errors.
   *
   * Генерирует событие для всех зарегистрированных слушателей, изолируя выброшенные ошибки.
   * @param eventName event identifier / имя события
   * @param payload event payload / данные события
   * @returns current instance / текущий экземпляр
   */
  emit<TName extends VideoEventName>(eventName: TName, payload: VideoEventMap[TName]): this {
    const bucket = this.listeners.get(eventName)

    if (!bucket || bucket.size === 0) {
      return this
    }

    for (const listener of Array.from(bucket)) {
      try {
        listener(payload)
      } catch (error) {
        this.errorCenter.on({
          group: 'video',
          code: 'listenerError',
          message: `Video event listener for "${eventName}" threw an error.`,
          details: error
        })
      }
    }

    return this
  }

  /**
   * Unsubscribes a listener (including active `once()` wrappers) from an event.
   *
   * Отписывает слушатель (включая активные обёртки `once()`) от события.
   * @param eventName event identifier / имя события
   * @param listener listener callback / функция-слушатель
   * @returns current instance / текущий экземпляр
   */
  off<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): this {
    const bucket = this.listeners.get(eventName)

    if (bucket) {
      const targetListener = listener as InternalVideoListener
      bucket.delete(targetListener)

      const wrapperEvents = this.onceWrappers.get(targetListener)
      const wrappers = wrapperEvents?.get(eventName)

      if (wrappers) {
        for (const wrapper of wrappers) {
          bucket.delete(wrapper)
        }

        wrapperEvents?.delete(eventName)
        if (wrapperEvents && wrapperEvents.size === 0) {
          this.onceWrappers.delete(targetListener)
        }
      }

      if (bucket.size === 0) {
        this.listeners.delete(eventName)
      }
    }

    return this
  }

  /**
   * Subscribes a listener to an event and returns an unsubscribe function.
   *
   * Подписывает слушатель на событие и возвращает функцию отписки.
   * @param eventName event identifier / имя события
   * @param listener listener callback / функция-слушатель
   * @returns unsubscribe callback / функция отписки
   */
  on<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void {
    let bucket = this.listeners.get(eventName)

    if (!bucket) {
      bucket = new Set<InternalVideoListener>()
      this.listeners.set(eventName, bucket)
    }

    bucket.add(listener as InternalVideoListener)

    return () => {
      this.off(eventName, listener)
    }
  }

  /**
   * Subscribes a listener that fires at most once and returns an unsubscribe function.
   *
   * Подписывает слушатель, который сработает не более одного раза, и возвращает функцию отписки.
   * @param eventName event identifier / имя события
   * @param listener listener callback / функция-слушатель
   * @returns unsubscribe callback / функция отписки
   */
  once<TName extends VideoEventName>(eventName: TName, listener: VideoEventListener<TName>): () => void {
    const targetListener = listener as InternalVideoListener
    const wrapped: VideoEventListener<TName> = (payload) => {
      cleanupWrapper()
      unsubscribeDirect()
      listener(payload)
    }
    const wrappedInternal = wrapped as InternalVideoListener
    const unsubscribeDirect = this.on(eventName, wrapped)

    let wrapperEvents = this.onceWrappers.get(targetListener)
    if (!wrapperEvents) {
      wrapperEvents = new Map<VideoEventName, Set<InternalVideoListener>>()
      this.onceWrappers.set(targetListener, wrapperEvents)
    }

    let wrappers = wrapperEvents.get(eventName)
    if (!wrappers) {
      wrappers = new Set<InternalVideoListener>()
      wrapperEvents.set(eventName, wrappers)
    }
    wrappers.add(wrappedInternal)

    const cleanupWrapper = (): void => {
      const currentEvents = this.onceWrappers.get(targetListener)
      const currentWrappers = currentEvents?.get(eventName)
      currentWrappers?.delete(wrappedInternal)

      if (currentWrappers && currentWrappers.size === 0) {
        currentEvents?.delete(eventName)
      }

      if (currentEvents && currentEvents.size === 0) {
        this.onceWrappers.delete(targetListener)
      }
    }

    return () => {
      cleanupWrapper()
      unsubscribeDirect()
    }
  }
}
