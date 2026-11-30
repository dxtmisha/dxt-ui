import type { SearchOptions } from '@dxtmisha/functional'

/**
 * Type representing search properties for components and SearchInclude.
 *
 * Тип, описывающий свойства поиска для компонентов и SearchInclude.
 * @template [T=unknown] search item type / тип элемента поиска
 */
export type SearchPropsInclude<T = unknown> = {
  /** Input items list / Входной список элементов */
  list?: T[]

  /** Search string query / Строка поискового запроса */
  search?: string

  /** Columns or field names to search in / Колонки или названия полей для поиска */
  searchColumns?: string[]

  /** Additional search options / Дополнительные настройки поиска */
  searchOptions?: SearchOptions
}
