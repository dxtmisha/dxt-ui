import type {
  ChartDataList,
  ChartScalePropsInclude,
  ChartShowMode
} from '../../types/chartTypes'

/** ChartSeriesBar design token properties / Свойства дизайн-токенов ChartSeriesBar */
type ChartSeriesBarPropsToken = {
  // :type [!] System label / Системная метка
  variant?: 'solid' | 'onsubtle'
  isStacked?: boolean
  groupBar?: boolean
  parry?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartSeriesBar component / Базовые свойства компонента ChartSeriesBar */
export type ChartSeriesBarPropsBasic = ChartScalePropsInclude & {
  /** Unique series identifier / Уникальный идентификатор серии */
  name?: string
  /** Human-readable series label for legend and tooltip / Отображаемая подпись серии для легенды и подсказки */
  label?: string
  /** Series data points (falls back to injected Chart series when omitted) / Точки данных серии (при отсутствии берутся из контекста Chart) */
  data?: ChartDataList
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Maximum bar thickness (CSS length or number in pixels) / Максимальная толщина столбца */
  maxSize?: string | number
  /** Value label visibility mode / Режим отображения подписей значений */
  showLabel?: ChartShowMode
  /** Whether bar labels inherit series color / Окрашивать ли подписи в цвет серии */
  colorLabel?: boolean
  /** Focused point index override / Переопределение индекса сфокусированной точки */
  focusIndex?: number
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartSeriesBarProps = ChartSeriesBarPropsBasic & ChartSeriesBarPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartSeriesBar = {
  isSumX: undefined,
  isSumY: undefined,
  colorLabel: true,
  maxSize: '32px',
  ...{
    // :default [!] System label / Системная метка
    variant: 'solid'
    // :default [!] System label / Системная метка
  }
}
