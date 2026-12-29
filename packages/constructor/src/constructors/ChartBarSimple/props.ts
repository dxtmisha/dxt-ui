import type { ClientOnlyPropsInclude } from '../../types/clientOnlyTypes'
import type { TextChartPropsInclude, TextNoDataPropsInclude } from '../../types/textTypes'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { ChartBarSimpleList } from './basicTypes'

/** ChartBarSimple design token properties / Свойства дизайн-токенов ChartBarSimple */
type ChartBarSimplePropsToken = {
  // :type [!] System label / Системная метка
  orientation?: 'vertical' | 'horizontal'
  adaptive?: 'full' | 'compactAlways'
  container?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartBarSimple component / Базовые свойства компонента ChartBarSimple */
export type ChartBarSimplePropsBasic = ClientOnlyPropsInclude
  & SkeletonPropsInclude
  & TextChartPropsInclude
  & TextNoDataPropsInclude
  & {
    /** Bar items to display / Элементы столбцов для отображения */
    data: ChartBarSimpleList
    /** Display value labels as percentages of the total sum / Отображать значения как проценты от общей суммы */
    showPercent?: boolean
    /** Minimum pixel width per bar before collapsing overflow / Минимальная ширина столбца в пикселях до сворачивания */
    minBarWidth?: number
    /** Maximum number of visible bars before collapsing overflow / Максимальное количество видимых столбцов */
    maxItems?: number
    /** Horizontal gap in pixels between bars used in width calculation / Горизонтальный отступ между столбцами в пикселях */
    barGap?: number
    /** Explicit container width override for SSR or tests / Явное переопределение ширины контейнера */
    width?: number
    /** Accessible label describing the bar chart / Доступная подпись диаграммы */
    ariaLabel?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartBarSimpleProps = ChartBarSimplePropsBasic & ChartBarSimplePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartBarSimple = {
  minBarWidth: 34,
  maxItems: 999,
  barGap: 8,
  ...{
    // :default [!] System label / Системная метка
    orientation: 'vertical'
    // :default [!] System label / Системная метка
  }
}
