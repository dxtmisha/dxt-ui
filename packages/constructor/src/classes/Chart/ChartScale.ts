import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'
import { forEach, GeoIntl, getStepPercent, isNumber } from '@dxtmisha/functional-basic'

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
  /** Default scaling resolution when props.resolution is omitted / Множитель разрешения по умолчанию */
  defaultResolution?: number
  /** Default horizontal padding percentage / Горизонтальный отступ по умолчанию */
  defaultPaddingX?: number
  /** Default vertical padding percentage / Вертикальный отступ по умолчанию */
  defaultPaddingY?: number
  /** Default top padding percentage / Верхний отступ по умолчанию */
  defaultPaddingTop?: number
  /** Default number of X ticks / Количество делений по оси X по умолчанию */
  defaultTickCountX?: number
  /** Default number of Y ticks / Количество делений по оси Y по умолчанию */
  defaultTickCountY?: number
  /** Default rounding step for formatted axis tick values / Шаг округления отформатированных подписей делений оси по умолчанию */
  defaultTickRounding?: number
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

  /** Minimum X-axis scale bound / Минимальная граница шкалы по оси X */
  readonly minX = computed<number>(() => {
    return this.resolveMinBound('x', this.props().minX)
  })

  /** Maximum X-axis scale bound / Максимальная граница шкалы по оси X */
  readonly maxX = computed<number>(() => {
    return this.resolveMaxBound(
      'x',
      this.props().maxX,
      this.minX.value,
      this.tickCountX,
      Boolean(this.props().stackedY),
      'y'
    )
  })

  /** Minimum Y-axis scale bound / Минимальная граница шкалы по оси Y */
  readonly minY = computed<number>(() => {
    return this.resolveMinBound('y', this.props().minY)
  })

  /** Maximum Y-axis scale bound / Максимальная граница шкалы по оси Y */
  readonly maxY = computed<number>(() => {
    return this.resolveMaxBound(
      'y',
      this.props().maxY,
      this.minY.value,
      this.tickCountY,
      Boolean(this.props().stackedX),
      'x'
    )
  })

  /** Locale-aware auto-generated ticks along X axis / Автоматические локализованные деления по оси X */
  readonly tickListX = computedByLanguage<ChartTickItem[], ChartTickItem[]>(
    () => this.buildTickList(
      'x',
      this.tickCountX,
      this.minX.value,
      this.maxX.value,
      this.paddingX,
      this.paddingTop,
      this.tickRounding
    ),
    []
  )

  /** Locale-aware auto-generated ticks along Y axis / Автоматические локализованные деления по оси Y */
  readonly tickListY = computedByLanguage<ChartTickItem[], ChartTickItem[]>(
    () => this.buildTickList(
      'y',
      this.tickCountY,
      this.minY.value,
      this.maxY.value,
      this.paddingY,
      this.paddingTop,
      this.tickRounding
    ),
    []
  )

  /**
   * Active primary axis direction.
   *
   * Активное основное направление оси.
   * @returns axis direction / направление оси
   */
  get direction(): ChartAxisDirection {
    return this.props().direction ?? this.options.defaultDirection ?? 'x'
  }

  /**
   * Effective positive scaling resolution.
   *
   * Эффективный положительный множитель разрешения.
   * @returns positive finite resolution / положительный конечный множитель разрешения
   */
  get resolution(): number {
    return ChartMath.sanitizeResolution(this.props().resolution, this.options.defaultResolution ?? 1)
  }

  /**
   * Canvas width in SVG viewBox units.
   *
   * Ширина области графика в единицах SVG viewBox.
   * @returns viewBox width / ширина viewBox
   */
  get width(): number {
    const rawWidth = this.options.getRawWidth?.() ?? this.props().width ?? 0

    return Number.isFinite(rawWidth) && rawWidth > 0
      ? rawWidth / this.resolution
      : 0
  }

  /**
   * Canvas height in SVG viewBox units.
   *
   * Высота области графика в единицах SVG viewBox.
   * @returns viewBox height / высота viewBox
   */
  get height(): number {
    const rawHeight = this.options.getRawHeight?.() ?? this.props().height ?? 0

    return Number.isFinite(rawHeight) && rawHeight > 0
      ? rawHeight / this.resolution
      : 0
  }

  /**
   * SVG viewBox attribute string.
   *
   * Строка атрибута SVG viewBox.
   * @returns SVG viewBox string / строка SVG viewBox
   */
  get viewBox(): string {
    return `0 0 ${this.width} ${this.height}`
  }

  /**
   * Horizontal padding percentage per side.
   *
   * Горизонтальный отступ в процентах на каждую сторону.
   * @returns horizontal padding percentage / горизонтальный отступ в процентах
   */
  get paddingX(): number {
    return this.props().paddingX ?? this.options.defaultPaddingX ?? 0
  }

  /**
   * Extra top padding percentage.
   *
   * Дополнительный верхний отступ в процентах.
   * @returns top padding percentage / верхний отступ в процентах
   */
  get paddingTop(): number {
    return this.props().paddingTop ?? this.options.defaultPaddingTop ?? 0
  }

  /**
   * Total vertical padding percentage including top padding.
   *
   * Общий вертикальный отступ в процентах с учётом верхнего.
   * @returns vertical padding percentage / вертикальный отступ в процентах
   */
  get paddingY(): number {
    return (this.props().paddingY ?? this.options.defaultPaddingY ?? 0) + this.paddingTop
  }

  /**
   * Combined horizontal padding percentage string.
   *
   * Строка суммарного горизонтального отступа.
   * @returns horizontal padding percentage string / строка горизонтального отступа
   */
  get paddingSizeX(): `${number}%` {
    return `${this.paddingX * 2}%`
  }

  /**
   * Combined vertical padding percentage string.
   *
   * Строка суммарного вертикального отступа.
   * @returns vertical padding percentage string / строка вертикального отступа
   */
  get paddingSizeY(): `${number}%` {
    const basePaddingY = this.props().paddingY ?? this.options.defaultPaddingY ?? 0

    return `${this.paddingY + basePaddingY}%`
  }

  /**
   * Number of tick intervals along X axis.
   *
   * Количество интервалов делений по оси X.
   * @returns X tick interval count / количество интервалов по оси X
   */
  get tickCountX(): number {
    const count = this.props().tickCountX ?? this.options.defaultTickCountX ?? 0

    return typeof count === 'number' && Number.isFinite(count) && count > 1
      ? Math.floor(count) - 1
      : 0
  }

  /**
   * Number of tick intervals along Y axis.
   *
   * Количество интервалов делений по оси Y.
   * @returns Y tick interval count / количество интервалов по оси Y
   */
  get tickCountY(): number {
    const count = this.props().tickCountY ?? this.options.defaultTickCountY ?? 0

    return typeof count === 'number' && Number.isFinite(count) && count > 1
      ? Math.floor(count) - 1
      : 0
  }

  /**
   * Effective rounding step for formatted axis tick values (`0` disables rounding).
   *
   * Эффективный шаг округления отформатированных подписей делений оси (`0` отключает округление).
   * @returns non-negative finite rounding step / неотрицательный конечный шаг округления
   */
  get tickRounding(): number {
    const value = this.props().tickRounding ?? this.options.defaultTickRounding ?? 0.1

    return isNumber(value) && Number.isFinite(value) && value >= 0
      ? value
      : 0.1
  }

  /**
   * Minimum bound along the primary value axis.
   *
   * Минимальная граница по основной оси значений.
   * @returns minimum value-axis bound / минимальная граница по основной оси
   */
  get minByAxis(): number {
    return this.direction === 'x' ? this.minY.value : this.minX.value
  }

  /**
   * Maximum bound along the primary value axis.
   *
   * Максимальная граница по основной оси значений.
   * @returns maximum value-axis bound / максимальная граница по основной оси
   */
  get maxByAxis(): number {
    return this.direction === 'x' ? this.maxY.value : this.maxX.value
  }

  /**
   * Percentage step per unit along X axis.
   *
   * Процентный шаг на единицу по оси X.
   * @returns X percentage step / процентный шаг по оси X
   */
  get stepX(): number {
    return ChartMath.getPaddingFactor(this.paddingX)
      * getStepPercent(this.minX.value, this.maxX.value)
  }

  /**
   * Percentage step per unit along Y axis.
   *
   * Процентный шаг на единицу по оси Y.
   * @returns Y percentage step / процентный шаг по оси Y
   */
  get stepY(): number {
    return ChartMath.getPaddingFactor(this.paddingY)
      * getStepPercent(this.minY.value, this.maxY.value)
  }

  /**
   * Checks whether cumulative stacking mode is active for the primary axis.
   *
   * Проверяет, активен ли накопительный режим для основной оси.
   * @returns true if cumulative stacking mode is active / true, если накопительный режим активен
   */
  isStacked(): boolean {
    const properties = this.props()

    return Boolean(this.direction === 'x' ? properties.stackedX : properties.stackedY)
  }

  /**
   * Computes percentage position along the X axis for a raw numeric value.
   *
   * Вычисляет процентную позицию по оси X для исходного числового значения.
   * @param value raw X value / исходное значение X
   * @returns percentage along X axis / процент по оси X
   */
  getPercentX(value: number): number {
    if (this.minX.value === this.maxX.value) {
      return 50
    }

    return Math.round((this.paddingX + this.stepX * (value - this.minX.value)) * 1e6) / 1e6
  }

  /**
   * Computes percentage position along the Y axis for a raw numeric value.
   *
   * Вычисляет процентную позицию по оси Y для исходного числового значения.
   * @param value raw Y value / исходное значение Y
   * @returns percentage along Y axis / процент по оси Y
   */
  getPercentY(value: number): number {
    if (this.minY.value === this.maxY.value) {
      return 50
    }

    return Math.round((100 - ((this.paddingY - this.paddingTop) + this.stepY * (value - this.minY.value))) * 1e6) / 1e6
  }

  /**
   * Converts an X percentage into SVG viewBox units.
   *
   * Преобразует процент по оси X в единицы SVG viewBox.
   * @param percentX X percentage / процент по оси X
   * @returns SVG X coordinate / координата X в SVG
   */
  getValueX(percentX: number): number {
    return (percentX / 100) * this.width
  }

  /**
   * Converts a Y percentage into SVG viewBox units.
   *
   * Преобразует процент по оси Y в единицы SVG viewBox.
   * @param percentY Y percentage / процент по оси Y
   * @returns SVG Y coordinate / координата Y в SVG
   */
  getValueY(percentY: number): number {
    return (percentY / 100) * this.height
  }

  /**
   * Transforms a single raw point into full coordinate metadata.
   *
   * Преобразует одну исходную точку в полные метаданные координат.
   * @param item raw input point / исходная точка данных
   * @returns transformed coordinate item / преобразованная точка координат
   */
  toCoordinateItem<T extends ChartCoordinateInput>(item: T): ChartCoordinateItem<T> {
    return this.convertCoordinateItem(item, new GeoIntl())
  }

  /**
   * Transforms a list of raw points into coordinate metadata items.
   *
   * Преобразует список исходных точек в массив метаданных координат.
   * @param list raw input point list / исходный список точек
   * @returns transformed coordinate list / массив преобразованных точек координат
   */
  toCoordinates<T extends ChartCoordinateInput>(list: readonly T[]): ChartCoordinateList<T> {
    if (list.length === 0) {
      return []
    }

    const intl = new GeoIntl()

    return forEach(list as T[], item => this.convertCoordinateItem(item, intl))
  }

  /**
   * Converts a single raw point using a shared GeoIntl formatter instance.
   *
   * Преобразует одну исходную точку с использованием общего экземпляра форматтера GeoIntl.
   * @param item raw input point / исходная точка данных
   * @param intl shared GeoIntl formatter instance / общий экземпляр форматтера GeoIntl
   * @returns transformed coordinate item / преобразованная точка координат
   */
  protected convertCoordinateItem<T extends ChartCoordinateInput>(
    item: T,
    intl: GeoIntl
  ): ChartCoordinateItem<T> {
    const isAxisX = this.direction === 'x'
    const isNull = ChartMath.isDataPointNull(item)
    const hasCandlestick = isNumber(item.open) && Number.isFinite(item.open)
      && isNumber(item.close) && Number.isFinite(item.close)
    const hasBoxplot = isNumber(item.q1) && Number.isFinite(item.q1)
      && isNumber(item.median) && Number.isFinite(item.median)
      && isNumber(item.q3) && Number.isFinite(item.q3)

    let dataX = ChartMath.getMinMax(item.x)
    let dataY = ChartMath.getMinMax(item.y)
    let semanticLabel: string | undefined

    if (hasCandlestick) {
      const openValue = item.open as number
      const closeValue = item.close as number
      const lowValue = isNumber(item.low) && Number.isFinite(item.low)
        ? item.low
        : Math.min(openValue, closeValue)
      const highValue = isNumber(item.high) && Number.isFinite(item.high)
        ? item.high
        : Math.max(openValue, closeValue)
      const candleRange: ChartMinMax = {
        isMinMax: lowValue !== highValue,
        min: lowValue,
        max: closeValue
      }

      if (isAxisX && ChartMath.isNullValue(item.y)) {
        dataY = candleRange
      } else if (!isAxisX && ChartMath.isNullValue(item.x)) {
        dataX = candleRange
      }

      semanticLabel = `${intl.number(openValue)} → ${intl.number(closeValue)}`
    } else if (hasBoxplot) {
      const medianValue = item.median as number
      const minValue = isNumber(item.min) && Number.isFinite(item.min)
        ? item.min
        : (item.q1 as number)
      const maxValue = isNumber(item.max) && Number.isFinite(item.max)
        ? item.max
        : (item.q3 as number)
      const boxRange: ChartMinMax = {
        isMinMax: minValue !== maxValue,
        min: minValue,
        max: medianValue
      }

      if (isAxisX && ChartMath.isNullValue(item.y)) {
        dataY = boxRange
      } else if (!isAxisX && ChartMath.isNullValue(item.x)) {
        dataX = boxRange
      }

      semanticLabel = `${intl.number(minValue)} / ${intl.number(medianValue)} / ${intl.number(maxValue)}`
    } else if (isNumber(item.value) && Number.isFinite(item.value)) {
      semanticLabel = intl.number(item.value)
    }

    const percentNumberX = this.getPercentX(dataX.max)
    const percentNumberY = this.getPercentY(dataY.max)
    const percentNumberMinX = this.getPercentX(dataX.min)
    const percentNumberMinY = this.getPercentY(dataY.min)

    const valueX = this.getValueX(percentNumberX)
    const valueY = this.getValueY(percentNumberY)
    const valueMinX = this.getValueX(percentNumberMinX)
    const valueMinY = this.getValueY(percentNumberMinY)

    const labelX = this.formatRangeLabel(intl, dataX)
    const labelY = this.formatRangeLabel(intl, dataY)

    return {
      ...item,
      isNull,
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
        : (semanticLabel ?? (isAxisX ? labelY : labelX))
    }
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
   * @param tickRounding rounding step for formatted tick labels (default 0.1; 0 disables rounding) / шаг округления подписей делений (по умолчанию 0.1; 0 отключает округление)
   * @returns generated tick list / список сгенерированных делений
   */
  protected buildTickList(
    axis: ChartAxisDirection,
    lineCount: number,
    minValue: number,
    maxValue: number,
    padding: number,
    paddingTop: number,
    tickRounding: number = 0.1
  ): ChartTickItem[] {
    if (lineCount <= 0) {
      return []
    }

    const intl = new GeoIntl()
    const ticks: ChartTickItem[] = []
    const stepPercent = ChartMath.getPaddingFactor(padding) * getStepPercent(0, lineCount)
    const stepValue = (maxValue - minValue) / lineCount
    const maximumFractionDigits = ChartMath.getFractionDigits(tickRounding)

    for (let index = 0; index <= lineCount; index++) {
      const numericValue = minValue + stepValue * index
      const roundedValue = ChartMath.roundByStep(numericValue, tickRounding)
      const label = maximumFractionDigits !== undefined
        ? intl.number(roundedValue, { maximumFractionDigits })
        : intl.number(roundedValue)
      const rawPercent = axis === 'x'
        ? padding + stepPercent * index
        : 100 - ((padding - paddingTop) + stepPercent * index)

      ticks.push({
        label,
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

    const gridBound = this.findGridBound(axis, 'min', this.props().gridLines)
    const seriesList = this.options.getSeriesList?.() ?? []
    const seriesMinimum = ChartMath.getMinValueBySeries(axis, seriesList)

    if (gridBound !== undefined && seriesMinimum !== undefined) {
      return ChartMath.getRoundStep(Math.min(gridBound, seriesMinimum), true)
    }

    if (gridBound !== undefined) {
      return ChartMath.getRoundStep(gridBound, true)
    }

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

    const gridBound = this.findGridBound(axis, 'max', this.props().gridLines)
    const seriesList = this.options.getSeriesList?.() ?? []
    const rawMaximum = isCumulative
      ? ChartMath.getSumMaxValueBySeries(keyAxis, axis, seriesList)
      : ChartMath.getMaxValueBySeries(axis, seriesList)

    if (gridBound !== undefined && (rawMaximum === undefined || gridBound >= rawMaximum)) {
      return ChartMath.getRoundStep(gridBound)
    }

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
   * @param gridLines custom grid line list / список пользовательских линий сетки
   * @returns found bound or undefined / найденная граница или undefined
   */
  protected findGridBound(
    axis: ChartAxisDirection,
    mode: 'min' | 'max',
    gridLines?: ChartGridLineList
  ): number | undefined {
    if (!gridLines || gridLines.length === 0) {
      return undefined
    }

    let bound: number | undefined

    for (const line of gridLines) {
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
