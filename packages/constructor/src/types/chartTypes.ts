import type { InjectionKey } from 'vue'
import type { ConstrItem } from '@dxtmisha/functional'

/** Axis direction for chart series orientation / Направление оси для ориентации серии графика */
export type ChartAxisDirection = 'x' | 'y'

/** Visibility selector for chart grid lines or axis labels / Селектор видимости линий сетки или подписей осей графика */
export type ChartVisibilityAxis = 'all' | 'x' | 'y' | 'none'

/** Visibility mode for chart points and value labels / Режим отображения точек и подписей значений графика */
export type ChartVisibilityMode = 'all' | 'edge' | 'start' | 'end' | 'none'

/** Curve interpolation mode for line chart series / Режим интерполяции кривой линейной серии графика */
export type ChartLineCurve = 'smooth' | 'linear' | 'step' | 'stepBefore' | 'stepAfter'

/** Line stroke pattern for chart grids, line series, and reference lines / Стиль начертания линий для сетки, линейных серий и опорных линий */
export type ChartLineStyle = 'solid' | 'dashed' | 'dotted'

/** Supported chart series types / Поддерживаемые типы серий графика */
export type ChartSeriesType
  = 'bar'
    | 'boxplot'
    | 'candlestick'
    | 'heatmap'
    | 'line'
    | 'lollipop'
    | 'range'
    | 'reference'
    | 'scatter'
    | 'waterfall'

/** Area fill style for line chart series / Стиль заливки области линейной серии графика */
export type ChartAreaStyle = 'none' | 'gradient' | 'soft' | 'tinted' | 'filled'

/** Area fill style for range band chart series / Стиль заливки полосы диапазона графика */
export type ChartRangeAreaStyle = 'tinted' | 'soft' | 'gradient' | 'filled'

/** Visual style for candlestick chart series / Визуальный стиль японских свечей графика */
export type ChartCandlestickStyle = 'filled' | 'hollow'

/** Visual style for boxplot chart series / Визуальный стиль диаграммы размаха (boxplot) */
export type ChartBoxplotStyle = 'tinted' | 'filled' | 'outlined'

/** Stroke width presets for line chart series / Пресеты толщины линии для линейной серии графика */
export type ChartLineSize = 'sm' | 'md' | 'lg' | 'xl'

/** Fill style for bar chart series / Стиль заливки столбчатой серии графика */
export type ChartBarStyle = 'filled' | 'tinted' | 'gradient'

/** Marker fill style for scatter and lollipop chart series / Стиль заливки маркеров точечной и lollipop серий графика */
export type ChartScatterPointStyle = 'filled' | 'tinted' | 'outlined'

/** Marker geometric shape for scatter chart series / Геометрическая форма маркеров точечной серии графика */
export type ChartScatterPointShape = 'circle' | 'square' | 'diamond' | 'triangle'

/** Single numeric value or [minimum, maximum] range tuple / Одиночное числовое значение или диапазон [минимум, максимум] */
export type ChartValue = number | readonly [number, number]

/** Raw data point for a chart series / Исходная точка данных серии графика */
export type ChartDataPoint = {
  /** Custom display label for the data point / Пользовательская подпись для точки данных */
  label?: string | number | null
  /** X-axis value, range tuple, or null gap (optional for horizontal boxplot/waterfall/reference) / Значение, диапазон или пропуск (null) по оси X (необязательно для горизонтальных серий) */
  x?: ChartValue | null
  /** Y-axis value, range tuple, or null gap (optional for OHLC/boxplot/waterfall total) / Значение, диапазон или пропуск (null) по оси Y */
  y?: ChartValue | null
  /** Optional relative bubble size weight (used by ChartSeriesScatter) / Необязательный вес размера пузырька (ChartSeriesScatter) */
  size?: number
  /** Optional intensity value (used by ChartSeriesHeatmap) / Необязательное значение интенсивности (ChartSeriesHeatmap) */
  value?: number
  /** Opening price/value (used by ChartSeriesCandlestick) / Значение открытия (ChartSeriesCandlestick) */
  open?: number
  /** Highest price/value (used by ChartSeriesCandlestick) / Максимальное значение (ChartSeriesCandlestick) */
  high?: number
  /** Lowest price/value (used by ChartSeriesCandlestick) / Минимальное значение (ChartSeriesCandlestick) */
  low?: number
  /** Closing price/value (used by ChartSeriesCandlestick) / Значение закрытия (ChartSeriesCandlestick) */
  close?: number
  /** Lower whisker minimum (used by ChartSeriesBoxplot) / Минимум нижнего уса (ChartSeriesBoxplot) */
  min?: number
  /** First quartile 25th percentile (used by ChartSeriesBoxplot) / Первый квартиль Q1 (ChartSeriesBoxplot) */
  q1?: number
  /** Median 50th percentile (used by ChartSeriesBoxplot) / Медиана (ChartSeriesBoxplot) */
  median?: number
  /** Third quartile 75th percentile (used by ChartSeriesBoxplot) / Третий квартиль Q3 (ChartSeriesBoxplot) */
  q3?: number
  /** Upper whisker maximum (used by ChartSeriesBoxplot) / Максимум верхнего уса (ChartSeriesBoxplot) */
  max?: number
  /** Optional outlier points beyond whiskers (used by ChartSeriesBoxplot) / Необязательные выбросы за пределами усов (ChartSeriesBoxplot) */
  outliers?: readonly number[]
  /** Marks a subtotal or final total bar anchored at baseline 0 (used by ChartSeriesWaterfall) / Помечает итоговый столбец от нуля (ChartSeriesWaterfall) */
  isTotal?: boolean
  /** Optional individual point/bar palette override / Необязательная индивидуальная палитра точки или столбца */
  palette?: string
  /** Explicit visibility flag for the point label / Явный флаг видимости подписи точки */
  showLabel?: boolean
}

/** Array of raw chart data points / Массив исходных точек данных графика */
export type ChartDataList = readonly ChartDataPoint[]

/** Custom grid line and axis tick definition / Определение пользовательской линии сетки и метки оси */
export type ChartGridLineItem = {
  /** Unique identifier of the grid line item / Уникальный идентификатор элемента сетки */
  name: string
  /** Primary display label / Основная подпись */
  label?: string | number | null
  /** Secondary display label / Вторичная подпись */
  labelSecondary?: string
  /** Compact label for narrow viewports / Сокращённая подпись для узких экранов */
  labelShort?: string
  /** X-axis coordinate value / Значение координаты по оси X */
  x?: number
  /** Y-axis coordinate value / Значение координаты по оси Y */
  y?: number
  /** Whether to draw the grid line / Рисовать ли линию сетки */
  line?: boolean
  /** Whether to display the axis label / Отображать ли подпись на оси */
  showLabel?: boolean
}

/** Array of custom grid line definitions / Массив пользовательских линий сетки */
export type ChartGridLineList = readonly ChartGridLineItem[]

/** Explicit axis item override supplied directly via props / Явный элемент оси, передаваемый напрямую через props */
export type ChartAxisInputItem = {
  /** Unique identifier / Уникальный идентификатор */
  key?: string
  /** Display label (null hides item) / Отображаемая подпись (null скрывает элемент) */
  label?: string | number | null
  /** Compact label for narrow viewports / Сокращённая подпись для узких экранов */
  labelShort?: string
  /** Secondary label / Вторичная подпись */
  labelSecondary?: string
  /** CSS percentage position along axis / Процентная позиция вдоль оси */
  position: `${number}%`
  /** Whether to keep item visible during overlap checks / Сохранять ли элемент видимым при проверке пересечений */
  priority?: boolean
}

/** Series item definition combining data, visual type, and options / Определение элемента серии с данными, типом и параметрами */
export type ChartSeriesItem = {
  /** Unique series identifier / Уникальный идентификатор серии */
  name: string
  /** Human-readable series label / Отображаемая подпись серии */
  label?: string
  /** Series data points / Точки данных серии */
  data: ChartDataList
  /** Series visualization type / Тип визуализации серии */
  type?: ChartSeriesType
  /** Primary axis direction override / Переопределение направления основной оси */
  direction?: ChartAxisDirection
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Gradient start and end palette names / Названия начальной и конечной палитр градиента */
  paletteGradient?: readonly [string, string]
  /** Additional series-specific component properties / Дополнительные свойства конкретного типа серии */
  attrs?: ConstrItem
}

/** Array of chart series items / Массив элементов серий графика */
export type ChartSeriesList = readonly ChartSeriesItem[]

/** Two-dimensional numeric coordinate / Двумерная числовая координата */
export type ChartPoint2D = {
  /** Horizontal coordinate / Горизонтальная координата */
  x: number
  /** Vertical coordinate / Вертикальная координата */
  y: number
}

/** Normalized minimum and maximum bounds of a single value / Нормализованные границы минимума и максимума одного значения */
export type ChartMinMax = {
  /** Whether the value represents a non-zero range / Является ли значение диапазоном с разными границами */
  isMinMax: boolean
  /** Lower bound / Нижняя граница */
  min: number
  /** Upper bound / Верхняя граница */
  max: number
}

/** Partial data input accepted by coordinate conversion / Частичные входные данные для преобразования в координаты */
export type ChartCoordinateInput = Partial<ChartDataPoint>

/** Transformed chart coordinate item containing raw values, SVG units, percentages, and labels / Преобразованная точка координат с исходными значениями, единицами SVG, процентами и подписями */
export type ChartCoordinateItem<T extends ChartCoordinateInput = ChartCoordinateInput> = T & {
  /** Whether the point represents a missing/null data gap / Является ли точка пропуском (null) данных */
  isNull: boolean
  /** Whether the primary axis value is a range / Является ли значение по основной оси диапазоном */
  isMinMax: boolean
  /** Whether the primary axis maximum value is negative / Является ли максимальное значение по основной оси отрицательным */
  isNegative: boolean
  /** Pixel/viewBox position along the category axis / Позиция в координатах viewBox по оси категорий */
  indexByAxis: number
  /** Maximum numeric point value on X axis / Максимальное числовое значение по оси X */
  pointX: number
  /** Maximum numeric point value on Y axis / Максимальное числовое значение по оси Y */
  pointY: number
  /** Maximum numeric point value on primary value axis / Максимальное числовое значение по основной оси значений */
  pointByAxis: number
  /** Minimum numeric point value on X axis / Минимальное числовое значение по оси X */
  pointMinX: number
  /** Minimum numeric point value on Y axis / Минимальное числовое значение по оси Y */
  pointMinY: number
  /** Minimum numeric point value on primary value axis / Минимальное числовое значение по основной оси значений */
  pointMinByAxis: number
  /** SVG viewBox X coordinate for maximum value / Координата X в viewBox для максимального значения */
  valueX: number
  /** SVG viewBox Y coordinate for maximum value / Координата Y в viewBox для максимального значения */
  valueY: number
  /** SVG viewBox coordinate along primary value axis / Координата в viewBox по основной оси значений */
  valueByAxis: number
  /** SVG viewBox X coordinate for minimum value / Координата X в viewBox для минимального значения */
  valueMinX: number
  /** SVG viewBox Y coordinate for minimum value / Координата Y в viewBox для минимального значения */
  valueMinY: number
  /** SVG viewBox minimum coordinate along primary value axis / Минимальная координата в viewBox по основной оси значений */
  valueMinByAxis: number
  /** CSS percentage X coordinate for maximum value / Процентная координата X для максимального значения */
  percentX: `${number}%`
  /** CSS percentage Y coordinate for maximum value / Процентная координата Y для максимального значения */
  percentY: `${number}%`
  /** CSS percentage X coordinate for minimum value / Процентная координата X для минимального значения */
  percentMinX: `${number}%`
  /** CSS percentage Y coordinate for minimum value / Процентная координата Y для минимального значения */
  percentMinY: `${number}%`
  /** Numeric percentage X coordinate for maximum value / Числовой процент X для максимального значения */
  percentNumberX: number
  /** Numeric percentage Y coordinate for maximum value / Числовой процент Y для максимального значения */
  percentNumberY: number
  /** Numeric percentage X coordinate for minimum value / Числовой процент X для минимального значения */
  percentNumberMinX: number
  /** Numeric percentage Y coordinate for minimum value / Числовой процент Y для минимального значения */
  percentNumberMinY: number
  /** Numeric percentage along primary value axis / Числовой процент по основной оси значений */
  percentNumberByAxis: number
  /** Numeric minimum percentage along primary value axis / Минимальный числовой процент по основной оси значений */
  percentNumberMinByAxis: number
  /** Formatted label for X value / Отформатированная подпись для значения X */
  labelX: string
  /** Formatted label for Y value / Отформатированная подпись для значения Y */
  labelY: string
  /** Effective display label along primary value axis / Итоговая подпись по основной оси значений */
  labelByAxis: string
}

/** Array of transformed coordinate items / Массив преобразованных точек координат */
export type ChartCoordinateList<T extends ChartCoordinateInput = ChartCoordinateInput> = ChartCoordinateItem<T>[]

/** Series enriched with transformed coordinate points / Серия с вычисленными координатами точек */
export type ChartSeriesCoordinates<T extends ChartCoordinateInput = ChartCoordinateInput> = ChartSeriesItem & {
  /** Resolved series type / Определённый тип серии */
  resolvedType: ChartSeriesType
  /** Transformed coordinate points / Преобразованные точки координат */
  coordinates: ChartCoordinateList<T>
}

/** Matching point across sibling series sharing the same category coordinate / Совпадающая точка соседней серии с той же координатой по оси категорий */
export type ChartPeerPoint = {
  /** Series identifier / Идентификатор серии */
  name: string
  /** Numeric value along primary value axis / Числовое значение по основной оси значений */
  value: number
  /** Transformed coordinate point / Преобразованная точка координат */
  item: ChartCoordinateItem
}

/** Automatically generated axis tick item / Автоматически сгенерированный элемент деления оси */
export type ChartTickItem = {
  /** Formatted numeric label / Отформатированная числовая подпись */
  label: string
  /** CSS percentage position along the axis / Процентная позиция вдоль оси */
  value: `${number}%`
  /** Numeric percentage position along the axis / Числовая процентная позиция вдоль оси */
  position: number
}

/** Active focused data point metadata / Метаданные активной сфокусированной точки данных */
export type ChartFocusItem = {
  /** Name of the focused series / Имя сфокусированной серии */
  name: string
  /** SVG viewBox X coordinate of the focused point / Координата X в viewBox сфокусированной точки */
  x: number
  /** SVG viewBox Y coordinate of the focused point / Координата Y в viewBox сфокусированной точки */
  y: number
  /** Index of the focused point inside its series / Индекс сфокусированной точки внутри серии */
  index: number
}

/** Single entry rendered inside ChartTooltip / Один элемент, отображаемый внутри ChartTooltip */
export type ChartTooltipItem = {
  /** Series identifier / Идентификатор серии */
  name: string
  /** Formatted value label / Отформатированная подпись значения */
  label: string
  /** Optional series title / Необязательное название серии */
  seriesLabel?: string
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
}

/** Single entry rendered inside ChartLegend / Один элемент, отображаемый внутри ChartLegend */
export type ChartLegendItem = {
  /** Unique series identifier / Уникальный идентификатор серии */
  name: string
  /** Display label / Отображаемая подпись */
  label: string
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Resolved series type / Определённый тип серии */
  type?: ChartSeriesType
}

/** Registration payload sent by slot-composed series to parent Chart / Данные регистрации, передаваемые вложенной серией в родительский Chart */
export type ChartSeriesRegistration = {
  /** Unique series identifier / Уникальный идентификатор серии */
  name: string
  /** Series display label / Отображаемая подпись серии */
  label?: string
  /** Series data points / Точки данных серии */
  data: ChartDataList
  /** Visualization type / Тип визуализации */
  type: ChartSeriesType
  /** Primary axis direction override / Переопределение направления основной оси */
  direction?: ChartAxisDirection
  /** Design-system palette name / Название палитры дизайн-системы */
  palette?: string
  /** Gradient start and end palette names / Названия начальной и конечной палитр градиента */
  paletteGradient?: readonly [string, string]
  /** Additional series attributes / Дополнительные атрибуты серии */
  attrs?: ConstrItem
}

/** Shared size and resolution properties accepted by chart constructors / Общие свойства размера и разрешения, принимаемые конструкторами графиков */
export type ChartSizePropsInclude = {
  /** Explicit canvas width in pixels / Явная ширина области графика в пикселях */
  width?: number
  /** Explicit canvas height in pixels / Явная высота области графика в пикселях */
  height?: number
  /** Scaling resolution controlling SVG coordinate density / Множитель разрешения, управляющий плотностью координат SVG */
  resolution?: number
}

/** Shared scale, padding, and tick properties accepted by chart constructors / Общие свойства шкалы, отступов и делений, принимаемые конструкторами графиков */
export type ChartScalePropsInclude = ChartSizePropsInclude & {
  /** Primary chart axis direction / Основное направление оси графика */
  direction?: ChartAxisDirection
  /** Minimum value along the X axis / Минимальное значение по оси X */
  minX?: number
  /** Maximum value along the X axis / Максимальное значение по оси X */
  maxX?: number
  /** Minimum value along the Y axis / Минимальное значение по оси Y */
  minY?: number
  /** Maximum value along the Y axis / Максимальное значение по оси Y */
  maxY?: number
  /** Number of auto-generated ticks along the X axis / Количество автоматических делений по оси X */
  tickCountX?: number
  /** Number of auto-generated ticks along the Y axis / Количество автоматических делений по оси Y */
  tickCountY?: number
  /** Rounding step for formatted axis tick values (default 0.1; 0 disables rounding) / Шаг округления отформатированных подписей делений оси (по умолчанию 0.1; 0 отключает округление) */
  tickRounding?: number
  /** Cumulative stacking mode along the X axis / Накопительный режим суммирования по оси X */
  stackedX?: boolean
  /** Cumulative stacking mode along the Y axis / Накопительный режим суммирования по оси Y */
  stackedY?: boolean
  /** Custom grid lines and axis labels / Пользовательские линии сетки и подписи осей */
  gridLines?: ChartGridLineList
  /** Horizontal padding percentage on each side / Горизонтальный отступ в процентах с каждой стороны */
  paddingX?: number
  /** Bottom/vertical padding percentage / Вертикальный отступ в процентах */
  paddingY?: number
  /** Extra top padding percentage / Дополнительный верхний отступ в процентах */
  paddingTop?: number
  /** Maximum number of points per series after lazy downsampling (LTTB / Min–Max / OHLC, enabled when >= 2) / Максимальное число точек на серию после ленивого прореживания (LTTB / Min–Max / OHLC, активно при >= 2) */
  maxPoints?: number
}

/** Reactive context provided by master Chart to descendant sub-constructors via Vue provide/inject / Реактивный контекст, предоставляемый главным Chart дочерним под-конструкторам через Vue provide/inject */
export type ChartContext = {
  /** Primary chart axis direction getter / Геттер направления основной оси графика */
  getDirection(): ChartAxisDirection
  /** Grid line visibility getter / Геттер видимости линий сетки */
  getGridVisibility(): ChartVisibilityAxis
  /** Whether the lower baseline border is visible / Видима ли нижняя базовая линия */
  isBaseline(): boolean
  /** Grid line stroke style / Стиль линий сетки */
  getGridLineStyle(): ChartLineStyle
  /** Whether chart interactions are disabled / Отключены ли взаимодействия с графиком */
  isDisabled(): boolean
  /** Whether cumulative stacking mode is active / Активен ли накопительный режим */
  isStacked(): boolean
  /** Whether tooltips are enabled / Включены ли всплывающие подсказки */
  isShowTooltip(): boolean
  /** Whether chart uses compact mode / Используется ли компактный режим */
  isCompact(): boolean
  /** Resolution multiplier getter / Геттер множителя разрешения */
  getResolution(): number
  /** Canvas width in viewBox units / Ширина области в единицах viewBox */
  getWidth(): number
  /** Canvas height in viewBox units / Высота области в единицах viewBox */
  getHeight(): number
  /** SVG viewBox string / Строка SVG viewBox */
  getViewBox(): string
  /** Horizontal padding percentage / Горизонтальный отступ в процентах */
  getPaddingX(): number
  /** Total vertical padding percentage including top padding / Общий вертикальный отступ в процентах с учётом верхнего */
  getPaddingY(): number
  /** Extra top padding percentage / Дополнительный верхний отступ в процентах */
  getPaddingTop(): number
  /** Total horizontal padding percentage string / Строка общего горизонтального отступа в процентах */
  getPaddingSizeX(): `${number}%`
  /** Total vertical padding percentage string / Строка общего вертикального отступа в процентах */
  getPaddingSizeY(): `${number}%`
  /** Minimum X-axis bound / Минимальная граница по оси X */
  getMinX(): number
  /** Maximum X-axis bound / Максимальная граница по оси X */
  getMaxX(): number
  /** Minimum Y-axis bound / Минимальная граница по оси Y */
  getMinY(): number
  /** Maximum Y-axis bound / Максимальная граница по оси Y */
  getMaxY(): number
  /** Minimum bound along primary value axis / Минимальная граница по основной оси значений */
  getMinByAxis(): number
  /** Maximum bound along primary value axis / Максимальная граница по основной оси значений */
  getMaxByAxis(): number
  /** Custom grid lines definition / Пользовательское определение линий сетки */
  getGridLines(): ChartGridLineList | undefined
  /** Auto-generated X-axis ticks / Автоматически сгенерированные деления оси X */
  getTickListX(): ChartTickItem[]
  /** Auto-generated Y-axis ticks / Автоматически сгенерированные деления оси Y */
  getTickListY(): ChartTickItem[]
  /** Rounding step for formatted axis tick values / Шаг округления отформатированных подписей делений оси */
  getTickRounding(): number
  /** Default point visibility mode / Режим отображения точек по умолчанию */
  getPointVisibility(): ChartVisibilityMode | undefined
  /** Default label visibility mode / Режим отображения подписей по умолчанию */
  getLabelVisibility(): ChartVisibilityMode | undefined
  /** Dense point threshold / Порог плотности количества точек */
  getDenseThreshold(): number
  /** Optional lazy downsampling point limit (>= 2 enables LTTB/bucket compression) / Необязательный лимит точек для ленивого прореживания */
  getMaxPoints?(): number | undefined
  /** All series enriched with coordinates / Все серии с преобразованными координатами */
  getSeriesList(): ChartSeriesCoordinates[]
  /** Legend entries derived from all series / Элементы легенды, полученные из всех серий */
  getLegendItems(): ChartLegendItem[]
  /** Returns transformed coordinates for a series by name / Возвращает координаты серии по имени */
  getSeriesByName(name: string): ChartCoordinateList
  /** Returns all series matching a given type / Возвращает все серии указанного типа */
  getSeriesByType(type: ChartSeriesType): ChartSeriesCoordinates[]
  /** Returns peer points sharing the same category coordinate / Возвращает соседние точки с той же координатой категории */
  getPeerPointsAtAxis(point: ChartCoordinateItem, type?: ChartSeriesType): ChartPeerPoint[]
  /** Returns series index within all series / Возвращает индекс серии среди всех серий */
  getSeriesPosition(name: string): number
  /** Returns series index within same-type series / Возвращает индекс серии среди серий того же типа */
  getSeriesPositionByType(type: ChartSeriesType, name: string): number
  /** Active focus item metadata / Метаданные активной сфокусированной точки */
  getFocus(): ChartFocusItem | undefined
  /** Active focus point index for a named series / Индекс сфокусированной точки для указанной серии */
  getFocusIndex(name: string): number | undefined
  /** Resolved tooltip coordinates in pixels / Вычисленные координаты подсказки в пикселях */
  getTooltipPosition(): ChartPoint2D | undefined
  /** Tooltip entries for the active focus / Элементы подсказки для текущего фокуса */
  getTooltipItems(): ChartTooltipItem[]
  /** Converts raw data list to transformed coordinate items / Преобразует список исходных точек в координаты */
  toCoordinates<T extends ChartCoordinateInput>(list: readonly T[]): ChartCoordinateList<T>
  /** Converts single raw data point to transformed coordinate item / Преобразует одну исходную точку в координаты */
  toCoordinateItem<T extends ChartCoordinateInput>(item: T): ChartCoordinateItem<T>
  /** Registers a slot-composed series with the master chart / Регистрирует вложенную серию в главном графике */
  registerSeries(registration: ChartSeriesRegistration): void
  /** Unregisters a previously registered series by name / Удаляет регистрацию серии по имени */
  unregisterSeries(name: string): void
  /** Enables DOM element hit-testing for focus (used by ChartSeriesBar) / Включает поиск фокуса по DOM-элементам (используется ChartSeriesBar) */
  activateFocusByElement(): void
  /** Schedules a batched label overlap recalculation / Планирует пакетный пересчёт пересечений подписей */
  requestOverlapUpdate(): void
}

/** Vue injection key for shared ChartContext / Ключ инъекции Vue для общего контекста ChartContext */
export const CHART_CONTEXT_KEY: InjectionKey<ChartContext> = /* #__PURE__ */ Symbol.for('__ui:chart-context__')
