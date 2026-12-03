import {
  getCurrentInstance,
  getCurrentScope,
  onMounted,
  onUnmounted,
  ref,
  watch,
  type Ref
} from 'vue'
import { executeFunction, forEach, forOwn, hasKey, isNull } from '@dxtmisha/functional-basic'

import { DesignLifecycleAbstract } from './DesignLifecycleAbstract'
import type { DesignComponents } from './DesignComponents'
import type { DesignName } from './DesignName'

import type {
  ConstrComponent,
  ConstrConstructor,
  ConstrConstructors,
  ConstrEmit,
  ConstrInstance,
  ConstrItem,
  ConstrItems,
  ConstrParameters
} from '../../types/constructorTypes'

/**
 * Abstract orchestrator for component logic dependencies. It captures the current Vue effect scope, stores shared constructor inputs, and lazily creates and caches dependency instances by string key.
 *
 * Абстрактный координатор зависимостей логики компонента. Сохраняет текущую область эффектов Vue и общие входные данные, лениво создаёт и кэширует зависимости по строковому ключу.
 */
export abstract class DesignLogicAbstract<
  E extends Element = Element,
  COMP extends ConstrComponent = ConstrComponent,
  EMITS extends ConstrItem = ConstrItem,
  SLOTS extends ConstrItem = ConstrItem,
  P extends ConstrItem = ConstrItem,
  CONSTRUCTORS extends ConstrConstructors<CONSTRUCTORS> = object
> {
  /** Item configurations and default constructors by dependency name / Конфигурации элементов и конструкторы по умолчанию по имени зависимости */
  protected abstract readonly constructorItems: ConstrItems<CONSTRUCTORS>

  /** Cached dependency instances / Сохраненные экземпляры зависимостей */
  protected readonly instances: {
    [K in keyof CONSTRUCTORS & string]?: ConstrInstance<CONSTRUCTORS, K>
  } = {}

  /** Callback after dependency mount callbacks / Обработчик после обработчиков монтирования зависимостей */
  protected readonly onMounted?: () => void
  /** Callback after dependency cleanup callbacks / Обработчик после обработчиков очистки зависимостей */
  protected readonly onUnmounted?: () => void

  /** Current effect scope / Текущая область реактивности */
  protected readonly scope = getCurrentScope()

  /**
   * Initializes DesignLogicAbstract with the supplied configuration.
   *
   * Инициализирует DesignLogicAbstract с переданными настройками.
   * @param props Input properties. / Входные свойства.
   * @param element Root element ref. / Ссылка на корневой элемент.
   * @param naming Shared DesignName helper. / Общий помощник DesignName.
   * @param components Connected component registry. / Реестр подключённых компонентов.
   * @param slots Named slot registry. / Реестр именованных слотов.
   * @param emits Component event emitter. / Функция событий компонента.
   * @param constructors Dependency constructor overrides. / Переопределения конструкторов зависимостей.
   * @param hasLifecycle Whether to register component lifecycle hooks; defaults to true. / Регистрировать ли хуки компонента; по умолчанию true.
   */
  constructor(
    protected readonly props: Readonly<P>,
    protected readonly element: Ref<E | undefined>,
    protected readonly naming: DesignName,
    protected readonly components?: DesignComponents<COMP, P>,
    protected readonly slots?: SLOTS,
    protected readonly emits?: ConstrEmit<EMITS>,
    protected readonly constructors?: Partial<CONSTRUCTORS>,
    hasLifecycle: boolean = true
  ) {
    if (
      hasLifecycle
      && getCurrentInstance()
    ) {
      onMounted(() => {
        const instances = Object.values(this.instances)
        this.isMounted.value = true

        if (this.scope?.active) {
          this.scope.run(() => {
            this.callLifecycle('onMounted', instances)
            this.initConditions()
            this.onMounted?.()
          })
        }
      })

      onUnmounted(() => {
        this.callLifecycle('onUnmounted')
        this.onUnmounted?.()
      })
    }
  }

  /** Whether the component mount hook has run / Выполнен ли обработчик монтирования компонента */
  readonly isMounted = ref(false)

  /**
   * Checks whether a dependency instance has already been created and cached.
   *
   * Проверяет, был ли уже создан и сохранён экземпляр зависимости.
   * @param name String key of a dependency constructor. / Строковый ключ конструктора зависимости.
   * @returns True if the dependency instance has been created. / True, если экземпляр зависимости уже создан.
   */
  hasInstance<K extends keyof CONSTRUCTORS & string>(name: K): boolean {
    return hasKey(this.instances, name) && Boolean(this.instances[name])
  }

  /**
   * Returns a cached dependency or creates it inside the captured active scope. Constructor arguments come from the optional `parameters()` factory. A failed constructor is not cached and can be retried.
   * Automatically binds the captured `EffectScope` via `setScope()` on `DesignLifecycleAbstract` instances upon initialization.
   *
   * Возвращает кэшированную зависимость или создаёт её в сохранённой активной области. Аргументы берутся из необязательной фабрики `parameters()`. Ошибка конструктора не кэшируется и допускает повторную попытку.
   * Автоматически передаёт сохранённую `EffectScope` через `setScope()` экземплярам `DesignLifecycleAbstract` при инициализации.
   * @param name String key of a dependency constructor. / Строковый ключ конструктора зависимости.
   * @returns Cached or newly created dependency instance. / Кэшированный либо созданный экземпляр зависимости.
   */
  getInstance<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K> {
    let instance = this.instances[name]

    if (!instance) {
      const Constructor = this.getConstructor(name)

      if (
        Constructor
        && this.scope?.active
      ) {
        this.scope.run(() => {
          const parameters = this.constructorItems[name]?.parameters?.() ?? []
          instance = new Constructor(...(parameters as ConstrParameters<CONSTRUCTORS, K>))
          this.instances[name] = instance

          if (this.isLifecycle(instance)) {
            instance.setScope(this.scope)

            if (this.isMounted.value) {
              this.callLifecycle('onMounted', [instance])
            }
          }
        })
      }
    }

    return instance as ConstrInstance<CONSTRUCTORS, K>
  }

  /**
   * Executes a callback with the dependency instance when it already exists, has no `canCreate` guard, or `canCreate()` returns true.
   *
   * Выполняет функцию обратного вызова с экземпляром зависимости, если он уже создан, отсутствует проверка `canCreate` или `canCreate()` возвращает true.
   * @param name String key of a dependency constructor. / Строковый ключ конструктора зависимости.
   * @param callback Callback invoked with the dependency instance. / Функция обратного вызова, получающая экземпляр зависимости.
   * @param defaultValue Default value or factory returned when the instance cannot be created. / Значение по умолчанию или фабрика, возвращаемая, если экземпляр нельзя создать.
   * @returns Callback result if executed, otherwise `defaultValue` or `undefined`. / Результат выполнения функции обратного вызова, иначе `defaultValue` или `undefined`.
   */
  callInstance<
    K extends keyof CONSTRUCTORS & string,
    R = void,
    D = undefined
  >(
    name: K,
    callback: (instance: ConstrInstance<CONSTRUCTORS, K>) => R,
    defaultValue?: D | (() => D)
  ): R | D {
    const canCreate = this.constructorItems[name]?.canCreate

    if (
      this.hasInstance(name)
      || isNull(canCreate)
      || executeFunction(canCreate)
    ) {
      const instance = this.getInstance(name)

      if (instance) {
        return callback(instance)
      }
    }

    return executeFunction(defaultValue) as R | D
  }

  /**
   * Executes a callback returning an array with the dependency instance when allowed, otherwise returns an empty array.
   *
   * Выполняет функцию обратного вызова, возвращающую массив, с экземпляром зависимости при наличии доступа, иначе возвращает пустой массив.
   * @param name String key of a dependency constructor. / Строковый ключ конструктора зависимости.
   * @param callback Callback invoked with the dependency instance. / Функция обратного вызова, получающая экземпляр зависимости.
   * @returns Callback array result if executed, otherwise an empty array. / Результат-массив функции обратного вызова, иначе пустой массив.
   */
  callInstanceArray<
    K extends keyof CONSTRUCTORS & string,
    T = unknown
  >(
    name: K,
    callback: (instance: ConstrInstance<CONSTRUCTORS, K>) => T[]
  ): T[] {
    return this.callInstance<K, T[], T[]>(name, callback, [])
  }

  /**
   * Executes a callback returning a boolean with the dependency instance when allowed, otherwise returns `false`.
   *
   * Выполняет функцию обратного вызова, возвращающую булево значение, с экземпляром зависимости при наличии доступа, иначе возвращает `false`.
   * @param name String key of a dependency constructor. / Строковый ключ конструктора зависимости.
   * @param callback Callback invoked with the dependency instance. / Функция обратного вызова, получающая экземпляр зависимости.
   * @returns Callback boolean result if executed, otherwise `false`. / Булев результат функции обратного вызова, иначе `false`.
   */
  callInstanceBoolean<K extends keyof CONSTRUCTORS & string>(
    name: K,
    callback: (instance: ConstrInstance<CONSTRUCTORS, K>) => boolean
  ): boolean {
    return this.callInstance<K, boolean, boolean>(name, callback, false)
  }

  /**
   * Delegates to `getInstance()` with the same key and result.
   *
   * Вызывает `getInstance()` с тем же ключом и результатом.
   * @param name String key of a dependency constructor. / Строковый ключ конструктора зависимости.
   * @returns Cached or newly created dependency instance. / Кэшированный либо созданный экземпляр зависимости.
   */
  i<K extends keyof CONSTRUCTORS & string>(name: K): ConstrInstance<CONSTRUCTORS, K> {
    return this.getInstance(name)
  }

  /**
   * Checks whether a dependency implements the lifecycle base class.
   *
   * Проверяет, является ли зависимость экземпляром базового класса жизненного цикла.
   * @param instance dependency instance / экземпляр зависимости
   * @returns whether the instance belongs to the lifecycle base class / принадлежит ли экземпляр базовому классу жизненного цикла
   */
  protected isLifecycle(instance: unknown): instance is DesignLifecycleAbstract {
    return instance instanceof DesignLifecycleAbstract
  }

  /**
   * Returns the constructor for the specified dependency name.
   *
   * Возвращает конструктор для указанного имени зависимости.
   * @param name dependency constructor name / имя конструктора зависимости
   * @returns dependency constructor / конструктор зависимости
   */
  protected getConstructor<K extends keyof CONSTRUCTORS & string>(name: K): ConstrConstructor<CONSTRUCTORS, K> {
    if (this.constructors?.[name]) {
      return this.constructors[name] as ConstrConstructor<CONSTRUCTORS, K>
    }

    return this.constructorItems[name]?.item as ConstrConstructor<CONSTRUCTORS, K>
  }

  /**
   * Calls dependency lifecycle callbacks synchronously.
   * On `'onUnmounted'`, automatically invokes `stopAll()` (`stopWatch()`, `stopAnimationFrame()`, and `stopEventAll()`) on each lifecycle dependency before calling `onUnmounted`.
   *
   * Синхронно вызывает обработчики жизненного цикла зависимостей.
   * При `'onUnmounted'` автоматически вызывает `stopAll()` (`stopWatch()`, `stopAnimationFrame()` и `stopEventAll()`) у каждой зависимости жизненного цикла перед `onUnmounted`.
   * @param name lifecycle callback name / имя обработчика жизненного цикла
   * @param instances dependency instances / экземпляры зависимостей
   * @returns no return value / нет возвращаемого значения
   */
  protected callLifecycle(
    name: 'onMounted' | 'onUnmounted',
    instances: unknown[] = Object.values(this.instances)
  ): void {
    forEach(instances, (instance) => {
      if (this.isLifecycle(instance)) {
        if (name === 'onUnmounted') {
          instance.stopAll()
        }

        instance[name]?.(this.scope)
      }
    })
  }

  /**
   * Initializes condition watchers for dependencies with defined conditions.
   *
   * Инициализирует наблюдатели условий для зависимостей с заданными условиями.
   * @returns no return value / нет возвращаемого значения
   */
  protected initConditions(): void {
    forOwn(this.constructorItems, (item, name) => {
      if (item?.conditions) {
        watch(
          item.conditions,
          (active) => {
            if (active) {
              this.getInstance(name)
            }
          },
          { immediate: true }
        )
      }
    })
  }
}
