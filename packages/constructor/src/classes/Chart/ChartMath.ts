import { forEach, isArray, isNumber, roundDecimal } from '@dxtmisha/functional-basic'

import type {
  ChartAxisDirection,
  ChartDataList,
  ChartDataPoint,
  ChartGridLineItem,
  ChartGridLineList,
  ChartMinMax,
  ChartPoint2D,
  ChartSeriesItem,
  ChartSeriesList,
  ChartSeriesType,
  ChartValue,
  ChartVisibilityMode
} from '../../types/chartTypes'

/**
 * Pure static mathematical and normalization helpers for chart calculations.
 *
 * Чистые статические математические и нормализующие вспомогательные функции для расчётов графиков.
 */
export class ChartMath {
  /**
   * Checks whether an item at `index` should be visible for the given visibility mode.
   *
   * Проверяет, должен ли элемент с индексом `index` быть видимым в заданном режиме отображения.
   * @param index item index / индекс элемента
   * @param length total item count / общее число элементов
   * @param visibilityMode visibility mode / режим отображения
   * @returns true if item should be visible / true, если элемент должен быть видимым
   */
  static isIndexVisible(
    index: number,
    length: number,
    visibilityMode: ChartVisibilityMode
  ): boolean {
    if (length <= 0 || index < 0 || index >= length) {
      return false
    }

    switch (visibilityMode) {
      case 'all':
        return true
      case 'edge':
        return index === 0 || index === length - 1
      case 'start':
        return index === 0
      case 'end':
        return index === length - 1
      case 'none':
      default:
        return false
    }
  }

  /**
   * Checks whether a data point represents a missing/null gap across standard, OHLC, boxplot, and waterfall formats.
   *
   * Проверяет, является ли точка данных пропуском (null) с учётом стандартного, OHLC, boxplot и waterfall форматов.
   * @param point raw data point / исходная точка данных
   * @returns true if point has no valid renderable coordinates / true, если точка не содержит валидных координат
   */
  static isDataPointNull(point: Partial<ChartDataPoint>): boolean {
    const hasCandlestick = isNumber(point.open) && Number.isFinite(point.open)
      && isNumber(point.close) && Number.isFinite(point.close)
    const hasBoxplot = isNumber(point.q1) && Number.isFinite(point.q1)
      && isNumber(point.median) && Number.isFinite(point.median)
      && isNumber(point.q3) && Number.isFinite(point.q3)

    if (hasCandlestick || hasBoxplot || point.isTotal) {
      return ChartMath.isNullValue(point.x) && ChartMath.isNullValue(point.y)
    }

    return ChartMath.isNullValue(point.x) || ChartMath.isNullValue(point.y)
  }

  /**
   * Checks whether a raw chart coordinate value represents a missing/null gap.
   *
   * Проверяет, является ли исходное значение координаты пропуском (null/undefined/неконечным).
   * @param value raw scalar, tuple, or null value / исходное значение, диапазон или null
   * @returns true if value is null, undefined, or non-finite / true при пропуске значения
   */
  static isNullValue(value?: ChartValue | null): boolean {
    if (value === null || value === undefined) {
      return true
    }

    if (isArray(value)) {
      return !((typeof value[0] === 'number' && Number.isFinite(value[0]))
        || (typeof value[1] === 'number' && Number.isFinite(value[1])))
    }

    return typeof value !== 'number' || !Number.isFinite(value)
  }

  /**
   * Checks whether raw input data is a list of series objects rather than raw data points.
   *
   * Проверяет, является ли входной массив списком объектов серий, а не сырыми точками данных.
   * @param data chart data points or series list / точки данных или список серий графика
   * @returns true if data represents ChartSeriesList / true, если данные являются списком серий ChartSeriesList
   */
  static isSeriesList(
    data?: ChartDataList | ChartSeriesList
  ): data is ChartSeriesList {
    return Boolean(
      isArray(data)
      && data.length > 0
      && typeof data[0] === 'object'
      && data[0] !== null
      && 'data' in data[0]
    )
  }

  /**
   * Checks whether a custom grid line should be rendered.
   *
   * Проверяет, должна ли отображаться пользовательская линия сетки.
   * @param item grid line item / элемент линии сетки
   * @param forceShow force display regardless of item.line / принудительно показывать независимо от item.line
   * @returns true if line should be shown / true, если линию нужно показать
   */
  static isShowGridLine(
    item: ChartGridLineItem,
    forceShow: boolean = false
  ): boolean {
    return forceShow || (item.line ?? true)
  }

  /**
   * Calculates cubic Bezier control points between a previous and current point.
   *
   * Вычисляет контрольные точки кубической кривой Безье между предыдущей и текущей точкой.
   * @param point current point / текущая точка
   * @param pointPrevious previous point / предыдущая точка
   * @returns first and second control points / первая и вторая контрольные точки
   */
  static getControlPoints(
    point: ChartPoint2D,
    pointPrevious: ChartPoint2D
  ): {
    /** Control point near previous point / Контрольная точка рядом с предыдущей точкой */
    pointFirst: ChartPoint2D
    /** Control point near current point / Контрольная точка рядом с текущей точкой */
    pointSecond: ChartPoint2D
  } {
    const middleX = pointPrevious.x + (point.x - pointPrevious.x) / 2

    return {
      pointFirst: {
        x: middleX,
        y: pointPrevious.y
      },
      pointSecond: {
        x: middleX,
        y: point.y
      }
    }
  }

  /**
   * Returns the maximum number of decimal fraction digits implied by a rounding step.
   * Returns `undefined` when rounding is disabled (`step <= 0` or non-finite).
   *
   * Возвращает максимальное количество знаков после запятой для шага округления.
   * Возвращает `undefined`, если округление отключено (`step <= 0` или неконечное значение).
   * @param step rounding step / шаг округления
   * @returns fraction digit count clamped to [0..15] or undefined / число знаков после запятой в [0..15] или undefined
   */
  static getFractionDigits(step: number): number | undefined {
    if (!Number.isFinite(step) || step <= 0) {
      return undefined
    }

    if (Number.isInteger(step)) {
      return 0
    }

    const text = step.toString().toLowerCase()
    const [mantissa = '', exponentPart] = text.split('e')
    const fractionLength = mantissa.split('.')[1]?.length ?? 0
    const exponent = exponentPart ? Number(exponentPart) : 0

    return Math.min(15, Math.max(0, fractionLength - exponent))
  }

  /**
   * Filters custom grid lines that contain a valid finite X coordinate.
   *
   * Фильтрует пользовательские линии сетки, содержащие корректную конечную координату X.
   * @param list custom grid line list / список пользовательских линий сетки
   * @param forceShow force inclusion even when item.line is false / принудительно включать даже при item.line = false
   * @returns filtered X grid lines / отфильтрованные линии сетки по оси X
   */
  static getGridLinesX(
    list?: ChartGridLineList,
    forceShow: boolean = false
  ): ChartGridLineItem[] {
    if (!list) {
      return []
    }

    return list.filter(
      item =>
        typeof item.x === 'number'
        && Number.isFinite(item.x)
        && ChartMath.isShowGridLine(item, forceShow)
    )
  }

  /**
   * Filters custom grid lines that contain a valid finite Y coordinate.
   *
   * Фильтрует пользовательские линии сетки, содержащие корректную конечную координату Y.
   * @param list custom grid line list / список пользовательских линий сетки
   * @param forceShow force inclusion even when item.line is false / принудительно включать даже при item.line = false
   * @returns filtered Y grid lines / отфильтрованные линии сетки по оси Y
   */
  static getGridLinesY(
    list?: ChartGridLineList,
    forceShow: boolean = false
  ): ChartGridLineItem[] {
    if (!list) {
      return []
    }

    return list.filter(
      item =>
        typeof item.y === 'number'
        && Number.isFinite(item.y)
        && ChartMath.isShowGridLine(item, forceShow)
    )
  }

  /**
   * Returns the maximum finite numeric value along the given axis in a data point list.
   *
   * Возвращает максимальное конечное числовое значение по указанной оси в списке точек данных.
   * @param axis target axis / целевая ось
   * @param data data point list / список точек данных
   * @returns maximum numeric value or undefined if no finite values exist / максимальное число или undefined, если конечных значений нет
   */
  static getMaxValueByList(
    axis: ChartAxisDirection,
    data: ChartDataList
  ): number | undefined {
    const numbers = ChartMath.extractFiniteValues(axis, data)

    if (numbers.length === 0) {
      return undefined
    }

    let maximum = numbers[0]

    for (let index = 1; index < numbers.length; index++) {
      if (numbers[index] > maximum) {
        maximum = numbers[index]
      }
    }

    return maximum
  }

  /**
   * Returns the maximum finite numeric value along the given axis across all series.
   *
   * Возвращает максимальное конечное числовое значение по указанной оси среди всех серий.
   * @param axis target axis / целевая ось
   * @param seriesList list of chart series / список серий графика
   * @returns maximum numeric value or undefined if empty / максимальное число или undefined, если данных нет
   */
  static getMaxValueBySeries(
    axis: ChartAxisDirection,
    seriesList: ChartSeriesList
  ): number | undefined {
    let maximum: number | undefined

    forEach(seriesList, (series) => {
      const seriesValues = ChartMath.extractSeriesAxisValues(axis, series)

      for (const numericValue of seriesValues) {
        if (maximum === undefined || numericValue > maximum) {
          maximum = numericValue
        }
      }
    })

    return maximum
  }

  /**
   * Normalizes a scalar value or [min, max] range tuple into a ChartMinMax object.
   *
   * Нормализует скалярное значение или диапазон [min, max] в объект ChartMinMax.
   * @param value scalar number or range tuple / скалярное число или кортеж диапазона
   * @returns normalized min/max structure / нормализованная структура min/max
   */
  static getMinMax(value?: ChartValue | null): ChartMinMax {
    if (isArray(value)) {
      const first = typeof value[0] === 'number' && Number.isFinite(value[0]) ? value[0] : 0
      const second = typeof value[1] === 'number' && Number.isFinite(value[1]) ? value[1] : first

      return {
        isMinMax: first !== second,
        min: first,
        max: second
      }
    }

    if (typeof value === 'number' && Number.isFinite(value)) {
      return {
        isMinMax: false,
        min: value,
        max: value
      }
    }

    return {
      isMinMax: false,
      min: 0,
      max: 0
    }
  }

  /**
   * Returns the minimum finite numeric value along the given axis in a data point list.
   *
   * Возвращает минимальное конечное числовое значение по указанной оси в списке точек данных.
   * @param axis target axis / целевая ось
   * @param data data point list / список точек данных
   * @returns minimum numeric value or undefined if no finite values exist / минимальное число или undefined, если конечных значений нет
   */
  static getMinValueByList(
    axis: ChartAxisDirection,
    data: ChartDataList
  ): number | undefined {
    const numbers = ChartMath.extractFiniteValues(axis, data)

    if (numbers.length === 0) {
      return undefined
    }

    let minimum = numbers[0]

    for (let index = 1; index < numbers.length; index++) {
      if (numbers[index] < minimum) {
        minimum = numbers[index]
      }
    }

    return minimum
  }

  /**
   * Returns the minimum finite numeric value along the given axis across all series.
   *
   * Возвращает минимальное конечное числовое значение по указанной оси среди всех серий.
   * @param axis target axis / целевая ось
   * @param seriesList list of chart series / список серий графика
   * @returns minimum numeric value or undefined if empty / минимальное число или undefined, если данных нет
   */
  static getMinValueBySeries(
    axis: ChartAxisDirection,
    seriesList: ChartSeriesList
  ): number | undefined {
    let minimum: number | undefined

    forEach(seriesList, (series) => {
      const seriesValues = ChartMath.extractSeriesAxisValues(axis, series)

      for (const numericValue of seriesValues) {
        if (minimum === undefined || numericValue < minimum) {
          minimum = numericValue
        }
      }
    })

    return minimum
  }

  /**
   * Computes the inner percentage scaling factor accounting for symmetric side paddings.
   *
   * Вычисляет коэффициент внутреннего масштабирования с учётом симметричных боковых отступов.
   * @param padding padding percentage per side / отступ в процентах на сторону
   * @returns inner scaling factor in [0..1] / коэффициент масштабирования
   */
  static getPaddingFactor(padding: number): number {
    if (!Number.isFinite(padding)) {
      return 1
    }

    return Math.max(0, (100 - padding * 2) / 100)
  }

  /**
   * Rounds a numeric value to a clean step boundary, handling zero, negative, fractional, and non-finite inputs safely.
   *
   * Округляет числовое значение до удобного шага, безопасно обрабатывая ноль, отрицательные, дробные и неконечные значения.
   * @param value numeric value to round / числовое значение для округления
   * @param roundDown whether to round downward (floor) instead of upward (ceil) / округлять ли вниз (floor) вместо вверх (ceil)
   * @returns rounded finite number / округлённое конечное число
   */
  static getRoundStep(
    value: number,
    roundDown: boolean = false
  ): number {
    if (!Number.isFinite(value) || value === 0) {
      return 0
    }

    const absolute = Math.abs(value)
    const magnitude = 10 ** (Math.floor(Math.log10(absolute)) - 1)

    if (!Number.isFinite(magnitude) || magnitude === 0) {
      return value
    }

    const scaled = roundDown
      ? Math.floor(value / magnitude)
      : Math.ceil(value / magnitude)
    const rounded = Number((scaled * magnitude).toPrecision(12))

    return rounded === 0 ? 0 : rounded
  }

  /**
   * Returns a rounded step size for dividing a numeric range into equal segments.
   *
   * Возвращает округлённый размер одного шага для разбиения диапазона на равные сегменты.
   * @param range total numeric range / полный числовой диапазон
   * @param segments number of segments / количество сегментов
   * @returns rounded step size / округлённый размер шага
   */
  static getRoundValue(
    range: number,
    segments: number
  ): number {
    if (!Number.isFinite(range) || !Number.isFinite(segments) || segments <= 0) {
      return 0
    }

    return ChartMath.getRoundStep(range / segments)
  }

  /**
   * Calculates the maximum cumulative sum along the value axis grouped by category axis coordinates.
   *
   * Вычисляет максимальную накопительную сумму по оси значений, сгруппированную по координатам оси категорий.
   * @param keyAxis category axis used for grouping / ось категорий для группировки
   * @param valueAxis value axis being summed / суммируемая ось значений
   * @param seriesList list of chart series / список серий графика
   * @returns maximum cumulative sum or undefined if no points exist / максимальная сумма или undefined, если точек нет
   */
  static getSumMaxValueBySeries(
    keyAxis: ChartAxisDirection,
    valueAxis: ChartAxisDirection,
    seriesList: ChartSeriesList
  ): number | undefined {
    const totals = new Map<number, number>()

    forEach(seriesList, (series) => {
      series.data.forEach((point: ChartDataPoint) => {
        if (ChartMath.isNullValue(point[keyAxis]) || ChartMath.isNullValue(point[valueAxis])) {
          return
        }

        const keyValue = ChartMath.getMinMax(point[keyAxis]).max
        const dataValue = ChartMath.getMinMax(point[valueAxis]).max

        totals.set(keyValue, (totals.get(keyValue) ?? 0) + dataValue)
      })
    })

    let maximum: number | undefined

    for (const total of totals.values()) {
      if (maximum === undefined || total > maximum) {
        maximum = total
      }
    }

    return maximum
  }

  /**
   * Returns a unique VNode key by appending a numeric suffix when a collision occurs.
   *
   * Возвращает уникальный ключ VNode, добавляя числовой суффикс при совпадении ключей.
   * @param baseKey preferred base key / предпочтительный базовый ключ
   * @param usedKeys set of keys already emitted / набор уже использованных ключей
   * @returns unique key string / уникальная строка ключа
   */
  static getUniqueKey(
    baseKey: string,
    usedKeys: Set<string>
  ): string {
    if (!usedKeys.has(baseKey)) {
      usedKeys.add(baseKey)

      return baseKey
    }

    let duplicateIndex = 1
    let candidate = `${baseKey}-${duplicateIndex}`

    while (usedKeys.has(candidate)) {
      duplicateIndex++
      candidate = `${baseKey}-${duplicateIndex}`
    }

    usedKeys.add(candidate)

    return candidate
  }

  /**
   * Normalizes raw point list or series list input into a canonical ChartSeriesItem array.
   *
   * Нормализует сырой список точек или список серий в канонический массив ChartSeriesItem.
   * @param data raw data points or series list / сырые точки данных или список серий
   * @param fallbackType default series type when wrapping raw points / тип серии по умолчанию для обёртки сырых точек
   * @returns normalized series list / нормализованный список серий
   */
  static normalizeSeriesList(
    data?: ChartDataList | ChartSeriesList,
    fallbackType: ChartSeriesType = 'line'
  ): ChartSeriesItem[] {
    if (!data || data.length === 0) {
      return []
    }

    if (ChartMath.isSeriesList(data)) {
      return data.map(series => ({ ...series }))
    }

    return [
      {
        name: 'main',
        type: fallbackType,
        data
      }
    ]
  }

  /**
   * Rounds a numeric value to the nearest multiple of `step` using IEEE-754 drift-free decimal rounding.
   * Disables rounding when `step <= 0` or non-finite.
   *
   * Округляет числовое значение до ближайшего кратного `step` без погрешности IEEE-754.
   * Отключает округление при `step <= 0` или неконечном значении.
   * @param value numeric value to round / числовое значение для округления
   * @param step rounding step (default 0.1) / шаг округления (по умолчанию 0.1)
   * @returns rounded number / округлённое число
   */
  static roundByStep(
    value: number,
    step: number = 0.1
  ): number {
    if (!Number.isFinite(value)) {
      return value
    }

    if (!Number.isFinite(step) || step <= 0) {
      return value === 0 ? 0 : value
    }

    return roundDecimal(Math.round(value / step) * step, step)
  }

  /**
   * Sanitizes a chart resolution multiplier to ensure it is a strictly positive finite number.
   *
   * Нормализует множитель разрешения графика, гарантируя строго положительное конечное число.
   * @param resolution raw resolution input / исходный множитель разрешения
   * @param fallback default resolution value / значение по умолчанию
   * @returns positive finite resolution / положительный конечный множитель разрешения
   */
  static sanitizeResolution(
    resolution?: number,
    fallback: number = 1
  ): number {
    if (isNumber(resolution) && Number.isFinite(resolution) && resolution > 0) {
      return resolution
    }

    return fallback > 0 && Number.isFinite(fallback) ? fallback : 1
  }

  /**
   * Extracts all finite numeric values for an axis from a series, accounting for OHLC, boxplot, and waterfall accumulation.
   *
   * Извлекает все конечные числовые значения по оси для серии с учётом OHLC, boxplot и накопления waterfall.
   * @param axis target axis / целевая ось
   * @param series chart series item / элемент серии графика
   * @returns array of finite numbers / массив конечных чисел
   */
  protected static extractSeriesAxisValues(
    axis: ChartAxisDirection,
    series: ChartSeriesItem
  ): number[] {
    const valueAxis: ChartAxisDirection = series.direction === 'y' ? 'x' : 'y'
    const isValueAxis = axis === valueAxis

    if (series.type === 'waterfall' && isValueAxis) {
      const result: number[] = []
      let runningTotal = 0

      series.data.forEach((point) => {
        if (ChartMath.isDataPointNull(point)) {
          return
        }

        const rawAxisValue = point[axis]

        if (point.isTotal) {
          const totalValue = !ChartMath.isNullValue(rawAxisValue)
            ? ChartMath.getMinMax(rawAxisValue).max
            : runningTotal

          result.push(0, totalValue)
          runningTotal = totalValue
          return
        }

        const delta = ChartMath.getMinMax(rawAxisValue).max
        const nextTotal = runningTotal + delta

        result.push(runningTotal, nextTotal)
        runningTotal = nextTotal
      })

      return result
    }

    const result = ChartMath.extractFiniteValues(axis, series.data)

    if (isValueAxis) {
      series.data.forEach((point) => {
        const extraValues = [
          point.open,
          point.high,
          point.low,
          point.close,
          point.min,
          point.q1,
          point.median,
          point.q3,
          point.max,
          ...(point.outliers ?? [])
        ]

        for (const extra of extraValues) {
          if (typeof extra === 'number' && Number.isFinite(extra)) {
            result.push(extra)
          }
        }
      })
    }

    return result
  }

  /**
   * Extracts all finite numeric values for an axis from a list of data points, expanding [min, max] tuples.
   *
   * Извлекает все конечные числовые значения по оси из списка точек, разворачивая диапазоны [min, max].
   * @param axis target axis / целевая ось
   * @param data list of data points / список точек данных
   * @returns array of finite numbers / массив конечных чисел
   */
  protected static extractFiniteValues(
    axis: ChartAxisDirection,
    data: ChartDataList
  ): number[] {
    const result: number[] = []

    data.forEach((point) => {
      const value = point[axis]

      if (isArray(value)) {
        if (typeof value[0] === 'number' && Number.isFinite(value[0])) {
          result.push(value[0])
        }

        if (typeof value[1] === 'number' && Number.isFinite(value[1])) {
          result.push(value[1])
        }
      } else if (typeof value === 'number' && Number.isFinite(value)) {
        result.push(value)
      }
    })

    return result
  }
}
