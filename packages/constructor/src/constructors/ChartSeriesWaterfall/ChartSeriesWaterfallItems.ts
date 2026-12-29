import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'
import { GeoIntl, isNumber } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartVisibilityMode } from '../../types/chartTypes'
import type {
  ChartSeriesWaterfallConnectorItem,
  ChartSeriesWaterfallItem,
  ChartSeriesWaterfallStatus
} from './basicTypes'
import type { ChartSeriesWaterfallProps } from './props'

/**
 * Computes cumulative waterfall bars and bridge connector lines for ChartSeriesWaterfall.
 *
 * Вычисляет накопительные столбцы и соединительные линии для ChartSeriesWaterfall.
 */
export class ChartSeriesWaterfallItems {
  /**
   * Constructor for ChartSeriesWaterfallItems.
   *
   * Конструктор для ChartSeriesWaterfallItems.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesWaterfallProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Computed waterfall bar items / Вычисленные элементы столбцов waterfall */
  readonly items = computedByLanguage<ChartSeriesWaterfallItem[], ChartSeriesWaterfallItem[]>(
    () => {
      const context = this.context()
      const points = this.props.data !== undefined
        ? context.toCoordinates(this.props.data, 'waterfall')
        : context.getSeriesByName(this.props.name ?? 'waterfall')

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
      const maxSize = (isNumber(this.props.maxSize) && this.props.maxSize > 0 ? this.props.maxSize : 32) / resolution
      const radius = Math.max(0, (this.props.borderRadius ?? 4) / resolution)
      const minThickness = Math.max(1 / resolution, 0.75)

      const validEntries = points
        .map((point, index) => ({ point, index }))
        .filter(({ point }) => !point.isNull)

      if (validEntries.length === 0) {
        return []
      }

      const categoryCoords = validEntries.map(({ point }) => isDirectionX ? point.valueX : point.valueY)
      const categoryStep = this.resolveStep(categoryCoords, isDirectionX ? width : height)
      const barThickness = Math.max(4 / resolution, Math.min(categoryStep * 0.6, maxSize))
      const focusIndex = this.props.focusIndex ?? context.getFocusIndex(this.props.name ?? 'waterfall')
      const intl = new GeoIntl()
      const usedKeys = new Set<string>()
      const result: ChartSeriesWaterfallItem[] = []
      let runningTotal = 0

      validEntries.forEach(({ point, index }) => {
        const rawAxisValue = isDirectionX ? point.y : point.x
        let startValue: number
        let endValue: number
        let status: ChartSeriesWaterfallStatus
        let displayLabel: string

        if (point.isTotal) {
          startValue = 0
          endValue = !ChartMath.isNullValue(rawAxisValue) ? point.pointByAxis : runningTotal
          runningTotal = endValue
          status = 'total'
          displayLabel = point.label !== undefined && point.label !== null
            ? String(point.label)
            : intl.number(endValue)
        } else {
          const delta = point.pointByAxis

          startValue = runningTotal
          endValue = runningTotal + delta
          runningTotal = endValue
          status = delta >= 0 ? 'positive' : 'negative'
          displayLabel = point.label !== undefined && point.label !== null
            ? String(point.label)
            : `${delta > 0 ? '+' : ''}${intl.number(delta)}`
        }

        const startCoord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: startValue } : { x: startValue, y: point.pointY }
        )
        const endCoord = context.toCoordinateItem(
          isDirectionX ? { x: point.pointX, y: endValue } : { x: endValue, y: point.pointY }
        )

        const palette = point.palette
          ?? (status === 'total'
            ? this.props.paletteTotal
            : status === 'positive'
              ? this.props.palettePositive
              : this.props.paletteNegative)

        const key = ChartMath.getUniqueKey(`waterfall-${index}-${point.pointX}-${point.pointY}`, usedKeys)

        if (isDirectionX) {
          const topY = Math.min(startCoord.valueY, endCoord.valueY)
          const bottomY = Math.max(startCoord.valueY, endCoord.valueY)
          const barHeight = Math.max(minThickness, bottomY - topY)
          const topPercent = Math.min(startCoord.percentNumberY, endCoord.percentNumberY)

          result.push({
            key,
            status,
            x: point.valueX - barThickness / 2,
            y: bottomY - topY < minThickness ? topY - minThickness / 2 : topY,
            width: barThickness,
            height: barHeight,
            radius: Math.min(radius, barThickness / 2, barHeight / 2),
            endValueCoord: endCoord.valueY,
            percentX: point.percentX,
            percentY: `${topPercent}%`,
            label: displayLabel,
            isFocus: focusIndex === index,
            showLabel: point.showLabel,
            palette,
            valueByAxis: point.valueByAxis
          })
        } else {
          const leftX = Math.min(startCoord.valueX, endCoord.valueX)
          const rightX = Math.max(startCoord.valueX, endCoord.valueX)
          const barWidth = Math.max(minThickness, rightX - leftX)
          const endPercent = Math.max(startCoord.percentNumberX, endCoord.percentNumberX)

          result.push({
            key,
            status,
            x: rightX - leftX < minThickness ? leftX - minThickness / 2 : leftX,
            y: point.valueY - barThickness / 2,
            width: barWidth,
            height: barThickness,
            radius: Math.min(radius, barWidth / 2, barThickness / 2),
            endValueCoord: endCoord.valueX,
            percentX: `${endPercent}%`,
            percentY: point.percentY,
            label: displayLabel,
            isFocus: focusIndex === index,
            showLabel: point.showLabel,
            palette,
            valueByAxis: point.valueByAxis
          })
        }
      })

      return result
    },
    []
  )

  /** Connector lines linking each bar's ending level to the next bar's edge / Соединительные линии между столбцами */
  readonly connectors = computed<ChartSeriesWaterfallConnectorItem[]>(() => {
    if (this.props.showConnectors === false) {
      return []
    }

    const list = this.items.value

    if (list.length < 2) {
      return []
    }

    const isDirectionX = this.context().getDirection() === 'x'
    const result: ChartSeriesWaterfallConnectorItem[] = []

    for (let index = 0; index < list.length - 1; index++) {
      const current = list[index]
      const next = list[index + 1]

      if (isDirectionX) {
        result.push({
          key: `connector-${current.key}-${next.key}`,
          x1: current.x + current.width,
          y1: current.endValueCoord,
          x2: next.x,
          y2: current.endValueCoord
        })
      } else {
        result.push({
          key: `connector-${current.key}-${next.key}`,
          x1: current.endValueCoord,
          y1: current.y + current.height,
          x2: current.endValueCoord,
          y2: next.y
        })
      }
    }

    return result
  })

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
   * Resolves effective label visibility mode.
   *
   * Определяет итоговый режим отображения подписей значений.
   * @returns visibility mode / режим отображения
   */
  getLabelVisibility(): ChartVisibilityMode {
    return this.props.labelVisibility ?? this.context().getLabelVisibility() ?? 'all'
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
