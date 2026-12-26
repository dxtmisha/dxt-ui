import type { TableItemPropsBasic, TableItemPropsInclude } from '../TableItem'
import type { TableHeaderItemPropsBasic } from '../TableHeaderItem'

import type { TableRecordValue } from './basicTypes'

/**
 * Type describing token properties for TableRecord component.
 *
 * Тип, описывающий токен-свойства для компонента TableRecord.
 */
type TableRecordPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  selected?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic type describing table record properties.
 *
 * Базовый тип, описывающий свойства записи таблицы.
 */
export type TableRecordPropsBasic<
  TableItem extends TableItemPropsBasic = TableItemPropsBasic,
  TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic
> = TableItemPropsInclude<TableItem>
  & {
    /** Row data / Данные строки */
    item?: Record<string, TableRecordValue<TableItem | TableHeaderItem> | any>
    /** Column indexes / Индексы колонок */
    columns?: readonly string[]

    /** Whether the row represents a table header / Является ли строка заголовком таблицы */
    isHeader?: boolean

    /** Whether the row represents a table footer / Является ли строка подвалом таблицы */
    isFoot?: boolean

    /** Unique rendering key / Уникальный ключ рендеринга */
    index?: string

    /** Lazy loading of row elements / Ленивая загрузка элементов строки */
    lazy?: boolean

    /** Default height of the row element / Высота элемента строки по умолчанию */
    defaultHeight?: string | number
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type TableRecordProps = TableRecordPropsBasic & TableRecordPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsTableRecord = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
