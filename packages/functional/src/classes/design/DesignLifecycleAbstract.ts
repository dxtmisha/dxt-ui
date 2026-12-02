import type { EffectScope, WatchStopHandle } from 'vue'

/**
 * Abstract marker class for dependencies with synchronous component lifecycle callbacks. `DesignLogicAbstract` invokes these callbacks only on instances derived from this class.
 * Provides built-in watcher registration (`registerWatch`) and cleanup (`stopWatch`) helpers for subclasses.
 *
 * Абстрактный базовый класс зависимостей с синхронными обработчиками жизненного цикла. `DesignLogicAbstract` вызывает эти обработчики только у экземпляров, наследующих этот класс.
 * Предоставляет встроенные вспомогательные методы регистрации (`registerWatch`) и очистки (`stopWatch`) наблюдателей для подклассов.
 */
export abstract class DesignLifecycleAbstract {
  /** Optional synchronous mount callback receiving the active Vue effect scope. / Необязательный синхронный обработчик монтирования, получающий активную область эффектов Vue. */
  readonly onMounted?: (scope?: EffectScope) => void

  /** Optional synchronous cleanup callback receiving the Vue effect scope. / Необязательный синхронный обработчик очистки, получающий область эффектов Vue. */
  readonly onUnmounted?: (scope?: EffectScope) => void

  /** Active watcher stop handles registered on this instance / Активные функции остановки наблюдателей, зарегистрированные в этом экземпляре */
  protected watchStops?: WatchStopHandle[]

  /**
   * Stops and clears all registered watchers.
   * Invoked automatically by `DesignLogicAbstract` during unmount cleanup.
   *
   * Останавливает и очищает все зарегистрированные наблюдатели.
   * Автоматически вызывается в `DesignLogicAbstract` при очистке во время размонтирования.
   * @returns current instance / текущий экземпляр
   */
  stopWatch(): this {
    if (this.watchStops) {
      const stops = this.watchStops
      this.watchStops = undefined

      for (const stop of stops) {
        stop()
      }
    }

    return this
  }

  /**
   * Registers one or more watcher stop handles for managed cleanup.
   *
   * Регистрирует одну или несколько функций остановки наблюдателей для управляемой очистки.
   * @param stops watcher stop handles / функции остановки наблюдателей
   * @returns current instance / текущий экземпляр
   */
  protected registerWatch(...stops: (WatchStopHandle | undefined)[]): this {
    for (const stop of stops) {
      if (stop) {
        if (!this.watchStops) {
          this.watchStops = []
        }

        this.watchStops.push(stop)
      }
    }

    return this
  }
}
