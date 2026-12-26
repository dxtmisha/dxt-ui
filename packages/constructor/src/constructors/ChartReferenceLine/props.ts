import type { ChartDataList, ChartScalePropsInclude } from '../../types/chartTypes'

/** ChartReferenceLine design token properties / Свойства дизайн-токенов ChartReferenceLine */
type ChartReferenceLinePropsToken = {
  // :type [!] System label / Системная метка
  lineStyle?: 'solid' | 'dashed' | 'dotted'
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartReferenceLine component / Базовые свойства компонента ChartReferenceLine */
export type ChartReferenceLinePropsBasic = ChartScalePropsInclude & {
  /** Unique series identifier / Уникальный идентификатор серии */
  name?: string
  /** Human-readable series label / Отображаемая подпись серии */
  label?: string
  /** Guideline data points / Точки данных направляющих линий */
  data?: ChartDataList
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Whether to show angled badge labels / Показывать ли метки-бейджи на линиях */
  showLabel?: boolean
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartReferenceLineProps = ChartReferenceLinePropsBasic & ChartReferenceLinePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartReferenceLine = {
  stackedX: undefined,
  stackedY: undefined,
  showLabel: true,
  ...{
    // :default [!] System label / Системная метка
    lineStyle: 'dashed'
    // :default [!] System label / Системная метка
  }
}
