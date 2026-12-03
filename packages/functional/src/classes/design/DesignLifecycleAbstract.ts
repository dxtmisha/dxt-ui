import {
  type ElementOrWindow,
  type EventItem,
  isDomRuntime
} from '@dxtmisha/functional-basic'
import type { EffectScope, WatchStopHandle } from 'vue'

/** Registered lazy event entry / Зарегистрированная ленивая запись события */
export interface DesignLifecycleEventItem<
  E extends ElementOrWindow = ElementOrWindow,
  O extends Event = Event,
  D extends Record<string, unknown> = Record<string, unknown>
> {
  /** Factory function creating the event instance / Фабричная функция, создающая экземпляр события */
  callback: () => EventItem<E, O, D>
  /** Lazily instantiated event item / Лениво созданный экземпляр события */
  item?: EventItem<E, O, D>
}

/**
 * Abstract marker class for dependencies with synchronous component lifecycle callbacks. `DesignLogicAbstract` invokes these callbacks only on instances derived from this class.
 * Provides built-in scope binding (`setScope`), watcher registration (`registerWatch`, `stopWatch`), animation frame management (`registerAnimationFrame`, `startAnimationFrame`, `stopAnimationFrame`),
 * event item management (`hasEventItem`, `getEventItem`, `registerEventItem`, `startEventItem`, `stopEventAll`, `stopEventItem`, `resetEventItem`, `removeEventItem`), and unified cleanup (`stopAll`) helpers for subclasses.
 *
 * Абстрактный базовый класс зависимостей с синхронными обработчиками жизненного цикла. `DesignLogicAbstract` вызывает эти обработчики только у экземпляров, наследующих этот класс.
 * Предоставляет встроенные вспомогательные методы привязки области эффектов (`setScope`), регистрации наблюдателей (`registerWatch`, `stopWatch`), управления кадрами анимации (`registerAnimationFrame`, `startAnimationFrame`, `stopAnimationFrame`),
 * управления слушателями событий (`hasEventItem`, `getEventItem`, `registerEventItem`, `startEventItem`, `stopEventAll`, `stopEventItem`, `resetEventItem`, `removeEventItem`) и общей очистки (`stopAll`) для подклассов.
 */
export abstract class DesignLifecycleAbstract {
  /** Optional synchronous mount callback receiving the active Vue effect scope. / Необязательный синхронный обработчик монтирования, получающий активную область эффектов Vue. */
  readonly onMounted?: (scope?: EffectScope) => void

  /** Optional synchronous cleanup callback receiving the Vue effect scope. / Необязательный синхронный обработчик очистки, получающий область эффектов Vue. */
  readonly onUnmounted?: (scope?: EffectScope) => void

  /** Active animation frame IDs registered on this instance / Активные идентификаторы кадров анимации, зарегистрированные в этом экземпляре */
  protected animationFrameStops?: number[]

  /** Active lazy event entries keyed by identifier / Активные ленивые записи событий по идентификатору */
  protected eventStops?: Map<string, DesignLifecycleEventItem>

  /** Active Vue effect scope bound to this instance / Активная область эффектов Vue, привязанная к этому экземпляру */
  protected scope?: EffectScope

  /** Active watcher stop handles registered on this instance / Активные функции остановки наблюдателей, зарегистрированные в этом экземпляре */
  protected watchStops?: WatchStopHandle[]

  /**
   * Sets the Vue effect scope associated with this instance.
   *
   * Устанавливает область эффектов Vue, связанную с этим экземпляром.
   * @param scope Vue effect scope / область эффектов Vue
   * @returns current instance / текущий экземпляр
   */
  setScope(scope?: EffectScope): this {
    this.scope = scope
    return this
  }

  /**
   * Stops and clears all registered watchers, animation frames, and event instances.
   * Invoked automatically by `DesignLogicAbstract` during unmount cleanup.
   *
   * Останавливает и очищает все зарегистрированные наблюдатели, кадры анимации и экземпляры событий.
   * Автоматически вызывается в `DesignLogicAbstract` при очистке во время размонтирования.
   * @returns current instance / текущий экземпляр
   */
  stopAll(): this {
    this.stopWatch()
    this.stopAnimationFrame()
    this.stopEventAll()

    return this
  }

  /**
   * Cancels and clears all registered animation frames.
   * Invoked automatically by `DesignLogicAbstract` during unmount cleanup.
   *
   * Отменяет и очищает все зарегистрированные кадры анимации.
   * Автоматически вызывается в `DesignLogicAbstract` при очистке во время размонтирования.
   * @returns current instance / текущий экземпляр
   */
  stopAnimationFrame(): this {
    if (this.animationFrameStops) {
      const frames = this.animationFrameStops
      this.animationFrameStops = undefined

      if (isDomRuntime()) {
        for (const frameId of frames) {
          cancelAnimationFrame(frameId)
        }
      }
    }

    return this
  }

  /**
   * Stops and clears all registered event instances.
   * Invoked automatically by `DesignLogicAbstract` during unmount cleanup.
   *
   * Останавливает и очищает все зарегистрированные экземпляры событий.
   * Автоматически вызывается в `DesignLogicAbstract` при очистке во время размонтирования.
   * @returns current instance / текущий экземпляр
   */
  stopEventAll(): this {
    if (this.eventStops) {
      const events = Array.from(this.eventStops.values())
      this.eventStops = undefined

      for (const entry of events) {
        const item = entry.item
        entry.item = undefined
        item?.stop()
      }
    }

    return this
  }

  /**
   * Stops registered event instances by one or more identifiers without removing them from the map.
   * Stops all instantiated event instances when no identifiers are provided; ignores events that have not been instantiated yet.
   *
   * Останавливает зарегистрированные экземпляры событий по одному или нескольким идентификаторам без удаления из карты.
   * Если идентификаторы не переданы, останавливает все созданные экземпляры событий; игнорирует ещё не созданные события.
   * @param names optional event identifiers; stops all if omitted / необязательные идентификаторы событий; останавливает все, если не переданы
   * @returns current instance / текущий экземпляр
   */
  stopEventItem(...names: string[]): this {
    if (this.eventStops) {
      for (const name of this.getEventItemNames(names)) {
        if (!this.eventStops) {
          break
        }

        this.eventStops.get(name)?.item?.stop()
      }
    }

    return this
  }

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
   * Checks whether an event entry with the given identifier has been registered.
   *
   * Проверяет, зарегистрирована ли запись события с указанным идентификатором.
   * @param name event identifier / идентификатор события
   * @returns true if the event entry is registered / true, если запись события зарегистрирована
   */
  protected hasEventItem(name: string): boolean {
    return this.eventStops?.has(name) ?? false
  }

  /**
   * Returns the event instance registered under the given identifier.
   * Lazily invokes and caches the factory result on first access; runs the factory inside the bound active Vue `EffectScope` when set, and skips instantiation if the bound scope is inactive.
   *
   * Возвращает экземпляр события, зарегистрированный под указанным идентификатором.
   * При первом обращении лениво вызывает фабрику и сохраняет результат; при наличии активной привязанной области эффектов Vue выполняет фабрику внутри неё и пропускает создание, если область неактивна.
   * @param name event identifier / идентификатор события
   * @returns event instance or undefined if not registered or bound scope is inactive / экземпляр события или undefined, если не зарегистрировано либо привязанная область неактивна
   */
  protected getEventItem<
    E extends ElementOrWindow = ElementOrWindow,
    O extends Event = Event,
    D extends Record<string, unknown> = Record<string, unknown>
  >(name: string): EventItem<E, O, D> | undefined {
    const entry = this.eventStops?.get(name)

    if (entry) {
      if (!entry.item) {
        if (this.scope) {
          if (this.scope.active) {
            entry.item = this.scope.run(() => entry.callback())
          }
        } else {
          entry.item = entry.callback()
        }
      }

      return entry.item as unknown as EventItem<E, O, D> | undefined
    }

    return undefined
  }

  /**
   * Removes a completed animation frame ID from the active tracking list.
   *
   * Удаляет завершённый идентификатор кадра анимации из списка отслеживания.
   * @param frame animation frame ID / идентификатор кадра анимации
   */
  protected removeAnimationFrame(frame?: number): void {
    if (
      frame !== undefined
      && this.animationFrameStops
    ) {
      if (
        this.animationFrameStops.length === 1
        && this.animationFrameStops[0] === frame
      ) {
        this.animationFrameStops = undefined
        return
      }

      const nextFrames = this.animationFrameStops.filter(item => item !== frame)

      this.animationFrameStops = nextFrames.length > 0 ? nextFrames : undefined
    }
  }

  /**
   * Stops and removes registered event entries from the map by one or more identifiers.
   * Removes all registered event entries when no identifiers are provided.
   *
   * Останавливает и удаляет зарегистрированные записи событий из карты по одному или нескольким идентификаторам.
   * Если идентификаторы не переданы, удаляет все зарегистрированные записи событий.
   * @param names optional event identifiers; removes all if omitted / необязательные идентификаторы событий; удаляет все, если не переданы
   * @returns current instance / текущий экземпляр
   */
  protected removeEventItem(...names: string[]): this {
    if (this.eventStops) {
      for (const name of this.getEventItemNames(names)) {
        const eventStops = this.eventStops

        if (!eventStops) {
          break
        }

        const entry = eventStops.get(name)

        if (entry) {
          const item = entry.item
          entry.item = undefined
          eventStops.delete(name)

          if (eventStops.size === 0) {
            this.eventStops = undefined
          }

          item?.stop()
        }
      }
    }

    return this
  }

  /**
   * Stops and clears cached event instances (`item`) while keeping their registered factories for future lazy re-creation.
   * Resets all registered event entries when no identifiers are provided.
   *
   * Останавливает и очищает кэшированные экземпляры событий (`item`), сохраняя зарегистрированные фабрики для последующего ленивого пересоздания.
   * Если идентификаторы не переданы, сбрасывает все зарегистрированные записи событий.
   * @param names optional event identifiers; resets all if omitted / необязательные идентификаторы событий; сбрасывает все, если не переданы
   * @returns current instance / текущий экземпляр
   */
  protected resetEventItem(...names: string[]): this {
    if (this.eventStops) {
      for (const name of this.getEventItemNames(names)) {
        if (!this.eventStops) {
          break
        }

        const entry = this.eventStops.get(name)

        if (entry?.item) {
          const item = entry.item
          entry.item = undefined
          item.stop()
        }
      }
    }

    return this
  }

  /**
   * Registers one or more animation frame IDs for managed cancellation.
   *
   * Регистрирует один или несколько идентификаторов кадров анимации для управляемой отмены.
   * @param frames animation frame IDs / идентификаторы кадров анимации
   * @returns current instance / текущий экземпляр
   */
  protected registerAnimationFrame(...frames: (number | undefined)[]): this {
    for (const frame of frames) {
      if (frame !== undefined) {
        if (!this.animationFrameStops) {
          this.animationFrameStops = []
        }

        this.animationFrameStops.push(frame)
      }
    }

    return this
  }

  /**
   * Registers a lazy event factory by identifier for managed start and stop lifecycle calls.
   * Skips registration if an entry with the same identifier already exists; instantiates and starts the event when `isStart` is `true`.
   *
   * Регистрирует ленивую фабрику события по идентификатору для управляемого запуска и остановки.
   * Пропускает регистрацию, если запись с таким идентификатором уже существует; создаёт и запускает событие, если `isStart` равен `true`.
   * @param name event identifier / идентификатор события
   * @param callback factory creating the event instance / фабрика, создающая экземпляр события
   * @param isStart if true, instantiates and starts the event immediately / если true, сразу создаёт и запускает событие
   * @returns current instance / текущий экземпляр
   */
  protected registerEventItem<
    E extends ElementOrWindow = ElementOrWindow,
    O extends Event = Event,
    D extends Record<string, unknown> = Record<string, unknown>
  >(
    name: string,
    callback: () => EventItem<E, O, D>,
    isStart?: boolean
  ): this {
    if (!this.hasEventItem(name)) {
      if (!this.eventStops) {
        this.eventStops = new Map()
      }

      this.eventStops.set(name, {
        callback: callback as unknown as () => EventItem
      })
    }

    if (isStart) {
      this.startEventItem(name)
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

  /**
   * Schedules an animation frame callback after canceling any previously registered pending frames.
   * Safe for SSR and automatic unmount cleanup; optionally invokes the callback immediately in SSR environments.
   *
   * Планирует вызов кадра анимации, предварительно отменяя ранее зарегистрированные ожидающие кадры.
   * Безопасно для SSR и автоматической очистки при размонтировании; при необходимости вызывает колбэк синхронно в SSR-среде.
   * @param callback function invoked on the next animation frame / функция, вызываемая на следующем кадре анимации
   * @param isSsr if true, invokes the callback immediately when running in SSR / если true, вызывает колбэк сразу при работе в SSR
   * @returns current instance / текущий экземпляр
   */
  protected startAnimationFrame(
    callback: FrameRequestCallback,
    isSsr?: boolean
  ): this {
    this.stopAnimationFrame()

    if (isDomRuntime()) {
      let currentId: number | undefined
      let isCompleted = false

      currentId = requestAnimationFrame((time) => {
        isCompleted = true

        if (currentId !== undefined) {
          this.removeAnimationFrame(currentId)
          currentId = undefined
        }

        callback(time)
      })

      if (!isCompleted) {
        this.registerAnimationFrame(currentId)
      }
    } else if (isSsr) {
      callback(0)
    }

    return this
  }

  /**
   * Starts registered event instances by one or more identifiers, lazily instantiating them if needed.
   * Starts all registered event entries when no identifiers are provided.
   *
   * Запускает зарегистрированные экземпляры событий по одному или нескольким идентификаторам, лениво создавая их при необходимости.
   * Если идентификаторы не переданы, запускает все зарегистрированные записи событий.
   * @param names optional event identifiers; starts all if omitted / необязательные идентификаторы событий; запускает все, если не переданы
   * @returns current instance / текущий экземпляр
   */
  protected startEventItem(...names: string[]): this {
    if (this.eventStops) {
      for (const name of this.getEventItemNames(names)) {
        if (!this.eventStops) {
          break
        }

        this.getEventItem(name)?.start()
      }
    }

    return this
  }

  /**
   * Resolves target event identifiers, defaulting to all registered keys when none are provided.
   *
   * Возвращает целевые идентификаторы событий или все зарегистрированные ключи, если имена не переданы.
   * @param names explicitly provided event identifiers / явно переданные идентификаторы событий
   * @returns resolved list of event identifiers / итоговый список идентификаторов событий
   */
  private getEventItemNames(names: string[]): string[] {
    if (names.length > 0) {
      return names
    }

    return this.eventStops
      ? Array.from(this.eventStops.keys())
      : []
  }
}
