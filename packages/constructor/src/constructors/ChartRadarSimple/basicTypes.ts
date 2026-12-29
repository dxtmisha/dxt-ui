/** Single polar axis definition for ChartRadarSimple / Определение одной полярной оси для ChartRadarSimple */
export type ChartRadarSimpleAxis = {
  /** Optional stable axis identifier / Необязательный стабильный идентификатор оси */
  key?: string
  /** Display label rendered outside the axis vertex / Подпись оси за пределами вершины */
  label: string
  /** Optional per-axis maximum scale value / Необязательный максимум шкалы для данной оси */
  max?: number
}

/** Single data series rendered as a polygon on ChartRadarSimple / Одна серия данных в виде многоугольника на ChartRadarSimple */
export type ChartRadarSimpleSeries = {
  /** Unique series identifier / Уникальный идентификатор серии */
  name: string
  /** Display label shown in legend / Отображаемая подпись в легенде */
  label?: string
  /** Numeric values aligned by index with `axes` / Числовые значения, сопоставленные по индексу с `axes` */
  values: readonly number[]
  /** Optional design-system palette name / Необязательное название палитры дизайн-системы */
  palette?: string
}

/** Computed geometry for an axis spoke and its outer label / Вычисленная геометрия луча оси и внешней подписи */
export type ChartRadarSimpleAxisGeometry = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Display axis label / Подпись оси */
  label: string
  /** Outer spoke X coordinate / Координата X конца луча */
  spokeX: number
  /** Outer spoke Y coordinate / Координата Y конца луча */
  spokeY: number
  /** Outer label X coordinate / Координата X подписи */
  labelX: number
  /** Outer label Y coordinate / Координата Y подписи */
  labelY: number
  /** SVG text-anchor alignment / Выравнивание SVG text-anchor */
  textAnchor: 'start' | 'middle' | 'end'
  /** SVG dominant-baseline alignment / Выравнивание SVG dominant-baseline */
  dominantBaseline: 'auto' | 'central' | 'hanging'
}

/** Computed vertex coordinate of a radar series polygon / Координата вершины многоугольника серии радара */
export type ChartRadarSimplePointGeometry = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Vertex X coordinate / Координата X вершины */
  x: number
  /** Vertex Y coordinate / Координата Y вершины */
  y: number
  /** Raw numeric value / Исходное числовое значение */
  value: number
  /** Axis label / Подпись оси */
  axisLabel: string
}

/** Computed polygon geometry for a radar series / Вычисленная геометрия многоугольника серии радара */
export type ChartRadarSimpleSeriesGeometry = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Zero-based series index / Индекс серии с нуля */
  index: number
  /** Series identifier / Идентификатор серии */
  name: string
  /** Display label / Отображаемая подпись */
  label: string
  /** Resolved palette name / Вычисленная палитра */
  palette?: string
  /** Fallback tonal opacity / Запасная прозрачность при отсутствии палитры */
  opacityFallback?: string
  /** SVG `points` string for the series polygon / Строка `points` SVG-многоугольника */
  polygonPoints: string
  /** Vertex dot coordinates / Координаты вершин */
  points: ChartRadarSimplePointGeometry[]
  /** Original input series / Исходная серия данных */
  raw: ChartRadarSimpleSeries
}

/** Slot props passed to `#legend` slot / Пропсы слота `#legend` */
export type ChartRadarSimpleLegendSlotProps = {
  /** Computed radar series geometries / Вычисленные серии радара */
  seriesList: ChartRadarSimpleSeriesGeometry[]
  /** Currently active series index / Индекс активной серии */
  activeIndex: number | undefined
  /** Selects a series programmatically / Программный выбор серии */
  selectSeries: (index: number) => void
}
