// ai-none

import {
  type ConstrStyles,
  getLast,
  isArray,
  isFilled,
  isObjectNotArray
} from '@dxtmisha/functional'

import type { TableColumnCol, TableHeader, TableHeaders } from './basicTypes'
import type { TableProps } from './props'

/** Matches bare CSS Grid `fr` tracks such as `1fr`, `2.5fr`, `.5fr` / Совпадает с одиночными дорожками CSS Grid `fr`, например `1fr`, `2.5fr`, `.5fr` */
const REGEXP_FR_UNIT = /^(?:\d+(?:\.\d+)?|\.\d+)fr$/i

/** Matches characters that could break out of a CSS declaration value / Совпадает с символами, способными нарушить значение CSS-объявления */
const REGEXP_UNSAFE_CSS = /[;{}]/

/**
 * Class representing table columns logic.
 * Determines and manages available table column keys from props or header structure.
 *
 * Класс, представляющий логику колонок таблицы.
 * Определяет и управляет ключами доступных колонок таблицы из props или структуры заголовка (header).
 */
export class TableColumns {
  /**
   * Checks whether table columns are explicitly configured or inferable from header rows.
   *
   * Проверяет, заданы ли колонки таблицы явно или могут быть выведены из строк заголовка.
   * @param props input table properties / входные свойства таблицы
   * @returns true if columns can be resolved / true, если колонки могут быть определены
   */
  static is(props?: Readonly<TableProps>): boolean {
    return Boolean(
      (props?.columns && props.columns.length > 0)
      || (!props?.columns && isFilled(props?.header))
    )
  }

  /**
   * Checks whether any header or footer row contains a cell spanning at least two rows (`rowspan >= 2`).
   *
   * Проверяет, содержит ли хотя бы одна строка шапки или подвала ячейку, объединяющую от двух строк (`rowspan >= 2`).
   * @param section header or footer rows configuration / конфигурация строк шапки или подвала
   * @returns true if multi-row cell merging is present / true, если присутствует объединение строк
   */
  static hasRowspan(section?: TableHeader | TableHeaders): boolean {
    if (!isFilled(section)) {
      return false
    }

    const rows = isArray(section) ? section : [section]

    return rows.some((row) => {
      if (!isObjectNotArray(row)) {
        return false
      }

      return Object.values(row).some((cell) => {
        if (!isObjectNotArray(cell) || !Object.hasOwn(cell, 'rowspan')) {
          return false
        }

        const rowspan = Number(cell.rowspan)

        return Number.isFinite(rowspan) && rowspan >= 2
      })
    })
  }

  /**
   * Constructor for TableColumns.
   *
   * Конструктор для TableColumns.
   * @param props input table properties / входные свойства таблицы
   * @param minimumWidthProperty CSS custom property holding the least width of a flexible grid track / CSS-переменная с наименьшей шириной гибкой дорожки сетки
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly minimumWidthProperty?: string
  ) {}

  /**
   * Returns column attributes for col elements in colgroup.
   *
   * Возвращает атрибуты для элементов col в colgroup.
   * @returns list of col element attributes / список атрибутов элементов col
   */
  get cols(): TableColumnCol[] {
    return this.list.map(column => this.getCol(column))
  }

  /**
   * Returns a CSS Grid `grid-template-columns` track list derived from `columnsWidth`.
   * Normalizes bare `fr` values to `minmax(<minimum>, <value>)` so independent rows do not shift tracks on min-content.
   * Returns `undefined` when `columnsWidth` is unset, no columns exist, or no valid column width matches.
   *
   * Возвращает список дорожек CSS Grid `grid-template-columns` на основе `columnsWidth`.
   * Нормализует одиночные значения `fr` в `minmax(<minimum>, <value>)`, чтобы независимые строки не сдвигали границы колонок по min-content.
   * Возвращает `undefined`, если `columnsWidth` не задано, колонок нет или ни одна валидная ширина не совпала.
   * @returns CSS Grid template columns value or undefined / значение CSS Grid template columns или undefined
   */
  get gridTemplateColumns(): string | undefined {
    if (!this.props.columnsWidth) {
      return undefined
    }

    const columns = this.list

    if (columns.length === 0) {
      return undefined
    }

    let hasExplicitWidth = false
    const tracks = columns.map((column) => {
      const width = this.getColWidth(column)

      if (width !== undefined) {
        hasExplicitWidth = true
        return this.getGridTrack(width)
      }

      return this.getGridTrack('1fr')
    })

    return hasExplicitWidth ? tracks.join(' ') : undefined
  }

  /**
   * Returns a list of available column names.
   *
   * Возвращает список доступных имен колонок.
   * @returns list of column keys / список ключей колонок
   */
  get list(): string[] {
    if (this.props.columns) {
      return this.props.columns
    }

    if (isFilled(this.props.header)) {
      if (isArray(this.props.header)) {
        const last = getLast(this.props.header)

        if (isObjectNotArray(last)) {
          return Object.keys(last)
        }
      } else if (isObjectNotArray(this.props.header)) {
        return Object.keys(this.props.header)
      }
    }

    return []
  }

  /**
   * Returns column attributes for a single col element.
   *
   * Возвращает атрибуты для одного элемента col.
   * @param column column name / имя колонки
   * @returns col element attributes object / объект атрибутов элемента col
   */
  getCol(column: string): TableColumnCol {
    return {
      'key': `col-${column}`,
      'data-col': column,
      'style': this.getColStyle(column)
    }
  }

  /**
   * Returns style object for a col element based on column width property.
   *
   * Возвращает объект стилей для элемента col на основе свойства ширины колонки.
   * @param column column name / имя колонки
   * @returns inline style object or undefined / объект встроенных стилей или undefined
   */
  getColStyle(column: string): ConstrStyles | undefined {
    const width = this.getColWidth(column)

    if (width !== undefined) {
      return { width }
    }

    return undefined
  }

  /**
   * Returns a validated CSS width string for a column, or `undefined` when missing or invalid.
   * Accepts finite non-negative numbers (converted to `px`) and safe non-negative CSS length/track strings.
   *
   * Возвращает проверенную CSS-строку ширины колонки или `undefined`, если значение отсутствует или некорректно.
   * Принимает конечные неотрицательные числа (преобразуются в `px`) и безопасные неотрицательные CSS-строки.
   * @param column column name / имя колонки
   * @returns normalized CSS width string or undefined / нормализованная CSS-строка ширины или undefined
   */
  getColWidth(column: string): string | undefined {
    const columnsWidth = this.props.columnsWidth

    if (columnsWidth && Object.hasOwn(columnsWidth, column)) {
      const width = columnsWidth[column]

      if (typeof width === 'number') {
        return Number.isFinite(width) && width >= 0
          ? `${width}px`
          : undefined
      }

      if (typeof width === 'string') {
        const trimmedWidth = width.trim()

        if (
          trimmedWidth !== ''
          && !trimmedWidth.startsWith('-')
          && !REGEXP_UNSAFE_CSS.test(trimmedWidth)
        ) {
          return trimmedWidth
        }
      }
    }

    return undefined
  }

  /**
   * Converts a validated column width into a CSS Grid track size.
   * Wraps bare `fr` units in `minmax(...)` with a minimum common to all rows, so independent grid rows stay aligned.
   *
   * Преобразует проверенную ширину колонки в размер дорожки CSS Grid.
   * Оборачивает одиночные значения `fr` в `minmax(...)` с общим для всех строк минимумом, чтобы независимые строки сетки оставались выровненными.
   * @param width normalized CSS width string / нормализованная CSS-строка ширины
   * @returns CSS Grid track expression / выражение дорожки CSS Grid
   */
  protected getGridTrack(width: string): string {
    if (REGEXP_FR_UNIT.test(width)) {
      const minimum = this.minimumWidthProperty
        ? `var(${this.minimumWidthProperty}, 0px)`
        : '0'

      return `minmax(${minimum}, ${width})`
    }

    return width
  }
}
