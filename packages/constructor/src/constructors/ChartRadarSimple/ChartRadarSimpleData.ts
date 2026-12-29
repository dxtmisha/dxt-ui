import { computed } from 'vue'
import { isNumber } from '@dxtmisha/functional-basic'

import type {
  ChartRadarSimpleAxisGeometry,
  ChartRadarSimplePointGeometry,
  ChartRadarSimpleSeriesGeometry
} from './basicTypes'
import type { ChartRadarSimpleProps } from './props'

/**
 * Computes polar web rings, spokes, outer axis labels, and series polygons for ChartRadarSimple.
 *
 * Вычисляет кольца паутины, лучи, внешние подписи осей и многоугольники серий для ChartRadarSimple.
 */
export class ChartRadarSimpleData {
  /** Square SVG coordinate space size / Размер квадратного пространства SVG */
  static readonly VIEWBOX_SIZE = 280

  /** Center coordinate of the polar chart / Центр координат полярной диаграммы */
  static readonly CENTER = 140

  /** Outer radius of the radar web / Внешний радиус сетки радара */
  static readonly MAX_RADIUS = 92

  /** Radius for outer axis text labels / Радиус расположения подписей осей */
  static readonly LABEL_RADIUS = 112

  /** Fallback tonal opacities when no palettes are passed / Запасные прозрачности без палитр */
  protected static readonly FALLBACK_OPACITIES = ['1', '0.72', '0.5', '0.36']

  /**
   * Constructor for ChartRadarSimpleData.
   *
   * Конструктор для ChartRadarSimpleData.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<ChartRadarSimpleProps>
  ) {}

  /** Computed polar axis spokes and label placements / Вычисленные лучи осей и позиции подписей */
  readonly axes = computed<ChartRadarSimpleAxisGeometry[]>(() => {
    const list = this.props.axes ?? []

    if (list.length < 3) {
      return []
    }

    const angleStep = (Math.PI * 2) / list.length

    return list.map((axis, index) => {
      const angle = -Math.PI / 2 + index * angleStep
      const cosine = Math.cos(angle)
      const sine = Math.sin(angle)
      const spokeX = this.round(ChartRadarSimpleData.CENTER + ChartRadarSimpleData.MAX_RADIUS * cosine)
      const spokeY = this.round(ChartRadarSimpleData.CENTER + ChartRadarSimpleData.MAX_RADIUS * sine)
      const labelX = this.round(ChartRadarSimpleData.CENTER + ChartRadarSimpleData.LABEL_RADIUS * cosine)
      const labelY = this.round(ChartRadarSimpleData.CENTER + ChartRadarSimpleData.LABEL_RADIUS * sine)
      const textAnchor = Math.abs(cosine) < 0.15
        ? 'middle'
        : cosine > 0 ? 'start' : 'end'
      const dominantBaseline = sine < -0.75
        ? 'auto'
        : sine > 0.75 ? 'hanging' : 'central'

      return {
        key: axis.key ?? `radar-axis-${index}`,
        label: axis.label,
        spokeX,
        spokeY,
        labelX,
        labelY,
        textAnchor,
        dominantBaseline
      }
    })
  })

  /** Concentric web grid descriptors (radii for circle mode, polygon point strings for polygon mode) / Кольца сетки паутины */
  readonly gridLevels = computed<Array<{ key: string, radius: number, polygonPoints: string }>>(() => {
    const axisCount = this.axes.value.length

    if (axisCount < 3) {
      return []
    }

    const levelCount = isNumber(this.props.levels) && Number.isFinite(this.props.levels) && this.props.levels >= 1
      ? Math.floor(this.props.levels)
      : 4
    const angleStep = (Math.PI * 2) / axisCount
    const result: Array<{ key: string, radius: number, polygonPoints: string }> = []

    for (let level = 1; level <= levelCount; level++) {
      const radius = this.round((ChartRadarSimpleData.MAX_RADIUS * level) / levelCount)
      const vertices: string[] = []

      for (let axisIndex = 0; axisIndex < axisCount; axisIndex++) {
        const angle = -Math.PI / 2 + axisIndex * angleStep
        const x = this.round(ChartRadarSimpleData.CENTER + radius * Math.cos(angle))
        const y = this.round(ChartRadarSimpleData.CENTER + radius * Math.sin(angle))
        vertices.push(`${x},${y}`)
      }

      result.push({
        key: `radar-level-${level}`,
        radius,
        polygonPoints: vertices.join(' ')
      })
    }

    return result
  })

  /** Computed radar series polygons and vertex markers / Вычисленные многоугольники серий и маркеры вершин */
  readonly seriesList = computed<ChartRadarSimpleSeriesGeometry[]>(() => {
    const rawAxes = this.props.axes ?? []
    const rawSeries = this.props.data ?? []

    if (rawAxes.length < 3 || rawSeries.length === 0) {
      return []
    }

    const globalMax = this.resolveGlobalMax(rawSeries)
    const angleStep = (Math.PI * 2) / rawAxes.length
    const palettes = this.props.palettes

    return rawSeries.map((series, seriesIndex) => {
      const points: ChartRadarSimplePointGeometry[] = []

      rawAxes.forEach((axis, axisIndex) => {
        const rawValue = series.values[axisIndex]
        const numericValue = isNumber(rawValue) && Number.isFinite(rawValue) ? Math.max(0, rawValue) : 0
        const axisMax = isNumber(axis.max) && Number.isFinite(axis.max) && axis.max > 0
          ? axis.max
          : globalMax
        const ratio = axisMax > 0 ? Math.min(1, numericValue / axisMax) : 0
        const radius = ChartRadarSimpleData.MAX_RADIUS * ratio
        const angle = -Math.PI / 2 + axisIndex * angleStep

        points.push({
          key: `${series.name}-point-${axisIndex}`,
          x: this.round(ChartRadarSimpleData.CENTER + radius * Math.cos(angle)),
          y: this.round(ChartRadarSimpleData.CENTER + radius * Math.sin(angle)),
          value: numericValue,
          axisLabel: axis.label
        })
      })

      const palette = series.palette
        ?? (palettes && palettes.length > 0 ? palettes[seriesIndex % palettes.length] : undefined)
      const opacityFallback = palette
        ? undefined
        : ChartRadarSimpleData.FALLBACK_OPACITIES[seriesIndex % ChartRadarSimpleData.FALLBACK_OPACITIES.length]

      return {
        key: `radar-series-${series.name}-${seriesIndex}`,
        index: seriesIndex,
        name: series.name,
        label: series.label ?? series.name,
        palette,
        opacityFallback,
        polygonPoints: points.map(point => `${point.x},${point.y}`).join(' '),
        points,
        raw: series
      }
    })
  })

  /**
   * Resolves the global scale maximum from explicit prop or observed series values.
   *
   * Вычисляет глобальный максимум шкалы из пропа или максимального значения данных.
   * @param seriesList radar series list / список серий
   * @returns positive maximum scale value / положительный максимум шкалы
   */
  protected resolveGlobalMax(seriesList: readonly { values: readonly number[] }[]): number {
    if (isNumber(this.props.max) && Number.isFinite(this.props.max) && this.props.max > 0) {
      return this.props.max
    }

    let maximum = 0

    for (const series of seriesList) {
      for (const value of series.values) {
        if (isNumber(value) && Number.isFinite(value) && value > maximum) {
          maximum = value
        }
      }
    }

    return maximum > 0 ? maximum : 100
  }

  /**
   * Rounds coordinates to 3 decimals for clean deterministic SVG output.
   *
   * Округляет координаты до 3 знаков для детерминированного вывода SVG.
   * @param value numeric coordinate / числовая координата
   * @returns rounded value / округлённое значение
   */
  protected round(value: number): number {
    return Math.round(value * 1000) / 1000
  }
}
