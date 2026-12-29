import type {
  ChartDataList,
  ChartScalePropsInclude,
  ChartVisibilityMode
} from '../../types/chartTypes'

/** ChartSeriesLollipop design token properties / Свойства дизайн-токенов ChartSeriesLollipop */
type ChartSeriesLollipopPropsToken = {
  // :type [!] System label / Системная метка
  pointStyle?: 'filled' | 'tinted' | 'outlined'
  coloredLabel?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartSeriesLollipop component / Базовые свойства компонента ChartSeriesLollipop */
export type ChartSeriesLollipopPropsBasic = ChartScalePropsInclude & {
  /** Unique series identifier / Уникальный идентификатор серии */
  name?: string
  /** Series display label for legend and tooltip / Отображаемая подпись серии для легенды и подсказки */
  label?: string
  /** Series data points (scalar for lollipop, `[min, max]` tuple for dumbbell) / Точки данных серии (число для lollipop, `[min, max]` для dumbbell) */
  data?: ChartDataList
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Value label visibility mode / Режим отображения подписей значений */
  labelVisibility?: ChartVisibilityMode
  /** Explicit focused item index / Явный индекс сфокусированного элемента */
  focusIndex?: number
  /** Endpoint circle marker diameter in pixels / Диаметр круглого маркера на конце ножки в пикселях */
  pointSize?: number
  /** Stem stroke thickness in CSS pixels / Толщина линии ножки в пикселях CSS */
  stemWidth?: number
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartSeriesLollipopProps = ChartSeriesLollipopPropsBasic & ChartSeriesLollipopPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartSeriesLollipop = {
  pointSize: 10,
  stemWidth: 2,
  ...{
    // :default [!] System label / Системная метка
    pointStyle: 'filled'
    // :default [!] System label / Системная метка
  }
}
