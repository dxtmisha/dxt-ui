import type {
  ChartDataList,
  ChartScalePropsInclude,
  ChartVisibilityMode
} from '../../types/chartTypes'

/** ChartSeriesLine design token properties / Свойства дизайн-токенов ChartSeriesLine */
type ChartSeriesLinePropsToken = {
  // :type [!] System label / Системная метка
  areaStyle?: 'none' | 'gradient' | 'soft' | 'tinted' | 'filled'
  lineSize?: 'sm' | 'md' | 'lg' | 'xl'
  lineStyle?: 'solid' | 'dashed' | 'dotted'
  mutedStroke?: boolean
  curve?: 'smooth' | 'linear' | 'step' | 'stepBefore' | 'stepAfter'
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
  /** Render the line stroke path / Отображать ли линию графика */
  showLine?: boolean
  /** Connect adjacent valid points across null gaps instead of breaking the line / Соединять линию через пропуски null вместо разрыва */
  connectNulls?: boolean
  /** Point visibility mode / Режим отображения точек */
  pointVisibility?: ChartVisibilityMode
  /** Value label visibility mode / Режим отображения подписей значений */
  labelVisibility?: ChartVisibilityMode
  /** Focused point index override / Переопределение индекса сфокусированной точки */
  focusIndex?: number
  /** Baseline vertical/horizontal offset for empty line state / Смещение базовой линии для пустого состояния */
  emptyHeight?: number
  /** Side inset for empty line state / Боковой отступ для пустого состояния */
  emptyInset?: number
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
  stackedX: undefined,
  stackedY: undefined,
  showLine: true,
  emptyHeight: 28,
  emptyInset: 12,
  ...{
    // :default [!] System label / Системная метка
    areaStyle: 'gradient',
    lineSize: 'md',
    lineStyle: 'solid',
    curve: 'smooth'
    // :default [!] System label / Системная метка
  }
}
