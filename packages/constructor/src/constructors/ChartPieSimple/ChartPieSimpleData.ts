import { computedByLanguage } from '@dxtmisha/functional'
import { GeoIntl, isNumber } from '@dxtmisha/functional-basic'

import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartPieSimpleSlice } from './basicTypes'
import type { ChartPieSimpleProps } from './props'

/**
 * Computes normalized SVG arc geometry, percentages, and formatted values for ChartPieSimple.
 *
 * Вычисляет нормализованную SVG-геометрию дуг, проценты и форматированные значения для ChartPieSimple.
 */
export class ChartPieSimpleData {
  /** ViewBox coordinate dimension / Размер системы координат viewBox */
  static readonly VIEWBOX_SIZE = 200

  /** Center coordinate along both axes / Координата центра по обеим осям */
  static readonly CENTER = 100

  /** Outer pie radius leaving room for active slice offset / Внешний радиус с запасом под смещение активного сегмента */
  static readonly OUTER_RADIUS = 86

  /** Fallback tonal opacity sequence when no slice palette is provided / Запасная последовательность прозрачности при отсутствии палитр */
  static readonly FALLBACK_OPACITIES: readonly string[] = ['1', '0.8', '0.62', '0.46', '0.34', '0.24']

  /**
   * Constructor for ChartPieSimpleData.
   *
   * Конструктор для ChartPieSimpleData.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<ChartPieSimpleProps>
  ) {}

  /** Computed list of normalized slices with SVG paths / Вычисляемый список сегментов с SVG-путями */
  readonly slices = computedByLanguage<ChartPieSimpleSlice[], ChartPieSimpleSlice[]>(
    () => {
      const rawData = this.props.data

      if (!rawData || rawData.length === 0) {
        return []
      }

      const validItems = rawData.filter(
        entry => isNumber(entry.value) && Number.isFinite(entry.value) && entry.value > 0
      )

      if (validItems.length === 0) {
        return []
      }

      const total = validItems.reduce((sum, entry) => sum + entry.value, 0)

      if (total <= 0) {
        return []
      }

      const intl = GeoIntl.getInstance()
      const outerRadius = ChartPieSimpleData.OUTER_RADIUS
      const innerRadius = this.getInnerRadius()
      const startAngleBase = this.getStartAngle()
      const padAngle = validItems.length > 1 ? this.getPadAngle() : 0
      const palettes = this.props.palettes
      const usedKeys = new Set<string>()
      let currentAngle = startAngleBase

      return validItems.map((entry, index) => {
        const share = entry.value / total
        const sweep = share * 360
        const effectivePad = Math.min(padAngle, sweep * 0.4)
        const sliceStart = currentAngle + effectivePad / 2
        const sliceEnd = currentAngle + sweep - effectivePad / 2
        const midAngleDeg = currentAngle + sweep / 2
        const midAngleRad = (midAngleDeg * Math.PI) / 180
        currentAngle += sweep

        const percent = Math.round(share * 1000) / 10
        const formattedValue = entry.valueLabel ?? intl.number(entry.value)
        const percentLabel = `${intl.number(percent)}%`
        const resolvedPalette = entry.palette
          ?? (palettes && palettes.length > 0 ? palettes[index % palettes.length] : undefined)
        const baseKey = entry.key ?? `${entry.label || 'slice'}-${index}`
        const key = ChartMath.getUniqueKey(baseKey, usedKeys)

        return {
          key,
          index,
          label: entry.label,
          value: entry.value,
          formattedValue,
          percent,
          percentLabel,
          palette: resolvedPalette,
          path: ChartPieSimpleData.buildSlicePath(sliceStart, sliceEnd, outerRadius, innerRadius),
          offsetX: Math.round(Math.cos(midAngleRad) * 1000) / 1000,
          offsetY: Math.round(Math.sin(midAngleRad) * 1000) / 1000,
          opacityFallback: resolvedPalette
            ? undefined
            : ChartPieSimpleData.FALLBACK_OPACITIES[index % ChartPieSimpleData.FALLBACK_OPACITIES.length]
        }
      })
    },
    []
  )

  /** Locale-formatted total sum / Отформатированная общая сумма */
  readonly formattedTotal = computedByLanguage<string, string>(
    () => GeoIntl.getInstance().number(this.total),
    '0'
  )

  /**
   * Total sum of all positive slice values.
   *
   * Общая сумма всех положительных значений сегментов.
   * @returns numeric total / числовая сумма
   */
  get total(): number {
    return this.slices.value.reduce((sum, slice) => sum + slice.value, 0)
  }

  /**
   * Resolves effective inner radius in viewBox units (`0` for solid pie).
   *
   * Вычисляет внутренний радиус в единицах viewBox (`0` для круговой диаграммы).
   * @returns inner radius in viewBox units / внутренний радиус в единицах viewBox
   */
  getInnerRadius(): number {
    if (!this.props.donut) {
      return 0
    }

    const ratio = isNumber(this.props.innerRadius) && Number.isFinite(this.props.innerRadius)
      ? Math.min(0.85, Math.max(0.2, this.props.innerRadius))
      : 0.62

    return Math.round(ChartPieSimpleData.OUTER_RADIUS * ratio * 100) / 100
  }

  /**
   * Resolves sanitized start angle in degrees.
   *
   * Возвращает нормализованный начальный угол в градусах.
   * @returns start angle in degrees / начальный угол в градусах
   */
  protected getStartAngle(): number {
    return isNumber(this.props.startAngle) && Number.isFinite(this.props.startAngle)
      ? this.props.startAngle
      : -90
  }

  /**
   * Resolves sanitized angular gap between slices in degrees.
   *
   * Возвращает нормализованный угловой зазор между сегментами в градусах.
   * @returns pad angle in degrees / угловой зазор в градусах
   */
  protected getPadAngle(): number {
    return isNumber(this.props.padAngle) && Number.isFinite(this.props.padAngle) && this.props.padAngle >= 0
      ? Math.min(12, this.props.padAngle)
      : 1.5
  }

  /**
   * Builds an SVG arc path for a pie or donut slice, handling full 360-degree single slices safely.
   *
   * Строит SVG-путь дуги для сегмента круговой или кольцевой диаграммы, включая полный круг 360°.
   * @param startDeg slice start angle in degrees / начальный угол в градусах
   * @param endDeg slice end angle in degrees / конечный угол в градусах
   * @param outerRadius outer radius in viewBox units / внешний радиус
   * @param innerRadius inner radius in viewBox units (0 for pie) / внутренний радиус (0 для круга)
   * @returns SVG path `d` string / строка SVG-пути `d`
   */
  protected static buildSlicePath(
    startDeg: number,
    endDeg: number,
    outerRadius: number,
    innerRadius: number
  ): string {
    const center = ChartPieSimpleData.CENTER
    const sweep = endDeg - startDeg

    if (sweep >= 359.99) {
      const topOuterY = center - outerRadius
      const bottomOuterY = center + outerRadius

      if (innerRadius <= 0) {
        return [
          `M ${center} ${topOuterY}`,
          `A ${outerRadius} ${outerRadius} 0 1 1 ${center} ${bottomOuterY}`,
          `A ${outerRadius} ${outerRadius} 0 1 1 ${center} ${topOuterY}`,
          'Z'
        ].join(' ')
      }

      const topInnerY = center - innerRadius
      const bottomInnerY = center + innerRadius

      return [
        `M ${center} ${topOuterY}`,
        `A ${outerRadius} ${outerRadius} 0 1 1 ${center} ${bottomOuterY}`,
        `A ${outerRadius} ${outerRadius} 0 1 1 ${center} ${topOuterY}`,
        `M ${center} ${topInnerY}`,
        `A ${innerRadius} ${innerRadius} 0 1 0 ${center} ${bottomInnerY}`,
        `A ${innerRadius} ${innerRadius} 0 1 0 ${center} ${topInnerY}`,
        'Z'
      ].join(' ')
    }

    const startRad = (startDeg * Math.PI) / 180
    const endRad = (endDeg * Math.PI) / 180
    const largeArc = sweep > 180 ? 1 : 0

    const outerStartX = ChartPieSimpleData.roundCoord(center + outerRadius * Math.cos(startRad))
    const outerStartY = ChartPieSimpleData.roundCoord(center + outerRadius * Math.sin(startRad))
    const outerEndX = ChartPieSimpleData.roundCoord(center + outerRadius * Math.cos(endRad))
    const outerEndY = ChartPieSimpleData.roundCoord(center + outerRadius * Math.sin(endRad))

    if (innerRadius <= 0) {
      return [
        `M ${center} ${center}`,
        `L ${outerStartX} ${outerStartY}`,
        `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${outerEndX} ${outerEndY}`,
        'Z'
      ].join(' ')
    }

    const innerStartX = ChartPieSimpleData.roundCoord(center + innerRadius * Math.cos(endRad))
    const innerStartY = ChartPieSimpleData.roundCoord(center + innerRadius * Math.sin(endRad))
    const innerEndX = ChartPieSimpleData.roundCoord(center + innerRadius * Math.cos(startRad))
    const innerEndY = ChartPieSimpleData.roundCoord(center + innerRadius * Math.sin(startRad))

    return [
      `M ${outerStartX} ${outerStartY}`,
      `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${outerEndX} ${outerEndY}`,
      `L ${innerStartX} ${innerStartY}`,
      `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${innerEndX} ${innerEndY}`,
      'Z'
    ].join(' ')
  }

  /**
   * Rounds an SVG coordinate to two decimal places.
   *
   * Округляет координату SVG до двух знаков после запятой.
   * @param coordinate raw coordinate / исходная координата
   * @returns rounded coordinate / округлённая координата
   */
  protected static roundCoord(coordinate: number): number {
    return Math.round(coordinate * 100) / 100
  }
}
