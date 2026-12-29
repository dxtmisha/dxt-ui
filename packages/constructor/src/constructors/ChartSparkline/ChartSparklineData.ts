import { computed } from 'vue'
import { isNumber } from '@dxtmisha/functional-basic'

import type { ChartDownsample } from '../../classes/Chart/ChartDownsample'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartSparklineItem, ChartSparklinePoint } from './basicTypes'
import type { ChartSparklineProps } from './props'

/**
 * Normalizes ChartSparkline data and computes SVG paths, bar heights, and highlighted points.
 *
 * Нормализует данные ChartSparkline и вычисляет SVG-пути, высоты столбцов и выделенные точки.
 */
export class ChartSparklineData {
  /** Vertical inset inside viewBox preventing stroke clipping / Вертикальный отступ в viewBox для предотвращения обрезки линии */
  static readonly VIEWBOX_PADDING_Y = 4

  /** Horizontal inset inside viewBox preventing point clipping / Горизонтальный отступ в viewBox для предотвращения обрезки точек */
  static readonly VIEWBOX_PADDING_X = 4

  /**
   * Constructor for ChartSparklineData.
   *
   * Конструктор для ChartSparklineData.
   * @param props component properties / свойства компонента
   * @param downsample lazy getter for optional ChartDownsample instance / ленивый геттер необязательного экземпляра ChartDownsample
   */
  constructor(
    protected readonly props: Readonly<ChartSparklineProps>,
    protected readonly downsample: () => ChartDownsample | undefined
  ) {}

  /** Normalized sparkline items with coordinates and flags / Нормализованные элементы спарклайна с координатами и флагами */
  readonly items = computed<ChartSparklineItem[]>(() => {
    const rawList = this.props.data

    if (!rawList || rawList.length === 0) {
      return []
    }

    const normalized: ChartSparklinePoint[] = []

    rawList.forEach((entry) => {
      if (isNumber(entry)) {
        if (Number.isFinite(entry)) {
          normalized.push({ value: entry })
        }
      } else if (entry && isNumber(entry.value) && Number.isFinite(entry.value)) {
        normalized.push(entry)
      }
    })

    if (normalized.length === 0) {
      return []
    }

    const downsampler = this.downsample()
    const effectivePoints = downsampler
      ? downsampler.downsampleSparkline(normalized)
      : normalized

    const width = this.getViewBoxWidth()
    const height = this.getViewBoxHeight()
    const padX = ChartSparklineData.VIEWBOX_PADDING_X
    const padY = ChartSparklineData.VIEWBOX_PADDING_Y
    const innerWidth = Math.max(1, width - padX * 2)
    const innerHeight = Math.max(1, height - padY * 2)

    let dataMin = effectivePoints[0].value
    let dataMax = effectivePoints[0].value
    let minIndex = 0
    let maxIndex = 0

    effectivePoints.forEach((entry, index) => {
      if (entry.value < dataMin) {
        dataMin = entry.value
        minIndex = index
      }

      if (entry.value > dataMax) {
        dataMax = entry.value
        maxIndex = index
      }
    })

    const boundMin = isNumber(this.props.min) && Number.isFinite(this.props.min)
      ? this.props.min
      : dataMin
    const boundMax = isNumber(this.props.max) && Number.isFinite(this.props.max)
      ? this.props.max
      : dataMax
    const span = boundMax - boundMin

    const barBaseline = Math.min(boundMin, 0)
    const barSpan = Math.max(boundMax - barBaseline, 0)
    const count = effectivePoints.length

    return effectivePoints.map((entry, index) => {
      const ratioX = count > 1 ? index / (count - 1) : 0.5
      const ratioY = span > 0
        ? Math.min(1, Math.max(0, (entry.value - boundMin) / span))
        : 0.5

      const x = Math.round((padX + ratioX * innerWidth) * 100) / 100
      const y = Math.round((padY + (1 - ratioY) * innerHeight) * 100) / 100
      const percentX = `${Math.round((x / width) * 10000) / 100}%` as `${number}%`
      const percentY = `${Math.round((y / height) * 10000) / 100}%` as `${number}%`

      const barRatio = barSpan > 0
        ? Math.min(1, Math.max(0, (entry.value - barBaseline) / barSpan))
        : (entry.value > 0 ? 1 : 0)
      const barHeight = Math.round(barRatio * 10000) / 100

      return {
        key: `sparkline-${index}`,
        index,
        value: entry.value,
        label: entry.label,
        palette: entry.palette,
        x,
        y,
        percentX,
        percentY,
        barHeightPercent: `${barHeight}%` as `${number}%`,
        isMin: index === minIndex,
        isMax: index === maxIndex,
        isLast: index === count - 1
      }
    })
  })

  /** SVG path string for the sparkline stroke / Строка SVG-пути линии спарклайна */
  readonly linePath = computed<string>(() => {
    const points = this.items.value

    if (points.length === 0) {
      return ''
    }

    if (points.length === 1) {
      const point = points[0]
      return `M ${ChartSparklineData.VIEWBOX_PADDING_X} ${point.y} L ${this.getViewBoxWidth() - ChartSparklineData.VIEWBOX_PADDING_X} ${point.y}`
    }

    const curve = this.props.curve ?? 'smooth'
    const segments: string[] = [`M ${points[0].x} ${points[0].y}`]

    for (let index = 1; index < points.length; index++) {
      const current = points[index]
      const previous = points[index - 1]

      if (curve === 'linear') {
        segments.push(`L ${current.x} ${current.y}`)
      } else if (curve === 'step') {
        const middleX = Math.round(((previous.x + current.x) / 2) * 100) / 100
        segments.push(`H ${middleX} V ${current.y} H ${current.x}`)
      } else {
        const { pointFirst, pointSecond } = ChartMath.getControlPoints(current, previous)
        segments.push(`C ${pointFirst.x} ${pointFirst.y}, ${pointSecond.x} ${pointSecond.y}, ${current.x} ${current.y}`)
      }
    }

    return segments.join(' ')
  })

  /** Closed SVG path string for the area fill beneath the sparkline / Замкнутый SVG-путь заливки под линией */
  readonly areaPath = computed<string>(() => {
    const line = this.linePath.value
    const points = this.items.value

    if (!line || points.length === 0) {
      return ''
    }

    const bottomY = this.getViewBoxHeight()
    const firstX = points.length === 1 ? ChartSparklineData.VIEWBOX_PADDING_X : points[0].x
    const lastX = points.length === 1
      ? this.getViewBoxWidth() - ChartSparklineData.VIEWBOX_PADDING_X
      : points[points.length - 1].x

    return `${line} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`
  })

  /** Highlighted marker points (end point and/or min/max points) / Выделенные маркерные точки (конечная и/или min/max) */
  readonly highlightedPoints = computed<ChartSparklineItem[]>(() => {
    const points = this.items.value

    if (points.length === 0) {
      return []
    }

    const showEnd = this.props.showEndPoint ?? true
    const showMinMax = Boolean(this.props.showMinMax)

    if (!showEnd && !showMinMax) {
      return []
    }

    return points.filter(point => (showEnd && point.isLast) || (showMinMax && (point.isMin || point.isMax)))
  })

  /**
   * Returns sanitized viewBox width.
   *
   * Возвращает нормализованную ширину viewBox.
   * @returns positive viewBox width / положительная ширина viewBox
   */
  getViewBoxWidth(): number {
    const width = this.props.width

    return isNumber(width) && Number.isFinite(width) && width > 0 ? width : 120
  }

  /**
   * Returns sanitized viewBox height.
   *
   * Возвращает нормализованную высоту viewBox.
   * @returns positive viewBox height / положительная высота viewBox
   */
  getViewBoxHeight(): number {
    const height = this.props.height

    return isNumber(height) && Number.isFinite(height) && height > 0 ? height : 36
  }

  /**
   * Returns SVG viewBox string.
   *
   * Возвращает строку SVG viewBox.
   * @returns SVG viewBox string / строка SVG viewBox
   */
  getViewBox(): string {
    return `0 0 ${this.getViewBoxWidth()} ${this.getViewBoxHeight()}`
  }
}
