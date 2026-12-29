import type { ClientOnlyPropsInclude } from '../../types/clientOnlyTypes'
import type { TextChartPropsInclude, TextNoDataPropsInclude } from '../../types/textTypes'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { ChartStackedSimpleList } from './basicTypes'

/** ChartStackedSimple design token properties / Свойства дизайн-токенов ChartStackedSimple */
type ChartStackedSimplePropsToken = {
  // :type [!] System label / Системная метка
  size?: 'sm' | 'md' | 'lg'
  adaptive?: 'full' | 'compactAlways'
  container?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartStackedSimple component / Базовые свойства компонента ChartStackedSimple */
export type ChartStackedSimplePropsBasic = ClientOnlyPropsInclude
  & SkeletonPropsInclude
  & TextChartPropsInclude
  & TextNoDataPropsInclude
  & {
    /** Segment items to display across a 100% stacked bar / Сегменты для отображения на 100% составной полосе */
    data?: ChartStackedSimpleList
    /** Optional palette sequence cycled for segments omitting `palette` / Последовательность палитр для сегментов без `palette` */
    palettes?: readonly string[]
    /** Display synchronized legend below the bar / Отображать синхронизированную легенду под полосой */
    showLegend?: boolean
    /** Show share percentage in legend / Показывать долю в процентах в легенде */
    showPercent?: boolean
    /** Show formatted value alongside percentage in legend / Показывать отформатированное значение рядом с процентом */
    showValues?: boolean
    /** Enable hover, keyboard focus, and click selection / Включить интерактивное выделение и выбор сегментов */
    interactive?: boolean
    /** Controlled active segment index / Управляемый индекс активного сегмента */
    activeIndex?: number
    /** Accessible figure label / Доступная подпись графика */
    ariaLabel?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartStackedSimpleProps = ChartStackedSimplePropsBasic & ChartStackedSimplePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartStackedSimple = {
  showLegend: true,
  showPercent: true,
  showValues: true,
  interactive: true,
  ...{
    // :default [!] System label / Системная метка
    size: 'md',
    adaptive: 'full'
    // :default [!] System label / Системная метка
  }
}
