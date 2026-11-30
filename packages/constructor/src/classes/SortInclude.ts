import { computed, isRef, type Ref } from 'vue'
import {
  executeFunction,
  isObjectNotArray,
  isString,
  sortList,
  toArray,
  type SortColumnItem,
  type SortDir
} from '@dxtmisha/functional'

import type {
  SortIncludeList,
  SortIncludeSort,
  SortIncludeSortDir,
  SortPropsInclude
} from '../types/sortTypes'

/**
 * Class representing sorting logic across components.
 * Manages multi-column sorting of a list by column/property key(s), direction(s), or custom compare function.
 *
 * Класс для управления логикой сортировки в компонентах.
 * Управляет мультиколоночной сортировкой списка по ключам колонок, направлениям или пользовательской функции сравнения.
 * @template [T=unknown] list item type / тип элемента списка
 */
export class SortInclude<T = unknown> {
  /**
   * Constructor for SortInclude.
   *
   * Конструктор для SortInclude.
   * @param props input sort properties / входные свойства сортировки
   * @param targetList target list array, reactive ref, or callback function returning list / целевой массив списка, реактивный реф или функция обратного вызова, возвращающая список
   * @param sort priority target column(s), reactive ref, or callback function returning column(s) / приоритетная целевая колонка (колонки), реактивный реф или функция обратного вызова
   * @param sortDir priority sorting direction, reactive ref, or callback function returning direction / приоритетное направление сортировки, реактивный реф или функция обратного вызова
   */
  constructor(
    protected readonly props: Readonly<SortPropsInclude<T>>,
    protected readonly targetList?: SortIncludeList<T>,
    protected readonly sort?: SortIncludeSort,
    protected readonly sortDir?: SortIncludeSortDir
  ) { }

  /** Computed property for normalized column sorting specifications list / Реактивное свойство для списка нормализованных спецификаций сортировки колонок */
  readonly columns = computed<SortColumnItem[]>(() => {
    const sort = this.getValue(this.sort) ?? this.props.sort

    if (!sort) {
      return []
    }

    if (isObjectNotArray(sort)) {
      const result: SortColumnItem[] = []

      for (const [column, dir] of Object.entries(sort)) {
        if (column.trim()) {
          result.push({
            column,
            dir: dir === 'desc' ? 'desc' : 'asc'
          })
        }
      }

      return result
    }

    const sortColumns = toArray(sort)

    if (sortColumns.length === 0) {
      return []
    }

    const defaultDir = this.getDefaultDir()
    const result: SortColumnItem[] = []

    for (const columnName of sortColumns) {
      const columnItem = this.getColumnItem(columnName, defaultDir)

      if (columnItem.column && columnItem.column.trim()) {
        result.push(columnItem)
      }
    }

    return result
  })

  /** Computed property for sorted list of items / Реактивное свойство для отсортированного списка элементов */
  readonly sortedList = computed<T[]>(() => {
    return sortList(
      this.getSourceList(),
      this.columns.value,
      this.props.sortFunction
    )
  })

  /**
   * Returns primary sort column key.
   *
   * Возвращает основной ключ колонки сортировки.
   * @returns primary sort column key / основной ключ колонки сортировки
   */
  get column(): string | undefined {
    return this.columns.value[0]?.column
  }

  /**
   * Returns primary sort direction ('asc' or 'desc').
   *
   * Возвращает основное направление сортировки ('asc' или 'desc').
   * @returns primary sort direction / основное направление сортировки
   */
  get dir(): SortDir {
    return this.columns.value[0]?.dir ?? 'asc'
  }

  /**
   * Returns whether sorting is currently active.
   *
   * Проверяет, активна ли сортировка в данный момент.
   * @returns sort active state / состояние активности сортировки
   */
  isSort(): boolean {
    return this.columns.value.length > 0
  }

  /**
   * Returns sorted or original list of items.
   *
   * Возвращает отсортированный или исходный список элементов.
   * @returns sorted or original list of items / отсортированный или исходный список элементов
   */
  getList(): T[] {
    return this.sortedList.value
  }

  /**
   * Returns a normalized sort column item for a given column key or prefix string.
   *
   * Возвращает нормализованный элемент колонки сортировки для заданного ключа или строки с префиксом.
   * @param columnName column name string or prefix / имя колонки или строка с префиксом
   * @param defaultDir pre-resolved default sorting direction / предварительно разрешённое направление сортировки по умолчанию
   * @returns normalized sort column item / нормализованный элемент колонки сортировки
   */
  protected getColumnItem(
    columnName: string,
    defaultDir?: SortDir
  ): SortColumnItem {
    if (!isString(columnName)) {
      return {
        column: '',
        dir: 'asc'
      }
    }

    if (columnName.startsWith('-')) {
      return {
        column: columnName.slice(1),
        dir: 'desc'
      }
    }

    if (columnName.startsWith('+')) {
      return {
        column: columnName.slice(1),
        dir: 'asc'
      }
    }

    return {
      column: columnName,
      dir: defaultDir ?? this.getDefaultDir()
    }
  }

  /**
   * Resolves the normalized default sort direction from priority sortDir or props.sortDir.
   *
   * Разрешает нормализованное направление сортировки по умолчанию из приоритетного sortDir или props.sortDir.
   * @returns normalized sort direction ('asc' or 'desc') / нормализованное направление сортировки ('asc' или 'desc')
   */
  protected getDefaultDir(): SortDir {
    const sortDir = this.getValue(this.sortDir) ?? this.props.sortDir

    return sortDir === 'desc' ? 'desc' : 'asc'
  }

  /**
   * Returns original source list from targetList or props.list.
   *
   * Возвращает исходный список элементов из targetList или props.list.
   * @returns array of source items / массив исходных элементов
   */
  protected getSourceList(): T[] {
    return (this.getValue(this.targetList) ?? this.props.list ?? []) as T[]
  }

  /**
   * Resolves a value, reactive ref, or getter function into its unwrapped value.
   *
   * Разрешает значение, реактивный реф или функцию-геттер в развернутое значение.
   * @param value raw value, reactive ref, or getter function / значение, реактивный реф или функция-геттер
   * @returns unwrapped value / развернутое значение
   */
  protected getValue<V>(
    value: V | Readonly<Ref<V>> | (() => V | Readonly<Ref<V>>)
  ): V {
    const resolved = executeFunction(value)

    return isRef(resolved) ? resolved.value : resolved
  }
}
