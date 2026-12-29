import { computedByLanguage } from '@dxtmisha/functional'
import { isNumber } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type {
  ChartSeriesBoxplotItem,
  ChartSeriesBoxplotOutlierItem
} from './basicTypes'
import type { ChartSeriesBoxplotProps } from './props'

/**
 * Computes SVG whiskers, IQR boxes, median lines, and outliers for ChartSeriesBoxplot.
 *
 * Вычисляет усы, ящики IQR, линии медиан и выбросы SVG для ChartSeriesBoxplot.
 */
export class ChartSeriesBoxplotItems {
  /**
   * Constructor for ChartSeriesBoxplotItems.
   *
   * Конструктор для ChartSeriesBoxplotItems.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesBoxplotProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Computed boxplot items / Вычисленные элементы диаграммы размаха */
  readonly items = computedByLanguage<ChartSeriesBoxplotItem[], ChartSeriesBoxplotItem[]>(
    () => {
      const context = this.context()
      const points = this.props.data !== undefined
        ? context.toCoordinates(this.props.data, 'boxplot')
        : context.getSeriesByName(this.props.name ?? 'boxplot')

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
      const maxSize = (isNumber(this.props.maxSize) && this.props.maxSize > 0 ? this.props.maxSize : 28) / resolution
      const radius = Math.max(0, (this.props.borderRadius ?? 3) / resolution)
      const minThickness = Math.max(1 / resolution, 0.75)
      const outlierRadius = 2.5 / resolution
      const showOutliers = this.props.showOutliers !== false

      const validEntries = points
        .map((point, index) => ({ point, index }))
        .filter(({ point }) =>
          !point.isNull
          && isNumber(point.q1)
          && Number.isFinite(point.q1)
          && isNumber(point.median)
          && Number.isFinite(point.median)
          && isNumber(point.q3)
          && Number.isFinite(point.q3))

      if (validEntries.length === 0) {
        return []
      }

      const categoryCoords = validEntries.map(({ point }) => isDirectionX ? point.valueX : point.valueY)
      const categoryStep = this.resolveStep(categoryCoords, isDirectionX ? width : height)
      const boxThickness = Math.max(4 / resolution, Math.min(categoryStep * 0.55, maxSize))
      const capHalf = boxThickness * 0.3
      const focusIndex = this.props.focusIndex ?? context.getFocusIndex(this.props.name ?? 'boxplot')
      const usedKeys = new Set<string>()
      const result: ChartSeriesBoxplotItem[] = []

      validEntries.forEach(({ point, index }) => {
        const q1Raw = point.q1 as number
        const medianRaw = point.median as number
        const q3Raw = point.q3 as number
        const lowQuartile = Math.min(q1Raw, q3Raw)
        const highQuartile = Math.max(q1Raw, q3Raw)
        const minRaw = isNumber(point.min) && Number.isFinite(point.min) ? point.min : lowQuartile
        const maxRaw = isNumber(point.max) && Number.isFinite(point.max) ? point.max : highQuartile

        const minCoord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: minRaw } : { x: minRaw, y: point.pointY }
        )
        const q1Coord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: lowQuartile } : { x: lowQuartile, y: point.pointY }
        )
        const medianCoord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: medianRaw } : { x: medianRaw, y: point.pointY }
        )
        const q3Coord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: highQuartile } : { x: highQuartile, y: point.pointY }
        )
        const maxCoord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: maxRaw } : { x: maxRaw, y: point.pointY }
        )

        const key = ChartMath.getUniqueKey(`boxplot-${index}-${point.pointX}-${point.pointY}`, usedKeys)
        const outliers: ChartSeriesBoxplotOutlierItem[] = []

        if (showOutliers && point.outliers && point.outliers.length > 0) {
          point.outliers.forEach((outlierValue, outlierIndex) => {
            if (!isNumber(outlierValue) || !Number.isFinite(outlierValue)) {
              return
            }

            const outlierCoord = context.toCoordinateItem(
              isDirectionX ? { x: point.pointX, y: outlierValue } : { x: outlierValue, y: point.pointY }
            )

            outliers.push({
              key: `${key}-outlier-${outlierIndex}`,
              cx: isDirectionX ? point.valueX : outlierCoord.valueX,
              cy: isDirectionX ? outlierCoord.valueY : point.valueY,
              r: outlierRadius
            })
          })
        }

        if (isDirectionX) {
          const centerX = point.valueX
          const topY = Math.min(q1Coord.valueY, q3Coord.valueY)
          const bottomY = Math.max(q1Coord.valueY, q3Coord.valueY)
          const boxHeight = Math.max(minThickness, bottomY - topY)
          const boxLeft = centerX - boxThickness / 2
          const boxRight = centerX + boxThickness / 2

          result.push({
            key,
            lowerWhisker: [centerX, minCoord.valueY, centerX, bottomY],
            upperWhisker: [centerX, maxCoord.valueY, centerX, topY],
            lowerCap: [centerX - capHalf, minCoord.valueY, centerX + capHalf, minCoord.valueY],
            upperCap: [centerX - capHalf, maxCoord.valueY, centerX + capHalf, maxCoord.valueY],
            boxX: boxLeft,
            boxY: topY,
            boxWidth: boxThickness,
            boxHeight,
            radius: Math.min(radius, boxThickness / 2, boxHeight / 2),
            medianLine: [boxLeft, medianCoord.valueY, boxRight, medianCoord.valueY],
            outliers,
            isFocus: focusIndex === index,
            palette: point.palette,
            valueByAxis: point.valueByAxis
          })
        } else {
          const centerY = point.valueY
          const leftX = Math.min(q1Coord.valueX, q3Coord.valueX)
          const rightX = Math.max(q1Coord.valueX, q3Coord.valueX)
          const boxWidth = Math.max(minThickness, rightX - leftX)
          const boxTop = centerY - boxThickness / 2
          const boxBottom = centerY + boxThickness / 2

          result.push({
            key,
            lowerWhisker: [minCoord.valueX, centerY, leftX, centerY],
            upperWhisker: [rightX, centerY, maxCoord.valueX, centerY],
            lowerCap: [minCoord.valueX, centerY - capHalf, minCoord.valueX, centerY + capHalf],
            upperCap: [maxCoord.valueX, centerY - capHalf, maxCoord.valueX, centerY + capHalf],
            boxX: leftX,
            boxY: boxTop,
            boxWidth,
            boxHeight: boxThickness,
            radius: Math.min(radius, boxWidth / 2, boxThickness / 2),
            medianLine: [medianCoord.valueX, boxTop, medianCoord.valueX, boxBottom],
            outliers,
            isFocus: focusIndex === index,
            palette: point.palette,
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
   * Effective stroke width scaled by resolution.
   *
   * Эффективная толщина линий с учётом множителя разрешения.
   * @returns stroke width / толщина линии
   */
  get strokeWidth(): number {
    const rawWidth = isNumber(this.props.strokeWidth) && Number.isFinite(this.props.strokeWidth) && this.props.strokeWidth > 0
      ? this.props.strokeWidth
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
   * Resolves minimum step distance between distinct category coordinates.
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
