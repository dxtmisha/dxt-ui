import { RegistryInstance } from './RegistryInstance'

import type {
  RegistryChangeCallback,
  RegistryGroup,
  RegistryId,
  RegistryItem
} from '../types/registryTypes'

/**
 * Static wrapper class for managing global application-level settings and executable entries.
 * Delegates all operations to a single process-wide singleton instance of RegistryInstance.
 * Intentionally shared across the entire server process (including SSR requests).
 *
 * Статический класс-обёртка для управления глобальными настройками приложения и исполняемыми записями.
 * Делегирует все операции единому глобальному экземпляру синглтона RegistryInstance.
 * Намеренно является общим для всего серверного процесса (включая SSR-запросы).
 */
export class Registry {
  /** Global RegistryInstance singleton / Глобальный экземпляр синглтона RegistryInstance */
  protected static item?: RegistryInstance

  /**
   * Checks whether an entry with the given id exists and is currently active.
   *
   * Проверяет, существует ли запись с указанным id и активна ли она в данный момент.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @returns true if entry exists and is active / true, если запись существует и активна
   */
  static is(id: RegistryId): boolean {
    return this.getItem().is(id)
  }

  /**
   * Checks whether an entry with the given id exists in the global registry.
   * Includes inactive entries by default; pass `false` to check only active entries.
   *
   * Проверяет наличие записи с указанным id в глобальном реестре.
   * По умолчанию учитывает неактивные записи; передайте `false`, чтобы проверять только активные записи.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @param includeInactive whether to include inactive entries (defaults to `true`) / учитывать ли неактивные записи (по умолчанию `true`)
   * @returns true if matching entry exists / true, если запись найдена
   */
  static has(
    id: RegistryId,
    includeInactive: boolean = true
  ): boolean {
    return this.getItem().has(id, includeInactive)
  }

  /**
   * Checks whether at least one entry exists for the given group in the global registry.
   *
   * Проверяет наличие хотя бы одной записи для указанной группы в глобальном реестре.
   * @param group group identifier / идентификатор группы
   * @param includeInactive whether to include inactive entries / учитывать ли неактивные записи
   * @returns true if matching entries exist / true, если найдены записи группы
   */
  static hasGroup(
    group: RegistryGroup,
    includeInactive: boolean = false
  ): boolean {
    return this.getItem().hasGroup(group, includeInactive)
  }

  /**
   * Returns a global registry entry by its unique id.
   *
   * Возвращает запись глобального реестра по её уникальному id.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @param includeInactive whether to return the entry even if it is inactive / возвращать ли запись, даже если она неактивна
   * @returns matching registry entry or undefined / найденная запись реестра или undefined
   */
  static get<Data = Record<string, unknown>, Result = unknown>(
    id: RegistryId,
    includeInactive: boolean = false
  ): RegistryItem<Data, Result> | undefined {
    return this.getItem().get<Data, Result>(id, includeInactive)
  }

  /**
   * Returns all entries belonging to the given group from the global registry, sorted by descending priority.
   *
   * Возвращает все записи указанной группы из глобального реестра, отсортированные по убыванию приоритета.
   * @param group group identifier / идентификатор группы
   * @param includeInactive whether to include inactive entries / включать ли неактивные записи
   * @returns matching entries ordered by priority / найденные записи, отсортированные по приоритету
   */
  static getByGroup<Data = Record<string, unknown>, Result = unknown>(
    group: RegistryGroup,
    includeInactive: boolean = false
  ): RegistryItem<Data, Result>[] {
    return this.getItem().getByGroup<Data, Result>(group, includeInactive)
  }

  /**
   * Returns the process-wide singleton instance of RegistryInstance.
   *
   * Возвращает единый глобальный экземпляр синглтона RegistryInstance.
   * @returns RegistryInstance instance / экземпляр RegistryInstance
   */
  static getItem(): RegistryInstance {
    if (!this.item) {
      this.item = new RegistryInstance()
    }

    return this.item
  }

  /**
   * Returns a shallow copy of entries from the global registry, sorted by descending priority.
   *
   * Возвращает поверхностную копию записей глобального реестра, отсортированных по убыванию приоритета.
   * @param includeInactive whether to include inactive entries / включать ли неактивные записи
   * @returns list of entries ordered by priority / список записей, отсортированных по приоритету
   */
  static getList<Data = Record<string, unknown>, Result = unknown>(
    includeInactive: boolean = false
  ): RegistryItem<Data, Result>[] {
    return this.getItem().getList<Data, Result>(includeInactive)
  }

  /**
   * Adds an entry to the global registry or replaces an existing entry with the same id.
   *
   * Добавляет запись в глобальный реестр или заменяет существующую запись с тем же id.
   * @param item registry entry to add or replace / добавляемая или заменяемая запись реестра
   * @returns void / ничего не возвращает
   */
  static add<Data = Record<string, unknown>, Result = unknown>(
    item: RegistryItem<Data, Result>
  ): void {
    this.getItem().add(item)
  }

  /**
   * Registers a callback invoked whenever global registry entries change.
   * Duplicate references to the same callback are ignored.
   *
   * Регистрирует функцию обратного вызова, срабатывающую при каждом изменении записей глобального реестра.
   * Повторная регистрация той же ссылки на функцию игнорируется.
   * @param callback change listener callback / функция-слушатель изменений
   * @returns void / ничего не возвращает
   */
  static addCallback(callback: RegistryChangeCallback): void {
    this.getItem().addCallback(callback)
  }

  /**
   * Adds multiple homogeneous entries to the global registry, replacing entries with matching ids.
   *
   * Добавляет несколько однотипных записей в глобальный реестр, заменяя записи с совпадающими id.
   * @param items list of registry entries / список записей реестра
   * @returns void / ничего не возвращает
   */
  static addList<Data = Record<string, unknown>, Result = unknown>(
    items: ReadonlyArray<RegistryItem<Data, Result>>
  ): void
  /**
   * Adds multiple heterogeneous entries to the global registry, replacing entries with matching ids.
   *
   * Добавляет несколько разнородных записей в глобальный реестр, заменяя записи с совпадающими id.
   * @param items list of heterogeneous registry entries / список разнородных записей реестра
   * @returns void / ничего не возвращает
   */
  static addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void
  static addList(items: ReadonlyArray<RegistryItem<unknown, unknown>>): void {
    this.getItem().addList(items)
  }

  /**
   * Removes an entry from the global registry by its unique id.
   *
   * Удаляет запись из глобального реестра по её уникальному id.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @returns void / ничего не возвращает
   */
  static remove(id: RegistryId): void {
    this.getItem().remove(id)
  }

  /**
   * Removes all entries belonging to the given group from the global registry.
   *
   * Удаляет все записи указанной группы из глобального реестра.
   * @param group group identifier / идентификатор группы
   * @returns void / ничего не возвращает
   */
  static removeByGroup(group: RegistryGroup): void {
    this.getItem().removeByGroup(group)
  }

  /**
   * Unregisters a previously registered change callback from the global registry.
   *
   * Отменяет регистрацию ранее добавленной функции-слушателя изменений из глобального реестра.
   * @param callback change listener callback / функция-слушатель изменений
   * @returns void / ничего не возвращает
   */
  static removeCallback(callback: RegistryChangeCallback): void {
    this.item?.removeCallback(callback)
  }

  /**
   * Removes all entries from the global registry while keeping registered change callbacks.
   *
   * Удаляет все записи из глобального реестра, сохраняя зарегистрированные слушатели изменений.
   * @returns void / ничего не возвращает
   */
  static reset(): void {
    this.item?.reset()
  }

  /**
   * Executes the active entry matching the given id in the global registry.
   *
   * Выполняет активную запись с указанным id в глобальном реестре.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @returns execution result or undefined / результат выполнения или undefined
   */
  static execute<Result = unknown>(id: RegistryId): Result | undefined {
    return this.getItem().execute<Result>(id)
  }

  /**
   * Executes all active entries in the given group from the global registry in descending priority order.
   *
   * Выполняет все активные записи указанной группы из глобального реестра в порядке убывания приоритета.
   * @param group group identifier / идентификатор группы
   * @returns array of execution results in priority order / массив результатов выполнения в порядке приоритета
   */
  static executeByGroup<Result = unknown>(group: RegistryGroup): Result[] {
    return this.getItem().executeByGroup<Result>(group)
  }
}
