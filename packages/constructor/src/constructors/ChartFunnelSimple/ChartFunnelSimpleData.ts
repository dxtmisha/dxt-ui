import { computedByLanguage } from '@dxtmisha/functional'
import { GeoIntl, isNumber } from '@dxtmisha/functional-basic'

import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartFunnelSimpleStage } from './basicTypes'
import type { ChartFunnelSimpleProps } from './props'

/**
 * Computes normalized funnel stage widths and step-to-step conversion rates for ChartFunnelSimple.
 *
 * Вычисляет нормализованные ширины этапов и конверсии переходов для ChartFunnelSimple.
 */
export class ChartFunnelSimpleData {
  /** Fallback tonal opacity sequence descending down the funnel / Запасная градация прозрачности по этапам */
  static readonly FALLBACK_OPACITIES: readonly string[] = ['1', '0.84', '0.68', '0.52', '0.38', '0.28']

  /**
   * Constructor for ChartFunnelSimpleData.
   *
   * Конструктор для ChartFunnelSimpleData.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<ChartFunnelSimpleProps>
  ) {}

  /** Computed list of normalized funnel stages / Вычисляемый список нормализованных этапов воронки */
  readonly stages = computedByLanguage<ChartFunnelSimpleStage[], ChartFunnelSimpleStage[]>(
    () => {
      const rawData = this.props.data

      if (!rawData || rawData.length === 0) {
        return []
      }

      const validItems = rawData.filter(
        entry => isNumber(entry.value) && Number.isFinite(entry.value) && entry.value >= 0
      )

      if (validItems.length === 0) {
        return []
      }

      const maxValue = validItems.reduce((maximum, entry) => Math.max(maximum, entry.value), 0)
      const firstValue = validItems[0].value
      const intl = GeoIntl.getInstance()
      const palettes = this.props.palettes
      const usedKeys = new Set<string>()

      return validItems.map((entry, index) => {
        const widthRatio = maxValue > 0 ? Math.round((entry.value / maxValue) * 10000) / 100 : 0
        const totalPercent = firstValue > 0 ? Math.round((entry.value / firstValue) * 1000) / 10 : 0
        const previousValue = index > 0 ? validItems[index - 1].value : undefined
        const conversionPercent = previousValue !== undefined && previousValue > 0
          ? Math.round((entry.value / previousValue) * 1000) / 10
          : undefined

        const formattedValue = entry.valueLabel ?? intl.number(entry.value)
        const totalPercentLabel = `${intl.number(totalPercent)}%`
        const conversionLabel = conversionPercent !== undefined
          ? `${intl.number(conversionPercent)}%`
          : undefined
        const resolvedPalette = entry.palette
          ?? (palettes && palettes.length > 0 ? palettes[index % palettes.length] : undefined)
        const baseKey = entry.key ?? `${entry.label || 'stage'}-${index}`
        const key = ChartMath.getUniqueKey(baseKey, usedKeys)

        return {
          key,
          index,
          label: entry.label,
          value: entry.value,
          formattedValue,
          widthPercent: `${widthRatio}%` as `${number}%`,
          totalPercent,
          totalPercentLabel,
          conversionPercent,
          conversionLabel,
          palette: resolvedPalette,
          opacityFallback: resolvedPalette
            ? undefined
            : ChartFunnelSimpleData.FALLBACK_OPACITIES[index % ChartFunnelSimpleData.FALLBACK_OPACITIES.length]
        }
      })
    },
    []
  )
}
