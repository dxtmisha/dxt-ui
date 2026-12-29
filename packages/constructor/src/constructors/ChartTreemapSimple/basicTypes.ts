/** Single item input for ChartTreemapSimple / Входной элемент для ChartTreemapSimple */
export type ChartTreemapSimpleItem = {
  /** Optional stable identifier / Необязательный стабильный идентификатор */
  key?: string
  /** Display label inside the tile / Подпись внутри прямоугольника */
  label: string
  /** Positive numeric value proportional to tile area / Положительное числовое значение, пропорциональное площади */
  value: number
  /** Optional parent group label / Необязательная подпись группы */
  group?: string
  /** Optional design-system palette name / Необязательное название палитры дизайн-системы */
  palette?: string
  /** Optional unit suffix appended to formatted value / Необязательный суффикс единицы измерения */
  unit?: string
}

/** Input list of treemap items / Список входных элементов treemap */
export type ChartTreemapSimpleList = readonly ChartTreemapSimpleItem[]

/** Computed squarified tile layout item / Вычисленный элемент прямоугольника treemap */
export type ChartTreemapSimpleTile = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Zero-based sorted tile index / Индекс прямоугольника с нуля */
  index: number
  /** Display label / Отображаемая подпись */
  label: string
  /** Optional group name / Необязательное название группы */
  group?: string
  /** Raw numeric value / Исходное числовое значение */
  value: number
  /** Share of total in [0..100] / Доля от суммы в [0..100] */
  percent: number
  /** Formatted numeric value / Отформатированное значение */
  formattedValue: string
  /** Formatted percentage string / Отформатированный процент */
  percentLabel: string
  /** Left position in CSS percent / Позиция слева в процентах CSS */
  xPercent: `${number}%`
  /** Top position in CSS percent / Позиция сверху в процентах CSS */
  yPercent: `${number}%`
  /** Width in CSS percent / Ширина в процентах CSS */
  widthPercent: `${number}%`
  /** Height in CSS percent / Высота в процентах CSS */
  heightPercent: `${number}%`
  /** Whether the tile is small enough to hide secondary text / Достаточно ли мала плитка для скрытия вторичного текста */
  isCompactTile: boolean
  /** Whether the tile is too small to display any legible visible text / Слишком ли мала плитка для отображения читаемого текста */
  isMinimalTile: boolean
  /** Resolved palette name / Вычисленное название палитры */
  palette?: string
  /** Fallback tonal opacity when palette is omitted / Запасная прозрачность при отсутствии палитры */
  opacityFallback?: string
  /** Original input item / Исходный элемент данных */
  raw: ChartTreemapSimpleItem
}

/** Slot props passed to `#tile` slot / Пропсы слота `#tile` */
export type ChartTreemapSimpleTileSlotProps = {
  /** Computed tile metadata / Вычисленные метаданные прямоугольника */
  tile: ChartTreemapSimpleTile
  /** Whether the tile is currently active / Активен ли прямоугольник */
  isActive: boolean
}
