import type { ClientOnlyPropsInclude } from '../../types/clientOnlyTypes'
import type { TextChartPropsInclude, TextNoDataPropsInclude } from '../../types/textTypes'
import type { SkeletonPropsInclude } from '../Skeleton'
import type { ChartBulletSimpleList } from './basicTypes'

/** ChartBulletSimple design token properties / Свойства дизайн-токенов ChartBulletSimple */
type ChartBulletSimplePropsToken = {
  // :type [!] System label / Системная метка
  size?: 'sm' | 'md' | 'lg'
  adaptive?: 'full' | 'compactAlways'
  container?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartBulletSimple component / Базовые свойства компонента ChartBulletSimple */
export type ChartBulletSimplePropsBasic = ClientOnlyPropsInclude
  & SkeletonPropsInclude
  & TextChartPropsInclude
  & TextNoDataPropsInclude
  & {
    /** KPI bullet rows comparing actual values against targets / Строки KPI для сравнения факта и плана */
    data?: ChartBulletSimpleList
    /** Display vertical target marker and target value text / Отображать вертикальный маркер и подпись цели */
    showTarget?: boolean
    /** Display percentage of target (or scale max) / Отображать процент выполнения */
    showPercent?: boolean
    /** Accessible figure label / Доступная подпись графика */
    ariaLabel?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartBulletSimpleProps = ChartBulletSimplePropsBasic & ChartBulletSimplePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartBulletSimple = {
  showTarget: true,
  showPercent: true,
  ...{
    // :default [!] System label / Системная метка
    size: 'md',
    adaptive: 'full'
    // :default [!] System label / Системная метка
  }
}
