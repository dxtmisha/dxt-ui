import { DesignLifecycleAbstract } from './DesignLifecycleAbstract'

/** Default timeout identifier / Идентификатор таймера по умолчанию */
const DEFAULT_TIMEOUT_NAME = 'default'

/**
 * Abstract lifecycle dependency class extending `DesignLifecycleAbstract` with named delay timeout management.
 * Stores active `setTimeout` handles lazily in a `Map` keyed by identifier (defaulting to `'default'` for single-timer usage),
 * prevents overlapping timers under the same key, removes completed timers automatically, and clears all pending timers on `stopAll()`.
 *
 * Абстрактный базовый класс зависимостей жизненного цикла, расширяющий `DesignLifecycleAbstract` управлением именованными таймерами задержки.
 * Лениво хранит активные идентификаторы `setTimeout` в `Map` по ключу (по умолчанию `'default'` для одиночного таймера),
 * предотвращает наложение таймеров с одинаковым ключом, автоматически удаляет завершённые таймеры и очищает все активные таймеры в `stopAll()`.
 * @template Name timeout identifier type; defaults to `string` / тип идентификатора таймера; по умолчанию `string`
 */
export abstract class DesignLifecycleDelayAbstract<
  Name = string
> extends DesignLifecycleAbstract {
  /** Active delay timeout handles keyed by identifier / Активные идентификаторы таймеров задержки по ключу */
  protected timeoutStops?: Map<Name | typeof DEFAULT_TIMEOUT_NAME, ReturnType<typeof setTimeout>>

  /**
   * Stops and clears all registered watchers, animation frames, event instances, and pending delay timeouts.
   * Invoked automatically by `DesignLogicAbstract` during unmount cleanup.
   *
   * Останавливает и очищает все зарегистрированные наблюдатели, кадры анимации, экземпляры событий и ожидающие таймеры задержки.
   * Автоматически вызывается в `DesignLogicAbstract` при очистке во время размонтирования.
   * @returns current instance / текущий экземпляр
   */
  override stopAll(): this {
    super.stopAll()
    this.stopTimeoutAll()

    return this
  }

  /**
   * Stops and removes active timeout timers by one or more identifiers.
   * Stops the `'default'` timeout when no identifiers are provided.
   *
   * Останавливает и удаляет активные таймеры по одному или нескольким идентификаторам.
   * Если идентификаторы не переданы, останавливает таймер `'default'`.
   * @param names optional timeout identifiers; stops `'default'` if omitted / необязательные идентификаторы таймеров; останавливает `'default'`, если не переданы
   * @returns current instance / текущий экземпляр
   */
  stopTimeout(...names: (Name | typeof DEFAULT_TIMEOUT_NAME)[]): this {
    if (this.timeoutStops) {
      const list: (Name | typeof DEFAULT_TIMEOUT_NAME)[] = names.length > 0 ? names : [DEFAULT_TIMEOUT_NAME]

      for (const name of list) {
        const timeoutId = this.timeoutStops?.get(name)

        if (timeoutId !== undefined) {
          this.removeTimeout(name, timeoutId)
          clearTimeout(timeoutId)

          if (!this.timeoutStops) {
            break
          }
        }
      }
    }

    return this
  }

  /**
   * Stops and clears all active timeout timers.
   * Invoked automatically by `stopAll()` during unmount cleanup.
   *
   * Останавливает и очищает все активные таймеры задержки.
   * Автоматически вызывается методом `stopAll()` при очистке во время размонтирования.
   * @returns current instance / текущий экземпляр
   */
  stopTimeoutAll(): this {
    if (this.timeoutStops) {
      const timeouts = Array.from(this.timeoutStops.values())
      this.timeoutStops = undefined

      for (const timeoutId of timeouts) {
        clearTimeout(timeoutId)
      }
    }

    return this
  }

  /**
   * Checks whether a timeout timer with the given identifier is currently active.
   *
   * Проверяет, активен ли в данный момент таймер с указанным идентификатором.
   * @param name timeout identifier; defaults to `'default'` / идентификатор таймера; по умолчанию `'default'`
   * @returns true if the timeout is active / true, если таймер активен
   */
  protected hasTimeout(name: Name | typeof DEFAULT_TIMEOUT_NAME = DEFAULT_TIMEOUT_NAME): boolean {
    return this.timeoutStops?.has(name) ?? false
  }

  /**
   * Removes a tracked timeout identifier from the map when it matches the active handle.
   * Resets the map to `undefined` once the last entry is removed.
   *
   * Удаляет отслеживаемый идентификатор таймера из карты, если он соответствует текущему дескриптору.
   * Сбрасывает карту в `undefined` после удаления последней записи.
   * @param name timeout identifier / идентификатор таймера
   * @param timeoutId expected timeout handle / ожидаемый дескриптор таймера
   */
  protected removeTimeout(
    name: Name | typeof DEFAULT_TIMEOUT_NAME,
    timeoutId: ReturnType<typeof setTimeout>
  ): void {
    if (
      this.timeoutStops
      && this.timeoutStops.get(name) === timeoutId
    ) {
      this.timeoutStops.delete(name)

      if (this.timeoutStops.size === 0) {
        this.timeoutStops = undefined
      }
    }
  }

  /**
   * Schedules a timeout callback under the given identifier after canceling any existing timer with the same key.
   * Removes the tracked handle automatically before invoking the callback and cleans up via `stopAll()` on unmount.
   *
   * Планирует вызов функции по таймеру под указанным идентификатором, предварительно отменяя существующий таймер с тем же ключом.
   * Автоматически удаляет отслеживаемый идентификатор перед вызовом колбэка и очищается через `stopAll()` при размонтировании.
   * @param callback function to execute after the delay / функция, выполняемая после задержки
   * @param delay delay duration in milliseconds; defaults to `0` / длительность задержки в миллисекундах; по умолчанию `0`
   * @param name timeout identifier; defaults to `'default'` / идентификатор таймера; по умолчанию `'default'`
   * @returns current instance / текущий экземпляр
   */
  protected startTimeout(
    callback: () => void,
    delay: number = 0,
    name: Name | typeof DEFAULT_TIMEOUT_NAME = DEFAULT_TIMEOUT_NAME
  ): this {
    this.stopTimeout(name)

    const timeoutId = setTimeout(() => {
      this.removeTimeout(name, timeoutId)
      callback()
    }, delay)

    if (!this.timeoutStops) {
      this.timeoutStops = new Map()
    }

    this.timeoutStops.set(name, timeoutId)

    return this
  }
}
