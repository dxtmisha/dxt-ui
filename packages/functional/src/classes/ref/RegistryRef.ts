import {
  computed,
  type ComputedRef,
  readonly,
  shallowRef,
  type ShallowRef
} from 'vue'
import {
  Registry,
  type RegistryChangeCallback,
  type RegistryGroup,
  type RegistryId,
  type RegistryItem
} from '@dxtmisha/functional-basic'

import { getRef } from '../../functions/ref/getRef'

import type { RefOrNormal } from '../../types/refTypes'

/**
 * Static reactive facade for the global process-wide `Registry`.
 * Maintains a single shared version ref subscribed once to `Registry.addCallback(...)`,
 * so all returned `ComputedRef` projections update automatically on every registry mutation
 * without leaking per-request SSR listeners.
 *
 * Статический реактивный фасад для глобального реестра `Registry`.
 * Хранит единый общий счётчик версии, подписанный один раз на `Registry.addCallback(...)`,
 * поэтому все возвращаемые `ComputedRef` автоматически обновляются при каждом изменении реестра
 * без утечек слушателей на каждый SSR-запрос.
 *
 * @remarks
 * Methods `is`, `has`, `hasGroup`, `get`, `getByGroup`, and `getList` allocate a new `computed()` on each call.
 * Inside an existing `computed()` or `watch()`, read `RegistryRef.getVersion().value` and call `Registry.*` directly.
 *
 * Методы `is`, `has`, `hasGroup`, `get`, `getByGroup` и `getList` создают новый `computed()` при каждом вызове.
 * Внутри существующего `computed()` или `watch()` читайте `RegistryRef.getVersion().value` и вызывайте `Registry.*` напрямую.
 */
export class RegistryRef {
  /** Shared reactive mutation counter / Общий реактивный счётчик изменений */
  protected static version?: ShallowRef<number>
  /** Cached read-only view of the mutation counter / Кэшированное представление счётчика изменений только для чтения */
  protected static readonlyVersion?: Readonly<ShallowRef<number>>

  /**
   * Returns a computed active state for the entry with the given id.
   *
   * Возвращает вычисляемый флаг активности записи с указанным id.
   * @param id unique entry identifier or ref / уникальный идентификатор записи или ref
   * @returns computed active flag / вычисляемый флаг активности
   */
  static is(id: RefOrNormal<RegistryId>): ComputedRef<boolean> {
    return this.createComputed(() => Registry.is(getRef(id)))
  }

  /**
   * Returns a computed existence flag for the entry with the given id.
   * Includes inactive entries by default; pass `false` to check only active entries.
   *
   * Возвращает вычисляемый флаг наличия записи с указанным id.
   * По умолчанию учитывает неактивные записи; передайте `false`, чтобы проверять только активные записи.
   * @param id unique entry identifier or ref / уникальный идентификатор записи или ref
   * @param includeInactive whether to include inactive entries (defaults to `true`) / учитывать ли неактивные записи (по умолчанию `true`)
   * @returns computed existence flag / вычисляемый флаг наличия записи
   */
  static has(
    id: RefOrNormal<RegistryId>,
    includeInactive: RefOrNormal<boolean> = true
  ): ComputedRef<boolean> {
    return this.createComputed(() => Registry.has(getRef(id), getRef(includeInactive)))
  }

  /**
   * Returns a computed flag indicating whether at least one entry exists for the given group.
   *
   * Возвращает вычисляемый флаг наличия хотя бы одной записи для указанной группы.
   * @param group group identifier or ref / идентификатор группы или ref
   * @param includeInactive whether to include inactive entries / учитывать ли неактивные записи
   * @returns computed group existence flag / вычисляемый флаг наличия записей группы
   */
  static hasGroup(
    group: RefOrNormal<RegistryGroup>,
    includeInactive: RefOrNormal<boolean> = false
  ): ComputedRef<boolean> {
    return this.createComputed(() => Registry.hasGroup(getRef(group), getRef(includeInactive)))
  }

  /**
   * Returns a computed registry entry matching the given id.
   *
   * Возвращает вычисляемую запись реестра с указанным id.
   * @param id unique entry identifier or ref / уникальный идентификатор записи или ref
   * @param includeInactive whether to include inactive entries / учитывать ли неактивные записи
   * @returns computed registry entry or undefined / вычисляемая запись реестра или undefined
   */
  static get<Data = Record<string, unknown>, Result = unknown>(
    id: RefOrNormal<RegistryId>,
    includeInactive: RefOrNormal<boolean> = false
  ): ComputedRef<RegistryItem<Data, Result> | undefined> {
    return this.createComputed(() => Registry.get<Data, Result>(getRef(id), getRef(includeInactive)))
  }

  /**
   * Returns a computed list of entries belonging to the given group, sorted by descending priority.
   *
   * Возвращает вычисляемый список записей указанной группы, отсортированных по убыванию приоритета.
   * @param group group identifier or ref / идентификатор группы или ref
   * @param includeInactive whether to include inactive entries / включать ли неактивные записи
   * @returns computed list of group entries / вычисляемый список записей группы
   */
  static getByGroup<Data = Record<string, unknown>, Result = unknown>(
    group: RefOrNormal<RegistryGroup>,
    includeInactive: RefOrNormal<boolean> = false
  ): ComputedRef<RegistryItem<Data, Result>[]> {
    return this.createComputed(() => Registry.getByGroup<Data, Result>(getRef(group), getRef(includeInactive)))
  }

  /**
   * Returns a computed shallow copy of registry entries sorted by descending priority.
   *
   * Возвращает вычисляемую поверхностную копию записей реестра, отсортированных по убыванию приоритета.
   * @param includeInactive whether to include inactive entries / включать ли неактивные записи
   * @returns computed list of entries / вычисляемый список записей
   */
  static getList<Data = Record<string, unknown>, Result = unknown>(
    includeInactive: RefOrNormal<boolean> = false
  ): ComputedRef<RegistryItem<Data, Result>[]> {
    return this.createComputed(() => Registry.getList<Data, Result>(getRef(includeInactive)))
  }

  /**
   * Returns a shared read-only ref that increments on every actual mutation of `Registry`.
   * Useful inside an existing `computed()` or `watch()` to avoid allocating nested `computed()` refs.
   *
   * Возвращает общую реактивную ссылку только для чтения, увеличивающуюся при каждом фактическом изменении `Registry`.
   * Удобно использовать внутри существующего `computed()` или `watch()`, чтобы не создавать вложенные `computed()`.
   * @returns read-only mutation version ref / реактивный счётчик изменений только для чтения
   */
  static getVersion(): Readonly<ShallowRef<number>> {
    if (!this.readonlyVersion) {
      this.readonlyVersion = readonly(this.getVersionRef())
    }

    return this.readonlyVersion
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
    Registry.add(item)
  }

  /**
   * Registers a callback invoked whenever global registry entries change.
   *
   * Регистрирует функцию обратного вызова, срабатывающую при каждом изменении записей глобального реестра.
   * @param callback change listener callback / функция-слушатель изменений
   * @returns void / ничего не возвращает
   */
  static addCallback(callback: RegistryChangeCallback): void {
    Registry.addCallback(callback)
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
    Registry.addList(items)
  }

  /**
   * Removes an entry from the global registry by its unique id.
   *
   * Удаляет запись из глобального реестра по её уникальному id.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @returns void / ничего не возвращает
   */
  static remove(id: RegistryId): void {
    Registry.remove(id)
  }

  /**
   * Removes all entries belonging to the given group from the global registry.
   *
   * Удаляет все записи указанной группы из глобального реестра.
   * @param group group identifier / идентификатор группы
   * @returns void / ничего не возвращает
   */
  static removeByGroup(group: RegistryGroup): void {
    Registry.removeByGroup(group)
  }

  /**
   * Unregisters a previously registered change callback from the global registry.
   *
   * Отменяет регистрацию ранее добавленной функции-слушателя изменений из глобального реестра.
   * @param callback change listener callback / функция-слушатель изменений
   * @returns void / ничего не возвращает
   */
  static removeCallback(callback: RegistryChangeCallback): void {
    Registry.removeCallback(callback)
  }

  /**
   * Removes all entries from the global registry while keeping registered change callbacks.
   *
   * Удаляет все записи из глобального реестра, сохраняя зарегистрированные слушатели изменений.
   * @returns void / ничего не возвращает
   */
  static reset(): void {
    Registry.reset()
  }

  /**
   * Executes the active entry matching the given id in the global registry.
   *
   * Выполняет активную запись с указанным id в глобальном реестре.
   * @param id unique entry identifier / уникальный идентификатор записи
   * @returns execution result or undefined / результат выполнения или undefined
   */
  static execute<Result = unknown>(id: RegistryId): Result | undefined {
    return Registry.execute<Result>(id)
  }

  /**
   * Executes all active entries in the given group from the global registry in descending priority order.
   *
   * Выполняет все активные записи указанной группы из глобального реестра в порядке убывания приоритета.
   * @param group group identifier / идентификатор группы
   * @returns array of execution results in priority order / массив результатов выполнения в порядке приоритета
   */
  static executeByGroup<Result = unknown>(group: RegistryGroup): Result[] {
    return Registry.executeByGroup<Result>(group)
  }

  /**
   * Lazily initializes the shared version ref and subscribes once to `Registry` changes.
   *
   * Лениво инициализирует общий счётчик версии и один раз подписывается на изменения `Registry`.
   * @returns mutable internal version ref / внутренний реактивный счётчик изменений
   */
  protected static getVersionRef(): ShallowRef<number> {
    if (!this.version) {
      this.version = shallowRef(0)
      Registry.addCallback(this.handleChange)
    }

    return this.version
  }

  /**
   * Creates a computed ref subscribed to the shared `Registry` mutation counter.
   *
   * Создаёт вычисляемую ссылку, подписанную на общий счётчик изменений `Registry`.
   * @param getter reactive reader executed on version or input changes / реактивная функция чтения данных
   * @returns computed projection / вычисляемая проекция
   */
  protected static createComputed<T>(getter: () => T): ComputedRef<T> {
    const version = this.getVersionRef()

    return computed(() => {
      void version.value
      return getter()
    })
  }

  /**
   * Increments the shared version ref when `Registry` reports a mutation.
   *
   * Увеличивает общий счётчик версии при уведомлении об изменении `Registry`.
   * @returns void / ничего не возвращает
   */
  protected static handleChange(): void {
    if (RegistryRef.version) {
      RegistryRef.version.value++
    }
  }
}
