import type { CaptionProps } from '../../types/captionTypes'
import type { PaginationPropsInclude } from '../../types/paginationTypes'
import type { SearchPropsInclude } from '../../types/searchTypes'
import type { SortPropsInclude } from '../../types/sortTypes'
import type { StickyScrollBottomPropsInclude } from '../../types/stickyTypes'

import type { TableItemPropsBasic } from '../TableItem'
import type { TableRecordPropsBasic, TableRecordPropsInclude } from '../TableRecord'
import type { TableHeaderItemPropsBasic } from '../TableHeaderItem'

import type { TableHeader, TableHeaders, TableList } from './basicTypes'

/**
 * Type describing token properties.
 *
 * Тип, описывающий токен-свойства.
 */
type TablePropsToken = {
  // :type [!] System label / Системная метка
  headerTop?: boolean
  captionBottom?: boolean
  bleed?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic type describing table properties.
 *
 * Базовый тип, описывающий свойства таблицы.
 */
export type TablePropsBasic<
  TableItem extends TableItemPropsBasic = TableItemPropsBasic,
  TableHeaderItem extends TableHeaderItemPropsBasic = TableHeaderItemPropsBasic,
  TableRecord extends TableRecordPropsBasic<TableItem, TableHeaderItem> = TableRecordPropsBasic<TableItem, TableHeaderItem>
> = CaptionProps
  & SearchPropsInclude<TableItem>
  & SortPropsInclude<TableItem>
  & PaginationPropsInclude<TableItem>
  & StickyScrollBottomPropsInclude
  & TableRecordPropsInclude<TableItem, TableRecord>
  & {
    /** Column index names / Имена индексов колонок */
    columns?: string[]

    /** Widths of columns via colgroup (Table) or CSS Grid template tracks (TableFlex) / Ширина колонок через colgroup (Table) или дорожки CSS Grid (TableFlex) */
    columnsWidth?: Record<string, string | number>

    /** Table header data / Данные шапки таблицы */
    header?: TableHeader<TableHeaderItem> | TableHeaders<TableHeaderItem>

    /** Table footer data / Данные подвала таблицы */
    foot?: TableHeader<TableHeaderItem> | TableHeaders<TableHeaderItem>

    /** List of row records / Список записей строк */
    list?: TableList<TableItem>

    /** Row step quantization for virtual scroll window updates (default 6) / Шаг квантования строк при обновлении окна виртуализации (по умолчанию 6) */
    virtualChunkSize?: number

    /** Number of rows rendered initially during SSR and before first DOM measurement (default 40) / Количество строк, рендерящихся изначально в SSR и до первого замера DOM (по умолчанию 40) */
    virtualInitialCount?: number

    /** Minimum mounted rows after real heights are measured in the browser (default 12) / Минимальное число смонтированных строк после измерения реальных высот в браузере (по умолчанию 12) */
    virtualMinCount?: number

    /** Vertical overscan buffer in pixels above and below the viewport (default 640) / Вертикальный буфер предзагрузки в пикселях сверху и снизу вьюпорта (по умолчанию 640) */
    virtualOverscan?: number

    /** Row count above which viewport virtualization activates (default 64) / Порог количества строк, выше которого включается оконная виртуализация (по умолчанию 64) */
    virtualThreshold?: number
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type TableProps = TablePropsBasic & TablePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsTable = {
  page: 1,
  stickyScrollBottom: true,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
