import { isFunction } from '../functions/isFunction'

import { ErrorCenter } from './ErrorCenter'

import type {
  RegistryChangeAction,
  RegistryChangeCallback,
  RegistryGroup,
  RegistryId,
  RegistryItem
} from '../types/registryTypes'

/** Default priority for registry entries / Приоритет по умолчанию для записей реестра */
const REGISTRY_DEFAULT_PRIORITY = 500

/**
 * Instance class for storing and executing prioritized entries grouped by group and identified by a unique id.
 * Entries can carry arbitrary data, an optional active predicate (defaults to `true`), a numeric priority,
 * and an optional execution function that receives the entry's `data`.
 *
 * Класс-экземпляр для хранения и выполнения приоритизированных записей, объединённых по группам
 * и идентифицируемых по уникальному id. Каждая запись может содержать произвольные данные `data`,
 * необязательную функцию проверки активности (по умолчанию `true`), числовой приоритет
 * и необязательную функцию выполнения, получающую `data`.
 */
export class RegistryInstance {
  /** Stored registry entries sorted by descending priority / Хранимые записи реестра, отсортированные по убыванию приоритета */
  protected items: RegistryItem<unknown, unknown>[] = []
  /** Registered change listener callbacks / Зарегистрированные функции обратного вызова для отслеживания изменений */
  protected callbacks: Set<RegistryChangeCallback> = new Set()

  /**
   * Constructor for RegistryInstance.
   *
   * Конструктор RegistryInstance.
   * @param items initial list of registry entries / начальный список записей реестра
   */
  constructor(
    items?: ReadonlyArray<RegistryItem<unknown, unknown>>
  ) {
    if (items) {
      this.addList(items)
    }
  }

  /**
   * Checks whether an entry with the given id exists and is currently active.
   *
   * Проверяет, существует ли запись с указанным id и активна ли она в данный момент.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @returns true if entry exists and is active / true, если запись существует и активна
   */
  is(id: RegistryId): boolean {
    return Boolean(this.get(id))
  }

  /**
   * Checks whether an entry with the given id exists in the registry.
   * Includes inactive entries by default; pass `false` to check only active entries.
   *
   * Проверяет наличие записи с указанным id в реестре.
   * По умолчанию учитывает неактивные записи; передайте `false`, чтобы проверять только активные записи.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @param includeInactive whether to include inactive entries (defaults to `true`) / учитывать ли неактивные записи (по умолчанию `true`)
   * @returns true if matching entry exists / true, если запись найдена
   */
  has(
    id: RegistryId,
    includeInactive: boolean = true
  ): boolean {
    return Boolean(this.get(id, includeInactive))
  }

  /**
   * Checks whether at least one entry exists for the given group.
   *
   * Проверяет наличие хотя бы одной записи для указанной группы.
   * @param group group identifier / идентификатор группы
   * @param includeInactive whether to include inactive entries / учитывать ли неактивные записи
   * @returns true if matching entries exist / true, если найдены записи группы
   */
  hasGroup(
    group: RegistryGroup,
    includeInactive: boolean = false
  ): boolean {
    return this.items.some(
      item => item.group === group && (includeInactive || this.isItemActive(item))
    )
  }

  /**
   * Returns a registry entry by its unique id.
   *
   * Возвращает запись реестра по её уникальному id.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @param includeInactive whether to return the entry even if it is inactive / возвращать ли запись, даже если она неактивна
   * @returns matching registry entry or undefined / найденная запись реестра или undefined
   */
  get<Data = Record<string, unknown>, Result = unknown>(
    id: RegistryId,
    includeInactive: boolean = false
  ): RegistryItem<Data, Result> | undefined {
    const item = this.items.find(current => current.id === id)

    if (!item) {
      return undefined
    }

    if (!includeInactive && !this.isItemActive(item)) {
      return undefined
    }

    return item as RegistryItem<Data, Result>
  }

  /**
   * Returns all entries belonging to the given group, sorted by descending priority.
   *
   * Возвращает все записи указанной группы, отсортированные по убыванию приоритета.
   * @param group group identifier / идентификатор группы
   * @param includeInactive whether to include inactive entries / включать ли неактивные записи
   * @returns matching entries ordered by priority / найденные записи, отсортированные по приоритету
   */
  getByGroup<Data = Record<string, unknown>, Result = unknown>(
    group: RegistryGroup,
    includeInactive: boolean = false
  ): RegistryItem<Data, Result>[] {
    return this.items.filter((item) => {
      if (item.group !== group) {
        return false
      }

      return includeInactive || this.isItemActive(item)
    }) as RegistryItem<Data, Result>[]
  }

  /**
   * Returns a shallow copy of entries in the registry, sorted by descending priority.
   *
   * Возвращает поверхностную копию записей реестра, отсортированных по убыванию приоритета.
   * @param includeInactive whether to include inactive entries / включать ли неактивные записи
   * @returns list of entries ordered by priority / список записей, отсортированных по приоритету
   */
  getList<Data = Record<string, unknown>, Result = unknown>(
    includeInactive: boolean = false
  ): RegistryItem<Data, Result>[] {
    if (includeInactive) {
      return [...this.items] as RegistryItem<Data, Result>[]
    }

    return this.items.filter(item => this.isItemActive(item)) as RegistryItem<Data, Result>[]
  }

  /**
   * Adds an entry to the registry or replaces an existing entry with the same id.
   * Maintains descending priority ordering.
   *
   * Добавляет запись в реестр или заменяет существующую запись с тем же id.
   * Поддерживает сортировку по убыванию приоритета.
   * @param item registry entry to add or replace / добавляемая или заменяемая запись реестра
   * @returns this instance / текущий экземпляр
   */
  add<Data = Record<string, unknown>, Result = unknown>(
    item: RegistryItem<Data, Result>
  ): this {
    const existingIndex = this.items.findIndex(current => current.id === item.id)

    if (existingIndex !== -1) {
      this.items[existingIndex] = item
    } else {
      this.items.push(item)
    }

    this.sortItems()
    this.emitChange('add')

    return this
  }

  /**
   * Registers a callback invoked whenever registry entries change.
   * Duplicate references to the same callback are ignored.
   *
   * Регистрирует функцию обратного вызова, срабатывающую при каждом изменении записей реестра.
   * Повторная регистрация той же ссылки на функцию игнорируется.
   * @param callback change listener callback / функция-слушатель изменений
   * @returns this instance / текущий экземпляр
   */
  addCallback(callback: RegistryChangeCallback): this {
    this.callbacks.add(callback)

    return this
  }

  /**
   * Adds multiple homogeneous entries to the registry, replacing entries with matching ids,
   * and sorts the registry once after all updates.
   *
   * Добавляет несколько однотипных записей в реестр, заменяя записи с совпадающими id,
   * и выполняет сортировку один раз после всех обновлений.
   * @param items list of registry entries / список записей реестра
   * @returns this instance / текущий экземпляр
   */
  addList<Data = Record<string, unknown>, Result = unknown>(
    items: ReadonlyArray<RegistryItem<Data, Result>>
  ): this
  /**
   * Adds multiple heterogeneous entries to the registry, replacing entries with matching ids,
   * and sorts the registry once after all updates.
   *
   * Добавляет несколько разнородных записей в реестр, заменяя записи с совпадающими id,
   * и выполняет сортировку один раз после всех обновлений.
   * @param items list of heterogeneous registry entries / список разнородных записей реестра
   * @returns this instance / текущий экземпляр
   */
  addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): this
  addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): this {
    if (items.length === 0) {
      return this
    }

    const indexMap = new Map<RegistryId, number>()
    const currentLength = this.items.length

    for (let index = 0; index < currentLength; index++) {
      indexMap.set(this.items[index].id, index)
    }

    for (const item of items) {
      const existingIndex = indexMap.get(item.id)

      if (existingIndex !== undefined) {
        this.items[existingIndex] = item
      } else {
        indexMap.set(item.id, this.items.length)
        this.items.push(item)
      }
    }

    this.sortItems()
    this.emitChange('addList')

    return this
  }

  /**
   * Removes an entry from the registry by its unique id.
   *
   * Удаляет запись из реестра по её уникальному id.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @returns this instance / текущий экземпляр
   */
  remove(id: RegistryId): this {
    const previousLength = this.items.length
    this.items = this.items.filter(item => item.id !== id)

    if (this.items.length !== previousLength) {
      this.emitChange('remove')
    }

    return this
  }

  /**
   * Removes all entries belonging to the given group.
   *
   * Удаляет все записи указанной группы.
   * @param group group identifier / идентификатор группы
   * @returns this instance / текущий экземпляр
   */
  removeByGroup(group: RegistryGroup): this {
    const previousLength = this.items.length
    this.items = this.items.filter(item => item.group !== group)

    if (this.items.length !== previousLength) {
      this.emitChange('removeByGroup')
    }

    return this
  }

  /**
   * Unregisters a previously registered change callback.
   *
   * Отменяет регистрацию ранее добавленной функции-слушателя изменений.
   * @param callback change listener callback / функция-слушатель изменений
   * @returns this instance / текущий экземпляр
   */
  removeCallback(callback: RegistryChangeCallback): this {
    this.callbacks.delete(callback)

    return this
  }

  /**
   * Removes all entries from the registry while keeping registered change callbacks.
   *
   * Удаляет все записи из реестра, сохраняя зарегистрированные слушатели изменений.
   * @returns this instance / текущий экземпляр
   */
  reset(): this {
    if (this.items.length === 0) {
      return this
    }

    this.items = []
    this.emitChange('reset')

    return this
  }

  /**
   * Executes the active entry matching the given id by passing its `data` to `execute`.
   * Returns `undefined` if the entry does not exist, is inactive, or has no `execute` function.
   *
   * Выполняет активную запись с указанным id, передавая её `data` в `execute`.
   * Возвращает `undefined`, если запись не найдена, неактивна или не содержит функцию `execute`.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @returns execution result or undefined / результат выполнения или undefined
   */
  execute<Result = unknown>(id: RegistryId): Result | undefined {
    const item = this.get<unknown, Result>(id)

    if (item && isFunction(item.execute)) {
      return item.execute(item.data)
    }

    return undefined
  }

  /**
   * Executes all active entries in the given group in descending priority order,
   * passing each entry's `data` to its `execute` function.
   * Entries without an `execute` function are skipped.
   *
   * Выполняет все активные записи указанной группы в порядке убывания приоритета,
   * передавая `data` каждой записи в её функцию `execute`.
   * Записи без функции `execute` пропускаются.
   * @param group group identifier / идентификатор группы
   * @returns array of execution results in priority order / массив результатов выполнения в порядке приоритета
   */
  executeByGroup<Result = unknown>(group: RegistryGroup): Result[] {
    const results: Result[] = []
    const items = this.getByGroup<unknown, Result>(group)

    for (const item of items) {
      if (isFunction(item.execute)) {
        results.push(item.execute(item.data))
      }
    }

    return results
  }

  /**
   * Evaluates whether the given entry is currently active.
   * Returns `true` when `isActive` is not defined.
   *
   * Вычисляет, активна ли указанная запись.
   * Возвращает `true`, если функция `isActive` не задана.
   * @param item registry entry / запись реестра
   * @returns active state / флаг активности
   */
  protected isItemActive(item: RegistryItem<unknown, unknown>): boolean {
    return isFunction(item.isActive) ? Boolean(item.isActive(item.data)) : true
  }

  /**
   * Returns the effective numeric priority of a registry entry.
   *
   * Возвращает эффективный числовой приоритет записи реестра.
   * @param item registry entry / запись реестра
   * @returns entry priority or default priority / приоритет записи или приоритет по умолчанию
   */
  protected getPriority(item: RegistryItem<unknown, unknown>): number {
    return item.priority !== undefined && !Number.isNaN(item.priority)
      ? item.priority
      : REGISTRY_DEFAULT_PRIORITY
  }

  /**
   * Notifies registered change callbacks using a snapshot of the listener set.
   * Skips callbacks unregistered during the notification and isolates thrown errors via ErrorCenter.
   *
   * Уведомляет зарегистрированные слушатели изменений по снимку набора колбэков.
   * Пропускает слушатели, удалённые во время уведомления, и изолирует выброшенные ошибки через ErrorCenter.
   * @param action type of mutation performed / тип выполненного изменения
   * @returns void / ничего не возвращает
   */
  protected emitChange(action: RegistryChangeAction): void {
    if (this.callbacks.size === 0) {
      return
    }

    for (const callback of [...this.callbacks]) {
      if (!this.callbacks.has(callback)) {
        continue
      }

      try {
        callback(action)
      } catch (error) {
        ErrorCenter.on({
          group: 'registry',
          code: 'callback',
          details: error
        })
      }
    }
  }

  /**
   * Sorts stored entries in descending order of priority.
   * Relies on stable sort so entries with equal priority preserve insertion order.
   *
   * Сортирует хранимые записи по убыванию приоритета.
   * Опирается на стабильную сортировку, чтобы записи с равным приоритетом сохраняли порядок добавления.
   * @returns void / ничего не возвращает
   */
  protected sortItems(): void {
    this.items.sort((firstItem, secondItem) => {
      const firstPriority = this.getPriority(firstItem)
      const secondPriority = this.getPriority(secondItem)

      if (firstPriority === secondPriority) {
        return 0
      }

      return secondPriority > firstPriority ? 1 : -1
    })
  }
}
