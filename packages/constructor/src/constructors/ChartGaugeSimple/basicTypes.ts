/** Single ring item input for ChartGaugeSimple (gauge or multi-ring radial bar) / Входной элемент кольца для ChartGaugeSimple */
export type ChartGaugeSimpleItem = {
  /** Optional stable identifier / Необязательный стабильный идентификатор */
  key?: string
  /** Display label / Отображаемая подпись */
  label: string
  /** Current numeric value / Текущее числовое значение */
  value: number
  /** Minimum scale bound (defaults to component `min` or 0) / Минимальная граница шкалы */
  min?: number
  /** Maximum scale bound (defaults to component `max` or 100) / Максимальная граница шкалы */
  max?: number
  /** Optional target marker value along the arc / Необязательное целевое значение на дуге */
  target?: number
  /** Optional design-system palette name / Необязательное название палитры дизайн-системы */
  palette?: string
  /** Optional unit suffix (e.g. '%', 'ms') / Необязательный суффикс единицы измерения */
  unit?: string
}

/** Input list of radial rings / Список входных колец */
export type ChartGaugeSimpleList = readonly ChartGaugeSimpleItem[]

/** Computed SVG geometry and formatted metadata for a rendered gauge ring / Вычисленная SVG-геометрия и метаданные кольца */
export type ChartGaugeSimpleRing = {
  /** Unique VNode key / Уникальный ключ VNode */
  key: string
  /** Zero-based ring index / Индекс кольца с нуля */
  index: number
  /** Display label / Отображаемая подпись */
  label: string
  /** Raw numeric value / Исходное числовое значение */
  value: number
  /** Normalized progress ratio in [0..1] / Нормализованная доля прогресса в [0..1] */
  ratio: number
  /** Percentage in [0..100] / Процент в [0..100] */
  percent: number
  /** Formatted numeric value with optional unit / Отформатированное значение с суффиксом */
  formattedValue: string
  /** Formatted percentage string / Отформатированная строка процента */
  percentLabel: string
  /** Resolved palette name / Вычисленное название палитры */
  palette?: string
  /** Tonal fallback opacity when palette is omitted / Запасная прозрачность при отсутствии палитры */
  opacityFallback?: string
  /** Ring stroke radius / Радиус дуги кольца */
  radius: number
  /** Ring stroke thickness / Толщина дуги кольца */
  strokeWidth: number
  /** Full background track arc SVG path / SVG-путь фоновой дуги */
  trackPath: string
  /** Filled value arc SVG path / SVG-путь заполненной дуги */
  valuePath: string
  /** Optional radial target marker line [x1, y1, x2, y2] / Опциональная засечка цели */
  targetLine?: readonly [number, number, number, number]
  /** Original input item / Исходный элемент данных */
  raw: ChartGaugeSimpleItem
}

/** Slot props passed to `#center` slot / Пропсы слота `#center` */
export type ChartGaugeSimpleCenterSlotProps = {
  /** Active hovered/selected ring or primary ring / Активное или основное кольцо */
  activeRing: ChartGaugeSimpleRing | undefined
  /** Primary display string / Основная строка значения */
  valueText: string
  /** Secondary label string / Вторичная подпись */
  labelText: string | undefined
}

/** Slot props passed to `#legend` slot / Пропсы слота `#legend` */
export type ChartGaugeSimpleLegendSlotProps = {
  /** Computed gauge rings / Вычисленные кольца */
  rings: ChartGaugeSimpleRing[]
  /** Currently active ring index / Текущий активный индекс кольца */
  activeIndex: number | undefined
  /** Selects a ring programmatically / Программный выбор кольца */
  selectRing: (index: number) => void
}
