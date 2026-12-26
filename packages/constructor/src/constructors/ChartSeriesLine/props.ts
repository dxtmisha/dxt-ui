import type {
  ChartDataList,
  ChartScalePropsInclude,
  ChartShowMode
} from '../../types/chartTypes'

/** ChartSeriesLine design token properties / Свойства дизайн-токенов ChartSeriesLine */
type ChartSeriesLinePropsToken = {
  // :type [!] System label / Системная метка
  variant?: 'explicit' | 'mute' | 'ghost' | 'onsubtle' | 'solid'
  lineSize?: 'sm' | 'md' | 'lg' | 'xl'
  dasharray?: boolean
  lineGhost?: boolean
  direct?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartSeriesLine component / Базовые свойства компонента ChartSeriesLine */
export type ChartSeriesLinePropsBasic = ChartScalePropsInclude & {
  /** Unique series identifier / Уникальный идентификатор серии */
  name?: string
  /** Human-readable series label for legend and tooltip / Отображаемая подпись серии для легенды и подсказки */
  label?: string
  /** Series data points (falls back to injected Chart series when omitted) / Точки данных серии (при отсутствии берутся из контекста Chart) */
  data?: ChartDataList
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Start and end palette names for gradient stroke / Названия начальной и конечной палитр градиента линии */
  paletteGradient?: readonly [string, string]
  /** Render gradient area fill under the line / Отображать ли градиентную заливку под линией */
  showBackground?: boolean
  /** Point visibility mode / Режим отображения точек */
  showPoint?: ChartShowMode
  /** Value label visibility mode / Режим отображения подписей значений */
  showLabel?: ChartShowMode
  /** Focused point index override / Переопределение индекса сфокусированной точки */
  focusIndex?: number
  /** Baseline vertical/horizontal offset for empty line state / Смещение базовой линии для пустого состояния */
  noneHeight?: number
  /** Side inset for empty line state / Боковой отступ для пустого состояния */
  noneShift?: number
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartSeriesLineProps = ChartSeriesLinePropsBasic & ChartSeriesLinePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartSeriesLine = {
  isSumX: undefined,
  isSumY: undefined,
  showBackground: true,
  noneHeight: 28,
  noneShift: 12,
  ...{
    // :default [!] System label / Системная метка
    variant: 'explicit',
    lineSize: 'md'
    // :default [!] System label / Системная метка
  }
}
