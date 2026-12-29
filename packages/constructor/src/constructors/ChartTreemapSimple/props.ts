import type { ClientOnlyPropsInclude } from '../../types/clientOnlyTypes'
import type { TextChartPropsInclude, TextNoDataPropsInclude } from '../../types/textTypes'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { ChartTreemapSimpleList } from './basicTypes'

/** ChartTreemapSimple design token properties / Свойства дизайн-токенов ChartTreemapSimple */
type ChartTreemapSimplePropsToken = {
  // :type [!] System label / Системная метка
  adaptive?: 'full' | 'compactAlways'
  container?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartTreemapSimple component / Базовые свойства компонента ChartTreemapSimple */
export type ChartTreemapSimplePropsBasic = ClientOnlyPropsInclude
  & SkeletonPropsInclude
  & TextChartPropsInclude
  & TextNoDataPropsInclude
  & {
    /** Treemap items whose positive values determine tile areas / Элементы treemap с положительными значениями площади */
    data?: ChartTreemapSimpleList
    /** Optional palette sequence cycled for tiles omitting `palette` / Последовательность палитр для плиток без `palette` */
    palettes?: readonly string[]
    /** Optional default unit suffix appended to tile values / Суффикс единицы измерения по умолчанию */
    unit?: string
    /** Show formatted numeric value inside tiles / Показывать форматированное значение внутри плиток */
    showValue?: boolean
    /** Show percentage share alongside values inside tiles / Показывать долю в процентах внутри плиток */
    showPercent?: boolean
    /** Controlled active tile index / Управляемый индекс активной плитки */
    activeIndex?: number
    /** Enable pointer and keyboard tile highlighting and selection / Включить интерактивное выделение и выбор плиток */
    interactive?: boolean
    /** Accessible figure label / Доступная подпись графика */
    ariaLabel?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartTreemapSimpleProps = ChartTreemapSimplePropsBasic & ChartTreemapSimplePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartTreemapSimple = {
  showValue: true,
  showPercent: true,
  interactive: true,
  ...{
    // :default [!] System label / Системная метка
    adaptive: 'full'
    // :default [!] System label / Системная метка
  }
}
