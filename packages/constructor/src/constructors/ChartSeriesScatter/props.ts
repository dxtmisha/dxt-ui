import type {
  ChartDataList,
  ChartScalePropsInclude,
  ChartVisibilityMode
} from '../../types/chartTypes'

/** ChartSeriesScatter design token properties / Свойства дизайн-токенов ChartSeriesScatter */
type ChartSeriesScatterPropsToken = {
  // :type [!] System label / Системная метка
  pointStyle?: 'filled' | 'tinted' | 'outlined'
  shape?: 'circle' | 'square' | 'diamond' | 'triangle'
  coloredLabel?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the ChartSeriesScatter component / Базовые свойства компонента ChartSeriesScatter */
export type ChartSeriesScatterPropsBasic = ChartScalePropsInclude & {
  /** Unique series identifier / Уникальный идентификатор серии */
  name?: string
  /** Series display label for legend and tooltip / Отображаемая подпись серии для легенды и подсказки */
  label?: string
  /** Series data points (standalone or slot-registered) / Точки данных серии (автономно или через слот) */
  data?: ChartDataList
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Value label visibility mode / Режим отображения подписей значений */
  labelVisibility?: ChartVisibilityMode
  /** Explicit focused point index / Явный индекс сфокусированной точки */
  focusIndex?: number
  /** Default marker diameter in pixels when data points omit `size` / Диаметр маркера по умолчанию в пикселях, если точки не задают `size` */
  pointSize?: number
  /** Minimum bubble diameter in pixels when scaling point `size` / Минимальный диаметр пузырька в пикселях при масштабировании `size` */
  minPointSize?: number
  /** Maximum bubble diameter in pixels when scaling point `size` / Максимальный диаметр пузырька в пикселях при масштабировании `size` */
  maxPointSize?: number
  /** Display an ordinary-least-squares linear regression trend line across valid points / Отображать линию линейного тренда (МНК) по валидным точкам */
  showTrendLine?: boolean
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type ChartSeriesScatterProps = ChartSeriesScatterPropsBasic & ChartSeriesScatterPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsChartSeriesScatter = {
  pointSize: 10,
  minPointSize: 10,
  maxPointSize: 32,
  ...{
    // :default [!] System label / Системная метка
    pointStyle: 'filled',
    shape: 'circle'
    // :default [!] System label / Системная метка
  }
}
