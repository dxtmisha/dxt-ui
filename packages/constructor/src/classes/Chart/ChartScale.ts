import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'
import { forEach, GeoIntl, getStepPercent } from '@dxtmisha/functional-basic'

import { ChartMath } from './ChartMath'

import type {
  ChartAxisDirection,
  ChartCoordinateInput,
  ChartCoordinateItem,
  ChartCoordinateList,
  ChartGridLineList,
  ChartMinMax,
  ChartScalePropsInclude,
  ChartSeriesList,
  ChartTickItem
} from '../../types/chartTypes'

/** Default configuration callbacks for ChartScale / Функции получения конфигурации по умолчанию для ChartScale */
export type ChartScaleOptions = {
  /** Getter returning raw canvas width in pixels / Геттер исходной ширины области в пикселях */
  getRawWidth?: () => number
  /** Getter returning raw canvas height in pixels / Геттер исходной высоты области в пикселях */
  getRawHeight?: () => number
  /** Getter returning normalized series list used for auto-scaling / Геттер нормализованного списка серий для автомасштабирования */
  getSeriesList?: () => ChartSeriesList
  /** Default axis direction when props.direction is omitted / Направление оси по умолчанию */
  defaultDirection?: ChartAxisDirection
  /** Default scaling factor when props.factor is omitted / Множитель масштабирования по умолчанию */
  defaultFactor?: number
  /** Default horizontal padding percentage / Горизонтальный отступ по умолчанию */
  defaultPaddingX?: number
  /** Default vertical padding percentage / Вертикальный отступ по умолчанию */
  defaultPaddingY?: number
  /** Default top padding percentage / Верхний отступ по умолчанию */
  defaultPaddingTop?: number
  /** Default number of X ticks / Количество делений по оси X по умолчанию */
  defaultLineX?: number
  /** Default number of Y ticks / Количество делений по оси Y по умолчанию */
  defaultLineY?: number
}

/**
 * Reactive chart scaling and coordinate transformation engine.
 * Calculates axis bounds, paddings, SVG viewBox units, tick lines, and converts raw data points to render coordinates.
 *
 * Реактивный движок масштабирования и преобразования координат графика.
 * Вычисляет границы осей, отступы, единицы SVG viewBox, деления осей и преобразует исходные точки данных в координаты отрисовки.
 */
export class ChartScale {
  /**
   * Constructor for ChartScale.
   *
   * Конструктор для ChartScale.
   * @param props scale properties getter or readonly object / геттер или объект свойств масштабирования
   * @param options optional external size, series, and default callbacks / необязательные колбэки размеров, серий и значений по умолчанию
   */
  constructor(
    protected readonly props: () => Readonly<ChartScalePropsInclude>,
    protected readonly options: ChartScaleOptions = {}
  ) {}

  /** Active primary axis direction / Активное основное направление оси */
  readonly direction = computed<ChartAxisDirection>(() => {
    return this.props().direction ?? this.options.defaultDirection ?? 'x'
  })

  /** Whether cumulative sum mode is active for the primary axis / Активен ли накопительный режим для основной оси */
  readonly isSum = computed<boolean>(() => {
    const properties = this.props()

    return Boolean(this.direction.value === 'x' ? properties.isSumX : properties.isSumY)
  })

  /** Effective positive scaling factor / Эффективный положительный множитель масштабирования */
  readonly factor = computed<number>(() => {
    return ChartMath.sanitizeFactor(this.props().factor, this.options.defaultFactor ?? 1)
  })

  /** Canvas width in SVG viewBox units / Ширина области графика в единицах SVG viewBox */
  readonly width = computed<number>(() => {
    const rawWidth = this.options.getRawWidth?.() ?? this.props().width ?? 0

    return Number.isFinite(rawWidth) && rawWidth > 0
      ? rawWidth / this.factor.value
      : 0
  })

  /** Canvas height in SVG viewBox units / Высота области графика в единицах SVG viewBox */
  readonly height = computed<number>(() => {
    const rawHeight = this.options.getRawHeight?.() ?? this.props().height ?? 0

    return Number.isFinite(rawHeight) && rawHeight > 0
      ? rawHeight / this.factor.value
      : 0
  })

  /** SVG viewBox attribute string / Строка атрибута SVG viewBox */
  readonly viewBox = computed<string>(() => {
    return `0 0 ${this.width.value} ${this.height.value}`
  })

  /** Horizontal padding percentage per side / Горизонтальный отступ в процентах на каждую сторону */
  readonly paddingX = computed<number>(() => {
    return this.props().paddingX ?? this.options.defaultPaddingX ?? 0
  })

  /** Extra top padding percentage / Дополнительный верхний отступ в процентах */
  readonly paddingTop = computed<number>(() => {
    return this.props().paddingTop ?? this.options.defaultPaddingTop ?? 0
  })

  /** Total vertical padding percentage including top padding / Общий вертикальный отступ в процентах с учётом верхнего */
  readonly paddingY = computed<number>(() => {
    return (this.props().paddingY ?? this.options.defaultPaddingY ?? 0) + this.paddingTop.value
  })

  /** Combined horizontal padding percentage string / Строка суммарного горизонтального отступа */
  readonly paddingSizeX = computed<`${number}%`>(() => `${this.paddingX.value * 2}%`)

  /** Combined vertical padding percentage string / Строка суммарного вертикального отступа */
  readonly paddingSizeY = computed<`${number}%`>(() => {
    const basePaddingY = this.props().paddingY ?? this.options.defaultPaddingY ?? 0

    return `${this.paddingY.value + basePaddingY}%`
  })

  /** Number of tick intervals along X axis / Количество интервалов делений по оси X */
  readonly lineX = computed<number>(() => {
    const count = this.props().lineX ?? this.options.defaultLineX ?? 0

    return typeof count === 'number' && Number.isFinite(count) && count > 1
      ? Math.floor(count) - 1
      : 0
  })

  /** Number of tick intervals along Y axis / Количество интервалов делений по оси Y */
  readonly lineY = computed<number>(() => {
    const count = this.props().lineY ?? this.options.defaultLineY ?? 0

    return typeof count === 'number' && Number.isFinite(count) && count > 1
      ? Math.floor(count) - 1
      : 0
  })

  /** Minimum X-axis scale bound / Минимальная граница шкалы по оси X */
  readonly minValueX = computed<number>(() => {
    return this.resolveMinBound('x', this.props().minValueX)
  })

  /** Maximum X-axis scale bound / Максимальная граница шкалы по оси X */
  readonly maxValueX = computed<number>(() => {
    return this.resolveMaxBound(
      'x',
      this.props().maxValueX,
      this.minValueX.value,
      this.lineX.value,
      Boolean(this.props().isSumY),
      'y'
    )
  })

  /** Minimum Y-axis scale bound / Минимальная граница шкалы по оси Y */
  readonly minValueY = computed<number>(() => {
    return this.resolveMinBound('y', this.props().minValueY)
  })

  /** Maximum Y-axis scale bound / Максимальная граница шкалы по оси Y */
  readonly maxValueY = computed<number>(() => {
    return this.resolveMaxBound(
      'y',
      this.props().maxValueY,
      this.minValueY.value,
      this.lineY.value,
      Boolean(this.props().isSumX),
      'x'
    )
  })

  /** Minimum bound along the primary value axis / Минимальная граница по основной оси значений */
  readonly minValueByAxis = computed<number>(() => {
    return this.direction.value === 'x' ? this.minValueY.value : this.minValueX.value
  })

  /** Maximum bound along the primary value axis / Максимальная граница по основной оси значений */
  readonly maxValueByAxis = computed<number>(() => {
    return this.direction.value === 'x' ? this.maxValueY.value : this.maxValueX.value
  })

  /** Percentage step per unit along X axis / Процентный шаг на единицу по оси X */
  readonly stepX = computed<number>(() => {
    return ChartMath.getPaddingFactor(this.paddingX.value)
      * getStepPercent(this.minValueX.value, this.maxValueX.value)
  })

  /** Percentage step per unit along Y axis / Процентный шаг на единицу по оси Y */
  readonly stepY = computed<number>(() => {
    return ChartMath.getPaddingFactor(this.paddingY.value)
      * getStepPercent(this.minValueY.value, this.maxValueY.value)
  })

  /** Locale-aware auto-generated ticks along X axis / Автоматические локализованные деления по оси X */
  readonly tickListX = computedByLanguage<ChartTickItem[], ChartTickItem[]>(
    () => this.buildTickList(
      'x',
      this.lineX.value,
      this.minValueX.value,
      this.maxValueX.value,
      this.paddingX.value,
      this.paddingTop.value
    ),
    []
  )

  /** Locale-aware auto-generated ticks along Y axis / Автоматические локализованные деления по оси Y */
  readonly tickListY = computedByLanguage<ChartTickItem[], ChartTickItem[]>(
    () => this.buildTickList(
      'y',
      this.lineY.value,
      this.minValueY.value,
      this.maxValueY.value,
      this.paddingY.value,
      this.paddingTop.value
    ),
    []
  )

  /**
   * Computes percentage position along the X axis for a raw numeric value.
   *
   * Вычисляет процентную позицию по оси X для исходного числового значения.
   * @param value raw X value / исходное значение X
   * @returns percentage along X axis / процент по оси X
   */
  getPercentX(value: number): number {
    if (this.minValueX.value === this.maxValueX.value) {
      return 50
    }

    return this.paddingX.value + this.stepX.value * (value - this.minValueX.value)
  }

  /**
   * Computes percentage position along the Y axis for a raw numeric value.
   *
   * Вычисляет процентную позицию по оси Y для исходного числового значения.
   * @param value raw Y value / исходное значение Y
   * @returns percentage along Y axis / процент по оси Y
   */
  getPercentY(value: number): number {
    if (this.minValueY.value === this.maxValueY.value) {
      return 50
    }

    return 100 - ((this.paddingY.value - this.paddingTop.value) + this.stepY.value * (value - this.minValueY.value))
  }

  /**
   * Converts an X percentage into SVG viewBox units.
   *
   * Преобразует процент по оси X в единицы SVG viewBox.
   * @param percentX X percentage / процент по оси X
   * @returns SVG X coordinate / координата X в SVG
   */
  getValueX(percentX: number): number {
    return (percentX / 100) * this.width.value
  }

  /**
   * Converts a Y percentage into SVG viewBox units.
   *
   * Преобразует процент по оси Y в единицы SVG viewBox.
   * @param percentY Y percentage / процент по оси Y
   * @returns SVG Y coordinate / координата Y в SVG
   */
  getValueY(percentY: number): number {
    return (percentY / 100) * this.height.value
  }

  /**
   * Transforms a single raw point into full coordinate metadata.
   *
   * Преобразует одну исходную точку в полные метаданные координат.
   * @param item raw input point / исходная точка данных
   * @returns transformed coordinate item / преобразованная точка координат
   */
  toCoordinateItem<T extends ChartCoordinateInput>(item: T): ChartCoordinateItem<T> {
    const isAxisX = this.direction.value === 'x'
    const dataX = ChartMath.getMinMax(item.x)
    const dataY = ChartMath.getMinMax(item.y)

    const percentNumberX = this.getPercentX(dataX.max)
    const percentNumberY = this.getPercentY(dataY.max)
    const percentNumberMinX = this.getPercentX(dataX.min)
    const percentNumberMinY = this.getPercentY(dataY.min)

    const valueX = this.getValueX(percentNumberX)
    const valueY = this.getValueY(percentNumberY)
    const valueMinX = this.getValueX(percentNumberMinX)
    const valueMinY = this.getValueY(percentNumberMinY)

    const intl = new GeoIntl()
    const labelX = this.formatRangeLabel(intl, dataX)
    const labelY = this.formatRangeLabel(intl, dataY)

    return {
      ...item,
      isMinMax: isAxisX ? dataY.isMinMax : dataX.isMinMax,
      isNegative: isAxisX ? dataY.max < 0 : dataX.max < 0,
      indexByAxis: isAxisX ? valueX : valueY,
      pointX: dataX.max,
      pointY: dataY.max,
      pointByAxis: isAxisX ? dataY.max : dataX.max,
      pointMinX: dataX.min,
      pointMinY: dataY.min,
      pointMinByAxis: isAxisX ? dataY.min : dataX.min,
      valueX,
      valueY,
      valueByAxis: isAxisX ? valueY : valueX,
      valueMinX,
      valueMinY,
      valueMinByAxis: isAxisX ? valueMinY : valueMinX,
      percentX: `${percentNumberX}%`,
      percentY: `${percentNumberY}%`,
      percentMinX: `${percentNumberMinX}%`,
      percentMinY: `${percentNumberMinY}%`,
      percentNumberX,
      percentNumberY,
      percentNumberMinX,
      percentNumberMinY,
      percentNumberByAxis: isAxisX ? percentNumberY : percentNumberX,
      percentNumberMinByAxis: isAxisX ? percentNumberMinY : percentNumberMinX,
      labelX,
      labelY,
      labelByAxis: item.label !== undefined && item.label !== null
        ? String(item.label)
        : (isAxisX ? labelY : labelX)
    }
  }

  /**
   * Transforms a list of raw points into coordinate metadata items.
   *
   * Преобразует список исходных точек в массив метаданных координат.
   * @param list raw input point list / исходный список точек
   * @returns transformed coordinate list / массив преобразованных точек координат
   */
  toCoordinates<T extends ChartCoordinateInput>(list: readonly T[]): ChartCoordinateList<T> {
    return forEach(list as T[], item => this.toCoordinateItem(item))
  }

  /**
   * Builds auto-generated tick items for a given axis.
   *
   * Формирует автоматически сгенерированные деления для указанной оси.
   * @param axis target axis / целевая ось
   * @param lineCount number of intervals / количество интервалов
   * @param minValue minimum scale bound / минимальная граница шкалы
   * @param maxValue maximum scale bound / максимальная граница шкалы
   * @param padding axis padding percentage / отступ по оси в процентах
   * @param paddingTop extra top padding percentage / дополнительный верхний отступ в процентах
   * @returns generated tick list / список сгенерированных делений
   */
  protected buildTickList(
    axis: ChartAxisDirection,
    lineCount: number,
    minValue: number,
    maxValue: number,
    padding: number,
    paddingTop: number
  ): ChartTickItem[] {
    if (lineCount <= 0) {
      return []
    }

    const intl = new GeoIntl()
    const ticks: ChartTickItem[] = []
    const stepPercent = ChartMath.getPaddingFactor(padding) * getStepPercent(0, lineCount)
    const stepValue = (maxValue - minValue) / lineCount

    for (let index = 0; index <= lineCount; index++) {
      const numericValue = minValue + stepValue * index
      const rawPercent = axis === 'x'
        ? padding + stepPercent * index
        : 100 - ((padding - paddingTop) + stepPercent * index)

      ticks.push({
        label: intl.number(numericValue),
        value: `${rawPercent}%`,
        position: rawPercent
      })
    }

    return ticks
  }

  /**
   * Formats a normalized min/max structure into a localized display string.
   *
   * Форматирует нормализованную структуру min/max в локализованную строку отображения.
   * @param intl GeoIntl formatter instance / экземпляр форматтера GeoIntl
   * @param range min/max range object / объект диапазона min/max
   * @returns formatted label string / отформатированная строка подписи
   */
  protected formatRangeLabel(
    intl: GeoIntl,
    range: ChartMinMax
  ): string {
    if (range.isMinMax) {
      return `${intl.number(range.min)} - ${intl.number(range.max)}`
    }

    return intl.number(range.max)
  }

  /**
   * Resolves the minimum bound for an axis from explicit prop, custom grid lines, or series data.
   *
   * Вычисляет минимальную границу для оси из явного свойства, пользовательских линий сетки или данных серий.
   * @param axis target axis / целевая ось
   * @param explicitValue explicit prop override / явное переопределение из пропса
   * @returns resolved minimum bound / вычисленная минимальная граница
   */
  protected resolveMinBound(
    axis: ChartAxisDirection,
    explicitValue?: number
  ): number {
    if (typeof explicitValue === 'number' && Number.isFinite(explicitValue)) {
      return explicitValue
    }

    const gridBound = this.findGridBound(axis, 'min', this.props().gridLine)

    if (gridBound !== undefined) {
      return ChartMath.getRoundStep(gridBound, true)
    }

    const seriesList = this.options.getSeriesList?.() ?? []
    const seriesMinimum = ChartMath.getMinValueBySeries(axis, seriesList)

    if (seriesMinimum === undefined) {
      return 0
    }

    return ChartMath.getRoundStep(seriesMinimum, true)
  }

  /**
   * Resolves the maximum bound for an axis from explicit prop, custom grid lines, or series data.
   *
   * Вычисляет максимальную границу для оси из явного свойства, пользовательских линий сетки или данных серий.
   * @param axis target axis / целевая ось
   * @param explicitValue explicit prop override / явное переопределение из пропса
   * @param minValue resolved minimum bound for tick rounding / вычисленная минимальная граница для округления делений
   * @param lineCount number of intervals / количество интервалов
   * @param isCumulative whether cumulative stacking sum applies / применяется ли накопительная сумма
   * @param keyAxis grouping key axis when cumulative mode is active / ось ключа группировки при накопительном режиме
   * @returns resolved maximum bound / вычисленная максимальная граница
   */
  protected resolveMaxBound(
    axis: ChartAxisDirection,
    explicitValue: number | undefined,
    minValue: number,
    lineCount: number,
    isCumulative: boolean,
    keyAxis: ChartAxisDirection
  ): number {
    if (typeof explicitValue === 'number' && Number.isFinite(explicitValue)) {
      return explicitValue
    }

    const gridBound = this.findGridBound(axis, 'max', this.props().gridLine)

    if (gridBound !== undefined) {
      return ChartMath.getRoundStep(gridBound)
    }

    const seriesList = this.options.getSeriesList?.() ?? []
    const rawMaximum = isCumulative
      ? ChartMath.getSumMaxValueBySeries(keyAxis, axis, seriesList)
      : ChartMath.getMaxValueBySeries(axis, seriesList)

    if (rawMaximum === undefined) {
      return 100
    }

    if (lineCount > 0 && rawMaximum > minValue) {
      return minValue + ChartMath.getRoundValue(rawMaximum - minValue, lineCount) * lineCount
    }

    return ChartMath.getRoundStep(rawMaximum)
  }

  /**
   * Finds minimum or maximum numeric bound across custom grid lines, properly handling numeric zero.
   *
   * Находит минимальную или максимальную числовую границу среди пользовательских линий сетки, корректно обрабатывая ноль.
   * @param axis target axis / целевая ось
   * @param mode minimum or maximum selection / выбор минимума или максимума
   * @param gridLine custom grid line list / список пользовательских линий сетки
   * @returns found bound or undefined / найденная граница или undefined
   */
  protected findGridBound(
    axis: ChartAxisDirection,
    mode: 'min' | 'max',
    gridLine?: ChartGridLineList
  ): number | undefined {
    if (!gridLine || gridLine.length === 0) {
      return undefined
    }

    let bound: number | undefined

    for (const line of gridLine) {
      const value = axis === 'x' ? line.x : line.y

      if (typeof value === 'number' && Number.isFinite(value)) {
        if (bound === undefined) {
          bound = value
        } else if (mode === 'min' && value < bound) {
          bound = value
        } else if (mode === 'max' && value > bound) {
          bound = value
        }
      }
    }

    return bound
  }
}
