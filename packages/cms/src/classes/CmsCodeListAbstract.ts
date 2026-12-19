import type { CmsCodeItemAbstract } from './CmsCodeItemAbstract'
import type { CmsCodeItemBase } from '../types/cmsCodeItemTypes'

/**
 * Immutable abstract frontend list wrapper for collections of CMS records with a unique `code`.
 * Provides code/id lookups and membership checks without backend dependencies.
 *
 * Неизменяемый абстрактный клиентский класс-обёртка для списков записей CMS с уникальным `code`.
 * Предоставляет поиск по коду/ID и проверки наличия без зависимостей от бэкенда.
 */
export abstract class CmsCodeListAbstract<
  TData extends CmsCodeItemBase,
  TItem extends CmsCodeItemAbstract<TData>
> {
  /** Immutable list of wrapped item instances / Неизменяемый список обёрнутых элементов */
  protected readonly items: readonly TItem[]

  /**
   * Initializes an immutable list wrapper with an item factory and optional records.
   *
   * Инициализирует неизменяемую обёртку списка с фабрикой элементов и необязательным массивом записей.
   * @param createItem Factory creating a wrapped item instance / Фабрика создания обёртки элемента
   * @param list Optional array of item records / Необязательный массив записей
   */
  constructor(
    createItem: (data: Readonly<TData>) => TItem,
    list?: readonly TData[] | null
  ) {
    this.items = list ? list.map(record => createItem(record)) : []
  }

  /**
   * Checks whether an item with the specified code exists in the list.
   *
   * Проверяет, присутствует ли в списке элемент с указанным кодом.
   * @param code Item code to check / Код элемента для проверки
   * @returns True if the code is present / True, если код присутствует в списке
   */
  has(code: string): boolean {
    return this.items.some(item => item.isCode(code))
  }

  /**
   * Checks whether all specified codes exist in the list.
   *
   * Проверяет, присутствуют ли в списке все указанные коды.
   * @param codes Item codes to check / Коды элементов для проверки
   * @returns True if every code is present / True, если присутствуют все коды
   */
  hasAll(codes: readonly string[]): boolean {
    if (codes.length === 0) {
      return true
    }

    if (this.items.length === 0) {
      return false
    }

    if (codes.length === 1) {
      return this.has(codes[0])
    }

    const availableCodes = new Set(this.getCodes())

    return codes.every(code => availableCodes.has(code))
  }

  /**
   * Checks whether at least one of the specified codes exists in the list.
   *
   * Проверяет, присутствует ли в списке хотя бы один из указанных кодов.
   * @param codes Item codes to check / Коды элементов для проверки
   * @returns True if any code is present / True, если присутствует хотя бы один код
   */
  hasAny(codes: readonly string[]): boolean {
    if (codes.length === 0 || this.items.length === 0) {
      return false
    }

    if (codes.length === 1) {
      return this.has(codes[0])
    }

    const availableCodes = new Set(this.getCodes())

    return codes.some(code => availableCodes.has(code))
  }

  /**
   * Checks whether the list contains at least one item.
   *
   * Проверяет, содержит ли список хотя бы один элемент.
   * @returns True if the list is non-empty / True, если список не пуст
   */
  hasData(): boolean {
    return this.items.length > 0
  }

  /**
   * Finds a wrapped item by its unique code.
   *
   * Находит обёрнутый элемент по его уникальному коду.
   * @param code Item code to search / Код элемента для поиска
   * @returns Matching item or undefined / Найденный элемент или undefined
   */
  getByCode(code: string): TItem | undefined {
    return this.items.find(item => item.isCode(code))
  }

  /**
   * Finds a wrapped item by its unique identifier.
   *
   * Находит обёрнутый элемент по его уникальному идентификатору.
   * @param id Item identifier to search / Идентификатор элемента для поиска
   * @returns Matching item or undefined / Найденный элемент или undefined
   */
  getById(id: number): TItem | undefined {
    return this.items.find(item => item.getId() === id)
  }

  /**
   * Returns all defined codes in the list.
   *
   * Возвращает массив всех заданных кодов в списке.
   * @returns List of item codes / Список кодов элементов
   */
  getCodes(): string[] {
    return this.items
      .map(item => item.getCode())
      .filter((code): code is string => code !== undefined)
  }

  /**
   * Returns readonly raw data objects for all items in the list.
   *
   * Возвращает неизменяемые исходные объекты данных для всех элементов списка.
   * @returns Array of readonly item records / Массив неизменяемых записей
   */
  getData(): Readonly<TData>[] {
    return this.items
      .map(item => item.getData())
      .filter((data): data is Readonly<TData> => data !== undefined)
  }

  /**
   * Returns the number of items in the list.
   *
   * Возвращает количество элементов в списке.
   * @returns Item count / Количество элементов
   */
  getLength(): number {
    return this.items.length
  }

  /**
   * Returns the readonly array of wrapped item instances.
   *
   * Возвращает неизменяемый массив обёрнутых элементов.
   * @returns Readonly array of item wrappers / Неизменяемый массив обёрток элементов
   */
  getList(): readonly TItem[] {
    return this.items
  }
}
