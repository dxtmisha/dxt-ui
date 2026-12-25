import type { ConstrStyles } from '@dxtmisha/functional'

import type { TableHeaderItemPropsBasic } from '../TableHeaderItem'
import type { TableItemPropsBasic } from '../TableItem'
import type { TableRecordValue } from '../TableRecord'

/**
 * Type describing col element attributes for colgroup.
 *
 * Тип, описывающий атрибуты элемента col для colgroup.
 */
export type TableColumnCol = {
  /** Column key identifier / Идентификатор ключа колонки */
  'key': string
  /** Column inline styles / Стили колонки */
  'style'?: ConstrStyles
  /** Column index data attribute / Атрибут данных индекса колонки */
  'data-col': string
}

/**
 * Type describing table header data.
 *
 * Тип, описывающий данные шапки таблицы.
 */
export type TableHeader<
  TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic
> = Record<string, TableRecordValue<TableHeaderItem>>

/**
 * Type describing multiple table header rows.
 *
 * Тип, описывающий несколько строк шапки таблицы.
 */
export type TableHeaders<
  TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic
> = TableHeader<TableHeaderItem>[]

/**
 * Type describing list of row records.
 *
 * Тип, описывающий список записей строк.
 */
export type TableList<
  TableItem extends TableItemPropsBasic = TableItemPropsBasic
> = (Partial<Record<string, TableRecordValue<TableItem>>> | Record<string, any> | any)[]

/**
 * How a sticky row of a table is held: by CSS sticky of the browser, by a scroll-driven CSS animation or by the script.
 *
 * Чем удерживается липкая строка таблицы: CSS sticky браузера, CSS-анимацией, привязанной к прокрутке, или скриптом.
 */
export type TableStickyRowsMode = 'native' | 'timeline' | 'script'

/**
 * Sticky row of a table held by TableStickyRows.
 *
 * Липкая строка таблицы, удерживаемая классом TableStickyRows.
 */
export type TableStickyRowItem = {
  /** Row element / Элемент строки */
  element: HTMLElement
  /** Scroll distance after which the row starts to stick / Прокрутка, после которой строка начинает прилипать */
  start: number
  /** How far the row can be moved down / Насколько далеко строку можно сдвинуть вниз */
  distance: number
}
