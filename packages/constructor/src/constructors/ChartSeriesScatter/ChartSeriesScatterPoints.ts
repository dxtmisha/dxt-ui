import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'
import { isNumber } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import type { ChartCoordinateList, ChartVisibilityMode } from '../../types/chartTypes'
import type { ChartSeriesScatterPointItem, ChartSeriesScatterTrendLine } from './basicTypes'
import type { ChartSeriesScatterProps } from './props'

/**
 * Checks whether a bubble weight participates in scaling.
 *
 * Проверяет, участвует ли вес пузырька в расчёте масштаба.
 * @param size raw weight / исходный вес
 * @returns whether the weight is finite and non-negative / конечный ли вес и неотрицательный ли он
 */
function isBubbleWeight(size?: number): size is number {
  return isNumber(size) && Number.isFinite(size) && size >= 0
}

/**
 * Computes scatter/bubble coordinates, normalized marker sizes, and focus state for ChartSeriesScatter.
 *
 * Вычисляет координаты, нормализованные размеры маркеров и состояние фокуса для ChartSeriesScatter.
 */
export class ChartSeriesScatterPoints {
  /**
   * Constructor for ChartSeriesScatterPoints.
   *
   * Конструктор для ChartSeriesScatterPoints.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesScatterProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Resolved coordinate list for the series / Вычисленный список координат серии */
  readonly coordinates = computedByLanguage<ChartCoordinateList, ChartCoordinateList>(
    () => {
      const context = this.context()

      if (this.props.data !== undefined) {
        return context.toCoordinates(this.props.data)
      }

      return context.getSeriesByName(this.props.name ?? 'scatter')
    },
    []
  )

  /** Computed scatter/bubble point descriptors / Вычисляемый список описаний точек/пузырьков */
  readonly items = computed<ChartSeriesScatterPointItem[]>(() => {
    const list = this.coordinates.value

    if (list.length === 0) {
      return []
    }

    const seriesName = this.props.name ?? 'scatter'
    const activeFocus = this.props.focusIndex ?? this.context().getFocusIndex(seriesName)
    const defaultSize = this.getDefaultPointSize()
    const minSize = this.getMinPointSize()
    const maxSize = Math.max(minSize, this.getMaxPointSize())

    let minWeight = Number.POSITIVE_INFINITY
    let maxWeight = 0

    for (const point of list) {
      const size = point.size

      if (!point.isNull && isBubbleWeight(size)) {
        minWeight = Math.min(minWeight, size)
        maxWeight = Math.max(maxWeight, size)
      }
    }

    const weightSpan = maxWeight - minWeight

    const result: ChartSeriesScatterPointItem[] = []

    list.forEach((point, index) => {
      if (
        point.isNull
        || point.percentNumberX < 0
        || point.percentNumberX > 100
        || point.percentNumberY < 0
        || point.percentNumberY > 100
      ) {
        return
      }

      let diameter = defaultSize

      if (isBubbleWeight(point.size)) {
        const ratio = weightSpan > 0
          ? (point.size - minWeight) / weightSpan
          : 0.5

        diameter = Math.round((minSize + ratio * (maxSize - minSize)) * 10) / 10
      }

      result.push({
        key: `${seriesName}-point-${index}`,
        percentX: point.percentX,
        percentY: point.percentY,
        sizePx: `${diameter}px`,
        isFocus: activeFocus === index,
        palette: point.palette
      })
    })

    return result
  })

  /** Computed OLS linear regression trend line endpoints in percentage coordinates / Вычисляемые конечные точки линии тренда (МНК) */
  readonly trendLine = computed<ChartSeriesScatterTrendLine | undefined>(() => {
    if (!this.props.showTrendLine) {
      return undefined
    }

    const valid = this.coordinates.value.filter(point => !point.isNull)

    if (valid.length < 2) {
      return undefined
    }

    const count = valid.length
    let sumX = 0
    let sumY = 0
    let minX = valid[0].pointX
    let maxX = valid[0].pointX

    for (const point of valid) {
      sumX += point.pointX
      sumY += point.pointY

      if (point.pointX < minX) {
        minX = point.pointX
      }

      if (point.pointX > maxX) {
        maxX = point.pointX
      }
    }

    const meanX = sumX / count
    const meanY = sumY / count
    let covariance = 0
    let variance = 0

    for (const point of valid) {
      const deltaX = point.pointX - meanX
      covariance += deltaX * (point.pointY - meanY)
      variance += deltaX * deltaX
    }

    if (variance <= 0) {
      return undefined
    }

    const slope = covariance / variance
    const intercept = meanY - slope * meanX
    const context = this.context()
    const startCoordinate = context.toCoordinateItem({ x: minX, y: slope * minX + intercept })
    const endCoordinate = context.toCoordinateItem({ x: maxX, y: slope * maxX + intercept })

    return {
      x1: startCoordinate.percentX,
      y1: startCoordinate.percentY,
      x2: endCoordinate.percentX,
      y2: endCoordinate.percentY
    }
  })

  /**
   * Resolves effective label visibility mode.
   *
   * Определяет итоговый режим отображения подписей значений.
   * @returns label visibility mode / режим отображения подписей
   */
  getLabelVisibility(): ChartVisibilityMode {
    return this.props.labelVisibility ?? this.context().getLabelVisibility() ?? 'none'
  }

  /**
   * Returns sanitized default marker diameter in pixels.
   *
   * Возвращает нормализованный диаметр маркера по умолчанию в пикселях.
   * @returns default diameter in pixels / диаметр по умолчанию в пикселях
   */
  protected getDefaultPointSize(): number {
    const size = this.props.pointSize

    return isNumber(size) && Number.isFinite(size) && size > 0 ? size : 10
  }

  /**
   * Returns sanitized minimum bubble diameter in pixels.
   *
   * Возвращает нормализованный минимальный диаметр пузырька в пикселях.
   * @returns minimum diameter in pixels / минимальный диаметр в пикселях
   */
  protected getMinPointSize(): number {
    const size = this.props.minPointSize

    return isNumber(size) && Number.isFinite(size) && size > 0 ? size : 10
  }

  /**
   * Returns sanitized maximum bubble diameter in pixels.
   *
   * Возвращает нормализованный максимальный диаметр пузырька в пикселях.
   * @returns maximum diameter in pixels / максимальный диаметр в пикселях
   */
  protected getMaxPointSize(): number {
    const size = this.props.maxPointSize

    return isNumber(size) && Number.isFinite(size) && size > 0 ? size : 32
  }
}
