import type { Ref } from 'vue'
import type { SortDir, SortFunction } from '@dxtmisha/functional'

/** Target column(s) or property key(s) for sorting / Целевая колонка (колонки) или ключ (ключи) свойств для сортировки */
export type SortColumn = string | readonly string[] | Record<string, SortDir>

/**
 * Priority target column(s), reactive ref, or getter callback for SortInclude /
 * Приоритетная целевая колонка (колонки), реактивный реф или функция-геттер для SortInclude
 */
export type SortIncludeSort = SortColumn
  | Readonly<Ref<SortColumn | undefined>>
  | (() => SortColumn | Readonly<Ref<SortColumn | undefined>> | undefined)

/**
 * Priority sorting direction, reactive ref, or getter callback for SortInclude /
 * Приоритетное направление сортировки, реактивный реф или функция-геттер для SortInclude
 */
export type SortIncludeSortDir = SortDir
  | Readonly<Ref<SortDir | undefined>>
  | (() => SortDir | Readonly<Ref<SortDir | undefined>> | undefined)

/**
 * Target list array, reactive ref, or getter callback for SortInclude /
 * Целевой массив списка, реактивный реф или функция-геттер для SortInclude
 * @template [T=unknown] list item type / тип элемента списка
 */
export type SortIncludeList<T = unknown> = readonly T[]
  | Readonly<Ref<readonly T[] | undefined>>
  | (() => readonly T[] | Readonly<Ref<readonly T[] | undefined>> | undefined)

/**
 * Sort properties for components and SortInclude /
 * Свойства сортировки для компонентов и SortInclude
 * @template [T=unknown] list item type / тип элемента списка
 */
export type SortPropsInclude<T = unknown> = {
  /** Input items list / Входной список элементов */
  list?: T[]

  /** Target column(s) or property key(s) for sorting / Целевая колонка (колонки) или ключ (ключи) свойств для сортировки */
  sort?: SortColumn

  /** Sorting direction ('asc' or 'desc') / Направление сортировки ('asc' или 'desc') */
  sortDir?: SortDir

  /** Custom sorting comparison function / Пользовательская функция сравнения для сортировки */
  sortFunction?: SortFunction<T>
}
