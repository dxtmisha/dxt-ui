import type { ConstrStyles, SearchItem } from '@dxtmisha/functional'

import type { TableHeaderItemPropsBasic } from '../TableHeaderItem'
import type { TableItemPropsBasic } from '../TableItem'
import type { TableRecordValue } from '../TableRecord'

/**
 * Type describing a table row item: cell props combined with arbitrary column keys.
 *
 * Тип, описывающий элемент строки таблицы: свойства ячейки и произвольные ключи колонок.
 */
export type TableRowItem = TableItemPropsBasic & SearchItem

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

/**
 * Position role of a virtual scroll spacer element inside the table items container.
 *
 * Позиционная роль элемента-распорки виртуальной прокрутки внутри контейнера строк таблицы.
 */
export type TableVirtualSpacerPosition = 'top' | 'middle' | 'bottom'

/**
 * Virtual spacer block representing collapsed offscreen rows with an exact pixel height.
 *
 * Блок виртуальной распорки, представляющий свёрнутые строки вне экрана с точной высотой в пикселях.
 */
export type TableVirtualSpacerBlock = {
  /** Discriminator type / Тип-дискриминатор */
  type: 'spacer'
  /** Stable VNode key / Стабильный ключ VNode */
  key: string
  /** Spacer position segment / Сегмент позиции распорки */
  position: TableVirtualSpacerPosition
  /** Calculated spacer height in pixels / Вычисленная высота распорки в пикселях */
  height: number
}

/**
 * Virtual row block representing an active or sticky row rendered in the DOM.
 *
 * Блок виртуальной строки, представляющий активную или закреплённую строку в DOM.
 */
export type TableVirtualRowBlock = {
  /** Discriminator type / Тип-дискриминатор */
  type: 'row'
  /** Source index inside the paginated list / Исходный индекс внутри пагинированного списка */
  index: number
  /** Row data record / Объект данных строки */
  item: unknown
}

/**
 * Row range joined by `rowspan` cells that virtualization mounts as a whole.
 *
 * Диапазон строк, связанных ячейками `rowspan`, который виртуализация монтирует целиком.
 */
export type TableVirtualGroup = {
  /** Index of the first row of the group / Индекс первой строки группы */
  start: number
  /** Index of the last row of the group / Индекс последней строки группы */
  end: number
}

/**
 * Render block produced by TableVirtual for windowed row rendering.
 *
 * Блок рендеринга, формируемый TableVirtual для оконной виртуализации строк.
 */
export type TableVirtualBlock = TableVirtualSpacerBlock | TableVirtualRowBlock

/**
 * Snapshot of a visible row's viewport position used for scroll anchoring across variable-height updates.
 *
 * Снимок позиции видимой строки во вьюпорте для удержания якоря прокрутки при обновлении строк разной высоты.
 */
export type TableVirtualAnchor = {
  /** Top viewport boundary below sticky header and sticky rows when captured / Верхняя граница видимой области под липким заголовком и строками в момент снимка */
  occludedTop?: number
  /** Zero-based row index / Индекс строки с нуля */
  rowIndex: number
  /** Client viewport top coordinate in pixels before DOM update / Координата top во вьюпорте до обновления DOM */
  top: number
}

/**
 * Row totals for assistive technologies while the table renders only a window of its rows.
 *
 * Количества строк для вспомогательных технологий, пока таблица рендерит только окно своих строк.
 */
export type TableAriaRows = {
  /** Total number of rows of all sections / Общее число строк всех секций */
  count: number
  /** Number of header rows / Число строк шапки */
  header: number
  /** Number of data rows / Число строк данных */
  items: number
}
