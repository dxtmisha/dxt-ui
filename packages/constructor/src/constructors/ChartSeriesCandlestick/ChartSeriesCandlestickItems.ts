import { computedByLanguage } from '@dxtmisha/functional'
import { isNumber } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type {
  ChartSeriesCandlestickItem,
  ChartSeriesCandlestickStatus
} from './basicTypes'
import type { ChartSeriesCandlestickProps } from './props'

/**
 * Computes SVG wick lines and candle body rectangles for ChartSeriesCandlestick (OHLC).
 *
 * Вычисляет линии фитилей и прямоугольники тел свечей для ChartSeriesCandlestick (OHLC).
 */
export class ChartSeriesCandlestickItems {
  /**
   * Constructor for ChartSeriesCandlestickItems.
   *
   * Конструктор для ChartSeriesCandlestickItems.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesCandlestickProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Computed candlestick items / Вычисленные элементы японских свечей */
  readonly items = computedByLanguage<ChartSeriesCandlestickItem[], ChartSeriesCandlestickItem[]>(
    () => {
      const context = this.context()
      const points = this.props.data !== undefined
        ? context.toCoordinates(this.props.data, 'candlestick')
        : context.getSeriesByName(this.props.name ?? 'candlestick')

      if (points.length === 0) {
        return []
      }

      const width = context.getWidth()
      const height = context.getHeight()

      if (width <= 0 || height <= 0) {
        return []
      }

      const isDirectionX = context.getDirection() === 'x'
      const resolution = context.getResolution()
      const maxSize = (isNumber(this.props.maxSize) && this.props.maxSize > 0 ? this.props.maxSize : 18) / resolution
      const radius = Math.max(0, (this.props.borderRadius ?? 2) / resolution)
      const minThickness = Math.max(1 / resolution, 0.75)

      const validEntries = points
        .map((point, index) => ({ point, index }))
        .filter(({ point }) =>
          !point.isNull
          && isNumber(point.open)
          && Number.isFinite(point.open)
          && isNumber(point.close)
          && Number.isFinite(point.close))

      if (validEntries.length === 0) {
        return []
      }

      const categoryCoords = validEntries.map(({ point }) => isDirectionX ? point.valueX : point.valueY)
      const categoryStep = this.resolveStep(categoryCoords, isDirectionX ? width : height)
      const candleWidth = Math.max(2 / resolution, Math.min(categoryStep * 0.65, maxSize))
      const focusIndex = this.props.focusIndex ?? context.getFocusIndex(this.props.name ?? 'candlestick')
      const usedKeys = new Set<string>()
      const result: ChartSeriesCandlestickItem[] = []

      validEntries.forEach(({ point, index }) => {
        const openValue = point.open as number
        const closeValue = point.close as number
        const lowValue = isNumber(point.low) && Number.isFinite(point.low)
          ? point.low
          : Math.min(openValue, closeValue)
        const highValue = isNumber(point.high) && Number.isFinite(point.high)
          ? point.high
          : Math.max(openValue, closeValue)

        const openCoord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: openValue } : { x: openValue, y: point.pointY }
        )
        const closeCoord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: closeValue } : { x: closeValue, y: point.pointY }
        )
        const lowCoord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: lowValue } : { x: lowValue, y: point.pointY }
        )
        const highCoord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: highValue } : { x: highValue, y: point.pointY }
        )

        const status: ChartSeriesCandlestickStatus = closeValue > openValue
          ? 'positive'
          : closeValue < openValue
            ? 'negative'
            : 'neutral'

        const palette = point.palette
          ?? (status === 'positive'
            ? this.props.palettePositive
            : status === 'negative'
              ? this.props.paletteNegative
              : undefined)

        const key = ChartMath.getUniqueKey(`candle-${index}-${point.pointX}-${point.pointY}`, usedKeys)

        if (isDirectionX) {
          const topY = Math.min(openCoord.valueY, closeCoord.valueY)
          const bottomY = Math.max(openCoord.valueY, closeCoord.valueY)
          const bodyHeight = Math.max(minThickness, bottomY - topY)

          result.push({
            key,
            status,
            wickX1: point.valueX,
            wickY1: highCoord.valueY,
            wickX2: point.valueX,
            wickY2: lowCoord.valueY,
            bodyX: point.valueX - candleWidth / 2,
            bodyY: bottomY - topY < minThickness ? topY - minThickness / 2 : topY,
            bodyWidth: candleWidth,
            bodyHeight,
            radius: Math.min(radius, candleWidth / 2, bodyHeight / 2),
            isFocus: focusIndex === index,
            palette,
            valueByAxis: point.valueByAxis
          })
        } else {
          const leftX = Math.min(openCoord.valueX, closeCoord.valueX)
          const rightX = Math.max(openCoord.valueX, closeCoord.valueX)
          const bodyWidth = Math.max(minThickness, rightX - leftX)

          result.push({
            key,
            status,
            wickX1: lowCoord.valueX,
            wickY1: point.valueY,
            wickX2: highCoord.valueX,
            wickY2: point.valueY,
            bodyX: rightX - leftX < minThickness ? leftX - minThickness / 2 : leftX,
            bodyY: point.valueY - candleWidth / 2,
            bodyWidth,
            bodyHeight: candleWidth,
            radius: Math.min(radius, bodyWidth / 2, candleWidth / 2),
            isFocus: focusIndex === index,
            palette,
            valueByAxis: point.valueByAxis
          })
        }
      })

      return result
    },
    []
  )

  /**
   * SVG viewBox attribute string.
   *
   * Строка атрибута SVG viewBox.
   * @returns SVG viewBox string / строка SVG viewBox
   */
  get viewBox(): string {
    return this.context().getViewBox()
  }

  /**
   * Effective wick stroke width scaled by resolution.
   *
   * Эффективная толщина фитиля с учётом множителя разрешения.
   * @returns wick stroke width / толщина фитиля
   */
  get wickWidth(): number {
    const rawWidth = isNumber(this.props.wickWidth) && Number.isFinite(this.props.wickWidth) && this.props.wickWidth > 0
      ? this.props.wickWidth
      : 1.5

    return rawWidth / this.context().getResolution()
  }

  /**
   * Checks whether the SVG viewport has positive dimensions.
   *
   * Проверяет, имеет ли область SVG положительные размеры.
   * @returns true when width and height are greater than zero / true, если ширина и высота больше нуля
   */
  hasViewBox(): boolean {
    const context = this.context()

    return context.getWidth() > 0 && context.getHeight() > 0
  }

  /**
   * Resolves minimum step distance between distinct category positions.
   *
   * Вычисляет минимальный шаг между уникальными позициями категорий.
   * @param coordinates category SVG coordinates / координаты категорий SVG
   * @param totalSize total axis length in SVG units / полная длина оси в единицах SVG
   * @returns step size / размер шага
   */
  protected resolveStep(
    coordinates: number[],
    totalSize: number
  ): number {
    const unique = Array.from(new Set(coordinates.map(value => Math.round(value * 1000) / 1000)))
      .sort((first, second) => first - second)

    if (unique.length < 2) {
      return totalSize * 0.25
    }

    let minGap = Number.POSITIVE_INFINITY

    for (let index = 1; index < unique.length; index++) {
      const gap = unique[index] - unique[index - 1]

      if (gap > 0.001 && gap < minGap) {
        minGap = gap
      }
    }

    return Number.isFinite(minGap) ? minGap : totalSize / unique.length
  }
}
