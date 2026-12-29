import { computedByLanguage } from '@dxtmisha/functional'
import { GeoIntl, isNumber } from '@dxtmisha/functional-basic'

import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartStackedSimpleSegment } from './basicTypes'
import type { ChartStackedSimpleProps } from './props'

/**
 * Normalizes proportional segments and locale-formatted labels for ChartStackedSimple.
 *
 * Нормализует пропорциональные сегменты и локализованные подписи для ChartStackedSimple.
 */
export class ChartStackedSimpleData {
  /** Fallback tonal opacity sequence when no segment palette is provided / Запасная последовательность прозрачности при отсутствии палитр */
  static readonly FALLBACK_OPACITIES: readonly string[] = ['1', '0.78', '0.58', '0.42', '0.28']

  /**
   * Constructor for ChartStackedSimpleData.
   *
   * Конструктор для ChartStackedSimpleData.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<ChartStackedSimpleProps>
  ) {}

  /** Normalized proportional segments summing to 100% / Нормализованные пропорциональные сегменты */
  readonly segments = computedByLanguage<ChartStackedSimpleSegment[], ChartStackedSimpleSegment[]>(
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
      const palettes = this.props.palettes
      const usedKeys = new Set<string>()

      return validItems.map((entry, index) => {
        const share = (entry.value / total) * 100
        const percent = Math.round(share * 10) / 10
        const widthRatio = Math.round(share * 100) / 100
        const formattedValue = entry.valueLabel ?? intl.number(entry.value)
        const percentLabel = `${intl.number(percent)}%`
        const resolvedPalette = entry.palette
          ?? (palettes && palettes.length > 0 ? palettes[index % palettes.length] : undefined)
        const baseKey = entry.key ?? `${entry.label || 'segment'}-${index}`
        const key = ChartMath.getUniqueKey(baseKey, usedKeys)

        return {
          key,
          index,
          label: entry.label,
          value: entry.value,
          formattedValue,
          percent,
          widthPercent: `${widthRatio}%` as `${number}%`,
          percentLabel,
          palette: resolvedPalette,
          opacityFallback: resolvedPalette
            ? undefined
            : ChartStackedSimpleData.FALLBACK_OPACITIES[index % ChartStackedSimpleData.FALLBACK_OPACITIES.length]
        }
      })
    },
    []
  )
}
