import type { ClientOnlyPropsInclude } from '../../types/clientOnlyTypes'
import type { TextChartPropsInclude, TextNoDataPropsInclude } from '../../types/textTypes'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { ChartFunnelSimpleList } from './basicTypes'

/** ChartFunnelSimple design token properties / Свойства дизайн-токенов ChartFunnelSimple */
type ChartFunnelSimplePropsToken = {
  // :type [!] System label / Системная метка
  align?: 'start' | 'center'
  adaptive?: 'full' | 'compactAlways'
  container?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartFunnelSimple component / Базовые свойства компонента ChartFunnelSimple */
export type ChartFunnelSimplePropsBasic = ClientOnlyPropsInclude
  & SkeletonPropsInclude
  & TextChartPropsInclude
  & TextNoDataPropsInclude
  & {
    /** Ordered funnel stages from entry to completion / Упорядоченные этапы воронки от входа к завершению */
    data?: ChartFunnelSimpleList
    /** Optional palette sequence cycled for stages omitting `palette` / Последовательность палитр для этапов без `palette` */
    palettes?: readonly string[]
    /** Show step-to-step conversion rate relative to the previous stage / Показывать конверсию перехода относительно предыдущего этапа */
    showConversion?: boolean
    /** Show cumulative share percentage relative to the first stage / Показывать итоговую долю относительно первого этапа */
    showPercent?: boolean
    /** Accessible figure label / Доступная подпись графика */
    ariaLabel?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartFunnelSimpleProps = ChartFunnelSimplePropsBasic & ChartFunnelSimplePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartFunnelSimple = {
  showConversion: true,
  showPercent: true,
  ...{
    // :default [!] System label / Системная метка
    align: 'center',
    adaptive: 'full'
    // :default [!] System label / Системная метка
  }
}
