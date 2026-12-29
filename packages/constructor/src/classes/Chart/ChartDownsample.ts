import { isArray, isNumber } from '@dxtmisha/functional-basic'

import type {
  ChartAxisDirection,
  ChartCoordinateInput,
  ChartDataList,
  ChartDataPoint,
  ChartSeriesItem,
  ChartSeriesType,
  ChartValue
} from '../../types/chartTypes'

/** Props subset accepted by ChartDownsample / Подмножество свойств, принимаемое ChartDownsample */
export type ChartDownsampleProps = {
  /** Maximum number of points per series after downsampling (values >= 2 enable LTTB/bucket compression) / Максимальное количество точек на серию после прореживания (значения >= 2 включают сжатие LTTB/корзинами) */
  maxPoints?: number
  /** Primary axis direction / Направление основной оси */
  direction?: ChartAxisDirection
}

/**
 * Lazy data downsampling engine implementing LTTB (Largest-Triangle-Three-Buckets) for scalar series,
 * Min–Max envelope bucketing for range bands, and OHLC aggregation for candlestick series.
 *
 * Ленивый движок прореживания данных с поддержкой алгоритма LTTB (Largest-Triangle-Three-Buckets)
 * для скалярных серий, Min–Max агрегации для диапазонов и OHLC-агрегации для японских свечей.
 */
export class ChartDownsample {
  /**
   * Checks whether downsampling is enabled by component props (`maxPoints >= 2`).
   * Used as `canCreate` predicate so ChartDownsample is never instantiated when unused.
   *
   * Проверяет, включено ли прореживание в свойствах компонента (`maxPoints >= 2`).
   * Используется как предикат `canCreate`, чтобы класс не создавался, пока проп не задан.
   * @param props component properties / свойства компонента
   * @returns true when a finite `maxPoints >= 2` is configured / true, если задано конечное `maxPoints >= 2`
   */
  static is(props?: Readonly<ChartDownsampleProps>): boolean {
    const limit = props?.maxPoints

    return isNumber(limit) && Number.isFinite(limit) && Math.floor(limit) >= 2
  }

  /**
   * Constructor for ChartDownsample.
   *
   * Конструктор для ChartDownsample.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props?: Readonly<ChartDownsampleProps>
  ) {}

  /**
   * Returns sanitized integer target point limit (`>= 2`), or `undefined` when disabled.
   *
   * Возвращает нормализованный целочисленный лимит точек (`>= 2`) или `undefined`, если отключено.
   * @param limitOverride optional explicit limit overriding props / необязательный явный лимит
   * @returns integer limit >= 2 or undefined / целочисленный лимит >= 2 или undefined
   */
  getLimit(limitOverride?: number): number | undefined {
    const rawLimit = limitOverride ?? this.props?.maxPoints

    if (!isNumber(rawLimit) || !Number.isFinite(rawLimit)) {
      return undefined
    }

    const floored = Math.floor(rawLimit)

    return floored >= 2 ? floored : undefined
  }

  /**
   * Downsamples every eligible series in a series list while preserving object references for series within the limit.
   *
   * Прореживает каждую подходящую серию в списке, сохраняя исходные ссылки для серий в пределах лимита.
   * @param seriesList normalized series list / нормализованный список серий
   * @param defaultDirection fallback primary axis direction / направление основной оси по умолчанию
   * @param limitOverride optional explicit target point count / необязательный явный лимит точек
   * @returns downsampled series list / прореженный список серий
   */
  downsampleSeriesList(
    seriesList: readonly ChartSeriesItem[],
    defaultDirection: ChartAxisDirection = 'x',
    limitOverride?: number
  ): ChartSeriesItem[] {
    const limit = this.getLimit(limitOverride)

    if (limit === undefined) {
      return [...seriesList]
    }

    return seriesList.map((series) => {
      if (series.data.length <= limit) {
        return series
      }

      const direction = series.direction ?? defaultDirection
      const compressed = this.downsampleData(
        series.data,
        series.type ?? 'line',
        direction,
        limit
      )

      if (compressed === series.data) {
        return series
      }

      return {
        ...series,
        data: compressed
      }
    })
  }

  /**
   * Downsamples a raw data point array using the strategy matching its series type.
   *
   * Прореживает массив исходных точек данных с помощью алгоритма, соответствующего типу серии.
   * @param data source data points / исходные точки данных
   * @param type series visualization type / тип серии
   * @param direction primary axis direction / направление основной оси
   * @param limitOverride optional explicit target point count / необязательный явный лимит точек
   * @returns downsampled data list (or original reference when untouched) / прореженный список точек
   */
  downsampleData<T extends ChartCoordinateInput>(
    data: readonly T[],
    type: ChartSeriesType = 'line',
    direction: ChartAxisDirection = 'x',
    limitOverride?: number
  ): readonly T[] {
    const limit = this.getLimit(limitOverride)

    if (limit === undefined || data.length <= limit) {
      return data
    }

    if (
      type === 'heatmap'
      || type === 'boxplot'
      || type === 'waterfall'
      || type === 'reference'
    ) {
      return data
    }

    if (type === 'candlestick') {
      return this.downsampleCandlestick(data as ChartDataList, limit) as unknown as readonly T[]
    }

    if (type === 'range') {
      return this.downsampleRange(data as ChartDataList, direction, limit) as unknown as readonly T[]
    }

    return this.downsampleScalarWithGaps(data, direction, limit)
  }

  /**
   * Downsamples a sparkline numeric point list using LTTB while preserving first and last values.
   *
   * Прореживает список точек спарклайна по алгоритму LTTB с сохранением первой и последней точек.
   * @param points normalized sparkline items containing finite `value` / нормализованные точки спарклайна с конечным `value`
   * @param limitOverride optional explicit target point count / необязательный явный лимит точек
   * @returns downsampled sparkline points / прореженные точки спарклайна
   */
  downsampleSparkline<T extends { value: number }>(
    points: readonly T[],
    limitOverride?: number
  ): readonly T[] {
    const limit = this.getLimit(limitOverride)

    if (limit === undefined || points.length <= limit) {
      return points
    }

    if (limit === 2) {
      return [points[0], points[points.length - 1]]
    }

    const sampled: T[] = [points[0]]
    const bucketSize = (points.length - 2) / (limit - 2)
    let previousSelectedIndex = 0

    for (let bucketIndex = 0; bucketIndex < limit - 2; bucketIndex++) {
      const rangeStart = Math.floor(bucketIndex * bucketSize) + 1
      const rangeEnd = Math.min(
        Math.floor((bucketIndex + 1) * bucketSize) + 1,
        points.length - 1
      )

      const nextRangeStart = rangeEnd
      const nextRangeEnd = Math.min(
        Math.floor((bucketIndex + 2) * bucketSize) + 1,
        points.length
      )

      let averageX = 0
      let averageY = 0
      const nextCount = Math.max(1, nextRangeEnd - nextRangeStart)

      for (let index = nextRangeStart; index < nextRangeEnd; index++) {
        averageX += index
        averageY += points[index].value
      }

      averageX /= nextCount
      averageY /= nextCount

      const previousX = previousSelectedIndex
      const previousY = points[previousSelectedIndex].value
      let maxArea = -1
      let chosenIndex = rangeStart

      for (let index = rangeStart; index < rangeEnd; index++) {
        const area = Math.abs(
          (previousX - averageX) * (points[index].value - previousY)
          - (previousX - index) * (averageY - previousY)
        )

        if (area > maxArea) {
          maxArea = area
          chosenIndex = index
        }
      }

      sampled.push(points[chosenIndex])
      previousSelectedIndex = chosenIndex
    }

    sampled.push(points[points.length - 1])

    return sampled
  }

  /**
   * Splits scalar series on null gaps and applies LTTB independently to each contiguous run.
   *
   * Разделяет скалярную серию по пропускам null и применяет LTTB к каждому непрерывному участку.
   * @param data source points / исходные точки
   * @param direction primary axis direction / направление основной оси
   * @param limit target total point count / целевое количество точек
   * @returns downsampled points preserving null gaps / прореженные точки с сохранением пропусков
   */
  protected downsampleScalarWithGaps<T extends ChartCoordinateInput>(
    data: readonly T[],
    direction: ChartAxisDirection,
    limit: number
  ): T[] {
    const segments: { isGap: boolean, items: T[] }[] = []
    let totalValid = 0

    for (const point of data) {
      const isGap = this.isPointNull(point, direction)

      if (isGap) {
        segments.push({ isGap: true, items: [point] })
        continue
      }

      totalValid += 1
      const lastSegment = segments[segments.length - 1]

      if (lastSegment && !lastSegment.isGap) {
        lastSegment.items.push(point)
      } else {
        segments.push({ isGap: false, items: [point] })
      }
    }

    if (segments.length === 1 && !segments[0].isGap) {
      return this.runLttbSegment(segments[0].items, direction, limit)
    }

    if (totalValid === 0) {
      return [...data]
    }

    const gapCount = segments.filter(segment => segment.isGap).length
    const availableBudget = Math.max(2, limit - gapCount)
    const result: T[] = []

    for (const segment of segments) {
      if (segment.isGap) {
        result.push(segment.items[0])
        continue
      }

      const proportionalLimit = Math.max(
        2,
        Math.round((segment.items.length / totalValid) * availableBudget)
      )

      if (segment.items.length <= proportionalLimit) {
        result.push(...segment.items)
      } else {
        result.push(...this.runLttbSegment(segment.items, direction, proportionalLimit))
      }
    }

    return result
  }

  /**
   * Executes Largest-Triangle-Three-Buckets (LTTB) on a contiguous non-null segment.
   *
   * Выполняет алгоритм Largest-Triangle-Three-Buckets (LTTB) на непрерывном участке без пропусков.
   * @param points contiguous non-null data points / непрерывный массив непустых точек
   * @param direction primary axis direction / направление основной оси
   * @param limit target point count (>= 2) / целевое количество точек (>= 2)
   * @returns downsampled segment preserving first and last points / прореженный участок
   */
  protected runLttbSegment<T extends ChartCoordinateInput>(
    points: readonly T[],
    direction: ChartAxisDirection,
    limit: number
  ): T[] {
    if (points.length <= limit) {
      return [...points]
    }

    if (limit === 2) {
      return [points[0], points[points.length - 1]]
    }

    const sampled: T[] = [points[0]]
    const bucketSize = (points.length - 2) / (limit - 2)
    let previousSelectedIndex = 0

    for (let bucketIndex = 0; bucketIndex < limit - 2; bucketIndex++) {
      const rangeStart = Math.floor(bucketIndex * bucketSize) + 1
      const rangeEnd = Math.min(
        Math.floor((bucketIndex + 1) * bucketSize) + 1,
        points.length - 1
      )

      const nextRangeStart = rangeEnd
      const nextRangeEnd = Math.min(
        Math.floor((bucketIndex + 2) * bucketSize) + 1,
        points.length
      )

      let averagePrimary = 0
      let averageValue = 0
      const nextCount = Math.max(1, nextRangeEnd - nextRangeStart)

      for (let index = nextRangeStart; index < nextRangeEnd; index++) {
        averagePrimary += this.getPrimaryCoordinate(points[index], direction, index)
        averageValue += this.getValueCoordinate(points[index], direction)
      }

      averagePrimary /= nextCount
      averageValue /= nextCount

      const previousPrimary = this.getPrimaryCoordinate(
        points[previousSelectedIndex],
        direction,
        previousSelectedIndex
      )
      const previousValue = this.getValueCoordinate(points[previousSelectedIndex], direction)
      let maxArea = -1
      let chosenIndex = rangeStart

      for (let index = rangeStart; index < rangeEnd; index++) {
        const candidatePrimary = this.getPrimaryCoordinate(points[index], direction, index)
        const candidateValue = this.getValueCoordinate(points[index], direction)
        const area = Math.abs(
          (previousPrimary - averagePrimary) * (candidateValue - previousValue)
          - (previousPrimary - candidatePrimary) * (averageValue - previousValue)
        )

        if (area > maxArea) {
          maxArea = area
          chosenIndex = index
        }
      }

      sampled.push(points[chosenIndex])
      previousSelectedIndex = chosenIndex
    }

    sampled.push(points[points.length - 1])

    return sampled
  }

  /**
   * Aggregates range band points into Min–Max envelope buckets while preserving null gaps.
   *
   * Агрегирует точки полосы диапазона по корзинам Min–Max с сохранением пропусков null.
   * @param data source range points / исходные точки диапазона
   * @param direction primary axis direction / направление основной оси
   * @param limit target point count / целевое количество точек
   * @returns envelope-aggregated range points / агрегированные точки диапазона
   */
  protected downsampleRange(
    data: ChartDataList,
    direction: ChartAxisDirection,
    limit: number
  ): ChartDataPoint[] {
    const segments: { isGap: boolean, items: ChartDataPoint[] }[] = []
    let totalValid = 0

    for (const point of data) {
      const isGap = this.isPointNull(point, direction)

      if (isGap) {
        segments.push({ isGap: true, items: [point] })
        continue
      }

      totalValid += 1
      const lastSegment = segments[segments.length - 1]

      if (lastSegment && !lastSegment.isGap) {
        lastSegment.items.push(point)
      } else {
        segments.push({ isGap: false, items: [point] })
      }
    }

    if (totalValid === 0) {
      return [...data]
    }

    const gapCount = segments.filter(segment => segment.isGap).length
    const availableBudget = Math.max(2, limit - gapCount)
    const result: ChartDataPoint[] = []

    for (const segment of segments) {
      if (segment.isGap) {
        result.push(segment.items[0])
        continue
      }

      const segmentLimit = Math.max(
        2,
        Math.round((segment.items.length / totalValid) * availableBudget)
      )

      if (segment.items.length <= segmentLimit) {
        result.push(...segment.items)
        continue
      }

      const bucketSize = segment.items.length / segmentLimit

      for (let bucketIndex = 0; bucketIndex < segmentLimit; bucketIndex++) {
        const start = Math.floor(bucketIndex * bucketSize)
        const end = Math.min(
          Math.max(start + 1, Math.floor((bucketIndex + 1) * bucketSize)),
          segment.items.length
        )
        const representative = segment.items[Math.floor((start + end - 1) / 2)]
        let bucketMin = Number.POSITIVE_INFINITY
        let bucketMax = Number.NEGATIVE_INFINITY

        for (let index = start; index < end; index++) {
          const bounds = this.extractValueBounds(segment.items[index], direction)

          if (bounds.low < bucketMin) {
            bucketMin = bounds.low
          }

          if (bounds.high > bucketMax) {
            bucketMax = bounds.high
          }
        }

        const aggregatedRange: readonly [number, number] = [bucketMin, bucketMax]

        result.push(
          direction === 'x'
            ? { ...representative, y: aggregatedRange }
            : { ...representative, x: aggregatedRange }
        )
      }
    }

    return result
  }

  /**
   * Aggregates OHLC candlestick points into composite candles (`open` of first, `max(high)`, `min(low)`, `close` of last).
   *
   * Агрегирует OHLC-свечи в составные свечи (`open` первой, `max(high)`, `min(low)`, `close` последней).
   * @param data source OHLC points / исходные точки OHLC
   * @param limit target candle count / целевое количество свечей
   * @returns aggregated OHLC points / агрегированные точки OHLC
   */
  protected downsampleCandlestick(
    data: ChartDataList,
    limit: number
  ): ChartDataPoint[] {
    const result: ChartDataPoint[] = []
    const bucketSize = data.length / limit

    for (let bucketIndex = 0; bucketIndex < limit; bucketIndex++) {
      const start = Math.floor(bucketIndex * bucketSize)
      const end = Math.min(
        Math.max(start + 1, Math.floor((bucketIndex + 1) * bucketSize)),
        data.length
      )
      const firstCandle = data[start]
      const lastCandle = data[end - 1]
      const open = firstCandle.open
      const close = lastCandle.close
      let high = Number.NEGATIVE_INFINITY
      let low = Number.POSITIVE_INFINITY

      for (let index = start; index < end; index++) {
        const candle = data[index]

        if (isNumber(candle.high) && candle.high > high) {
          high = candle.high
        }

        if (isNumber(candle.low) && candle.low < low) {
          low = candle.low
        }
      }

      result.push({
        ...firstCandle,
        open,
        high: Number.isFinite(high) ? high : firstCandle.high,
        low: Number.isFinite(low) ? low : firstCandle.low,
        close
      })
    }

    return result
  }

  /**
   * Checks whether a point represents a null gap along either axis.
   *
   * Проверяет, является ли точка пропуском (null) по одной из осей.
   * @param point data point / точка данных
   * @param direction primary axis direction / направление основной оси
   * @returns true if point is null / true, если точка является пропуском
   */
  protected isPointNull(
    point: ChartCoordinateInput,
    direction: ChartAxisDirection
  ): boolean {
    if (point.x === null || point.x === undefined) {
      return true
    }

    return direction === 'x' && (point.y === null || point.y === undefined)
  }

  /**
   * Extracts numeric primary category/time coordinate of a point.
   *
   * Извлекает числовую координату по основной оси (категории/времени).
   * @param point data point / точка данных
   * @param direction primary axis direction / направление основной оси
   * @param fallbackIndex fallback sequential index / запасной порядковый индекс
   * @returns numeric primary coordinate / числовая координата основной оси
   */
  protected getPrimaryCoordinate(
    point: ChartCoordinateInput,
    direction: ChartAxisDirection,
    fallbackIndex: number
  ): number {
    const raw = direction === 'x' ? point.x : point.y

    return this.toNumericValue(raw, fallbackIndex)
  }

  /**
   * Extracts numeric value-axis coordinate of a point.
   *
   * Извлекает числовую координату по оси значений.
   * @param point data point / точка данных
   * @param direction primary axis direction / направление основной оси
   * @returns numeric value coordinate / числовая координата оси значений
   */
  protected getValueCoordinate(
    point: ChartCoordinateInput,
    direction: ChartAxisDirection
  ): number {
    const raw = direction === 'x' ? point.y : point.x

    return this.toNumericValue(raw, 0)
  }

  /**
   * Extracts `[low, high]` bounds along the value axis for range aggregation.
   *
   * Извлекает границы `[low, high]` по оси значений для агрегации диапазона.
   * @param point range data point / точка данных диапазона
   * @param direction primary axis direction / направление основной оси
   * @returns lower and upper bounds / нижняя и верхняя границы
   */
  protected extractValueBounds(
    point: ChartDataPoint,
    direction: ChartAxisDirection
  ): { low: number, high: number } {
    const raw = direction === 'x' ? point.y : point.x

    if (isArray(raw)) {
      const first = this.resolveFiniteNumber(raw[0], 0)
      const second = this.resolveFiniteNumber(raw[1], first)

      return {
        low: Math.min(first, second),
        high: Math.max(first, second)
      }
    }

    const numeric = this.resolveFiniteNumber(raw, 0)

    return { low: numeric, high: numeric }
  }

  /**
   * Converts a ChartValue (scalar or range tuple) into a representative finite number.
   *
   * Преобразует ChartValue (скаляр или кортеж диапазона) в представительное конечное число.
   * @param value raw chart value / исходное значение
   * @param fallback fallback number when non-finite / запасное число
   * @returns finite numeric value / конечное числовое значение
   */
  protected toNumericValue(
    value: ChartValue | null | undefined,
    fallback: number
  ): number {
    if (isArray(value)) {
      const first = this.resolveFiniteNumber(value[0], fallback)
      const second = this.resolveFiniteNumber(value[1], first)

      return (first + second) / 2
    }

    return this.resolveFiniteNumber(value, fallback)
  }

  /**
   * Resolves an unknown numeric candidate to a finite JS number or fallback.
   *
   * Преобразует неизвестное числовое значение в конечное число JS или запасное значение.
   * @param candidate raw numeric candidate / исходное значение
   * @param fallback fallback number / запасное число
   * @returns finite number / конечное число
   */
  protected resolveFiniteNumber(
    candidate: unknown,
    fallback: number
  ): number {
    if (isNumber(candidate)) {
      const parsed = Number(candidate)

      if (Number.isFinite(parsed)) {
        return parsed
      }
    }

    return fallback
  }
}
