import { computedByLanguage } from '@dxtmisha/functional'
import { GeoIntl, isNumber } from '@dxtmisha/functional-basic'

import type {
  ChartGaugeSimpleItem,
  ChartGaugeSimpleRing
} from './basicTypes'
import type { ChartGaugeSimpleProps } from './props'

/**
 * Computes polar arc paths, concentric ring radii, and formatted KPI values for ChartGaugeSimple.
 *
 * Вычисляет полярные дуги, радиусы концентрических колец и форматированные значения для ChartGaugeSimple.
 */
export class ChartGaugeSimpleData {
  /** Square SVG coordinate space size / Размер квадратного пространства SVG */
  static readonly VIEWBOX_SIZE = 200

  /** Center coordinate of the SVG viewBox / Центр координат SVG viewBox */
  static readonly CENTER = 100

  /** Tonal opacity sequence used when no palettes are supplied / Последовательность прозрачности при отсутствии палитр */
  protected static readonly FALLBACK_OPACITIES = ['1', '0.78', '0.58', '0.42', '0.3']

  /**
   * Constructor for ChartGaugeSimpleData.
   *
   * Конструктор для ChartGaugeSimpleData.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<ChartGaugeSimpleProps>
  ) {}

  /** Computed gauge / radial bar rings / Вычисленные кольца спидометра и радиального прогресса */
  readonly rings = computedByLanguage<ChartGaugeSimpleRing[], ChartGaugeSimpleRing[]>(
    () => {
      const sourceItems = this.resolveSourceItems()

      if (sourceItems.length === 0) {
        return []
      }

      const { startAngle, endAngle } = this.getAngleBounds()
      const totalSweep = endAngle - startAngle
      const rawStroke = isNumber(this.props.strokeWidth) && Number.isFinite(this.props.strokeWidth) && this.props.strokeWidth > 0
        ? this.props.strokeWidth
        : 14
      const rawGap = isNumber(this.props.ringGap) && Number.isFinite(this.props.ringGap) && this.props.ringGap >= 0
        ? this.props.ringGap
        : 6
      const isSemicircle = this.props.shape === 'semicircle'
      const ringCount = sourceItems.length
      const outerRadius = isSemicircle && ringCount > 1 ? 86 : 84
      const effectiveGap = isSemicircle && ringCount > 2 ? Math.min(rawGap, 4) : rawGap
      const innerReserve = isSemicircle ? 54 : 30
      const maxThickness = ringCount > 1
        ? Math.min(rawStroke, Math.max(6, Math.floor((outerRadius - innerReserve - effectiveGap * (ringCount - 1)) / ringCount)))
        : Math.min(rawStroke, 28)
      const palettes = this.props.palettes
      const intl = new GeoIntl()
      const result: ChartGaugeSimpleRing[] = []

      sourceItems.forEach((item, index) => {
        const minBound = isNumber(item.min) && Number.isFinite(item.min)
          ? item.min
          : (isNumber(this.props.min) && Number.isFinite(this.props.min) ? this.props.min : 0)
        const maxBound = isNumber(item.max) && Number.isFinite(item.max)
          ? item.max
          : (isNumber(this.props.max) && Number.isFinite(this.props.max) ? this.props.max : 100)
        const span = maxBound - minBound
        const rawRatio = span > 0 ? (item.value - minBound) / span : 0
        const ratio = Math.min(1, Math.max(0, rawRatio))
        const percent = Math.round(ratio * 1000) / 10
        const radius = Math.max(14, outerRadius - index * (maxThickness + effectiveGap))
        const trackPath = this.describeArc(radius, startAngle, endAngle)
        const valueSweep = totalSweep * ratio
        const valuePath = valueSweep > 0.01
          ? this.describeArc(radius, startAngle, startAngle + valueSweep)
          : ''

        let targetLine: readonly [number, number, number, number] | undefined

        if (isNumber(item.target) && Number.isFinite(item.target) && span > 0) {
          const targetRatio = Math.min(1, Math.max(0, (item.target - minBound) / span))
          const targetAngle = startAngle + totalSweep * targetRatio
          const inner = this.polarToCartesian(radius - maxThickness * 0.65, targetAngle)
          const outer = this.polarToCartesian(radius + maxThickness * 0.65, targetAngle)

          targetLine = [inner.x, inner.y, outer.x, outer.y]
        }

        const palette = item.palette ?? (palettes && palettes.length > 0 ? palettes[index % palettes.length] : undefined)
        const opacityFallback = palette
          ? undefined
          : ChartGaugeSimpleData.FALLBACK_OPACITIES[index % ChartGaugeSimpleData.FALLBACK_OPACITIES.length]
        const unit = item.unit ?? this.props.unit ?? ''
        const formattedValue = `${intl.number(item.value)}${unit}`
        const percentLabel = `${intl.number(percent)}%`

        result.push({
          key: item.key ?? `gauge-ring-${index}`,
          index,
          label: item.label,
          value: item.value,
          ratio,
          percent,
          formattedValue,
          percentLabel,
          palette,
          opacityFallback,
          radius,
          strokeWidth: maxThickness,
          trackPath,
          valuePath,
          targetLine,
          raw: item
        })
      })

      return result
    },
    []
  )

  /**
   * Resolves SVG viewBox string cropped cleanly for semicircle gauges.
   *
   * Возвращает строку SVG viewBox (обрезанную снизу для полукруга).
   * @returns SVG viewBox string / строка SVG viewBox
   */
  get viewBox(): string {
    const size = ChartGaugeSimpleData.VIEWBOX_SIZE

    if (this.props.shape === 'semicircle') {
      return `0 0 ${size} 122`
    }

    return `0 0 ${size} ${size}`
  }

  /**
   * Normalizes single-value props or multi-ring `data` into a canonical item list.
   *
   * Нормализует одиночное значение или массив `data` в канонический список колец.
   * @returns list of valid gauge items / список валидных колец
   */
  protected resolveSourceItems(): ChartGaugeSimpleItem[] {
    if (this.props.data && this.props.data.length > 0) {
      return this.props.data.filter(item => isNumber(item.value) && Number.isFinite(item.value))
    }

    if (isNumber(this.props.value) && Number.isFinite(this.props.value)) {
      return [
        {
          key: 'gauge-single',
          label: this.props.label ?? '',
          value: this.props.value,
          min: this.props.min,
          max: this.props.max,
          target: this.props.target,
          palette: this.props.palette,
          unit: this.props.unit
        }
      ]
    }

    return []
  }

  /**
   * Returns start and end angles in degrees for the active gauge shape.
   *
   * Возвращает начальный и конечный углы в градусах для выбранной формы спидометра.
   * @returns start and end angle pair / пара начального и конечного углов
   */
  protected getAngleBounds(): { startAngle: number, endAngle: number } {
    switch (this.props.shape) {
      case 'semicircle':
        return { startAngle: -180, endAngle: 0 }
      case 'circle':
        return { startAngle: -90, endAngle: 270 }
      case 'arch':
      default:
        return { startAngle: -220, endAngle: 40 }
    }
  }

  /**
   * Converts polar coordinates (radius, angle in degrees) into SVG Cartesian coordinates.
   *
   * Преобразует полярные координаты в декартовы координаты SVG.
   * @param radius circle radius / радиус окружности
   * @param angleDegrees angle in degrees / угол в градусах
   * @returns 2D SVG point / 2D-точка SVG
   */
  protected polarToCartesian(
    radius: number,
    angleDegrees: number
  ): { x: number, y: number } {
    const radians = (angleDegrees * Math.PI) / 180

    return {
      x: Math.round((ChartGaugeSimpleData.CENTER + radius * Math.cos(radians)) * 1000) / 1000,
      y: Math.round((ChartGaugeSimpleData.CENTER + radius * Math.sin(radians)) * 1000) / 1000
    }
  }

  /**
   * Generates an SVG elliptical arc path from startAngle to endAngle.
   *
   * Формирует SVG-путь дуги от startAngle до endAngle.
   * @param radius arc radius / радиус дуги
   * @param startAngle start angle in degrees / начальный угол в градусах
   * @param endAngle end angle in degrees / конечный угол в градусах
   * @returns SVG path `d` string / строка `d` SVG-пути
   */
  protected describeArc(
    radius: number,
    startAngle: number,
    endAngle: number
  ): string {
    const sweep = Math.min(359.99, Math.max(0.01, endAngle - startAngle))
    const clampedEnd = startAngle + sweep
    const start = this.polarToCartesian(radius, startAngle)
    const end = this.polarToCartesian(radius, clampedEnd)
    const largeArcFlag = sweep > 180 ? 1 : 0

    return `M${start.x},${start.y} A${radius},${radius} 0 ${largeArcFlag} 1 ${end.x},${end.y}`
  }
}
