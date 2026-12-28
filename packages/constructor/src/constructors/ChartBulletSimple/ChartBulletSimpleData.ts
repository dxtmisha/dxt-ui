import { computedByLanguage } from '@dxtmisha/functional'
import { GeoIntl, isNumber } from '@dxtmisha/functional-basic'

import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartBulletSimpleEntry, ChartBulletSimpleRange } from './basicTypes'
import type { ChartBulletSimpleProps } from './props'

/**
 * Computes normalized bar widths, target marker positions, and qualitative ranges for ChartBulletSimple.
 *
 * Вычисляет нормализованные ширины полос, позиции маркеров целей и фоновые зоны для ChartBulletSimple.
 */
export class ChartBulletSimpleData {
  /** Descending opacity factors for stacked qualitative background ranges / Прозрачность для фоновых зон порогов */
  static readonly RANGE_OPACITIES: readonly string[] = ['0.14', '0.09', '0.05']

  /**
   * Constructor for ChartBulletSimpleData.
   *
   * Конструктор для ChartBulletSimpleData.
   * @param props component properties / свойства компонента
   */
  constructor(
    protected readonly props: Readonly<ChartBulletSimpleProps>
  ) {}

  /** Computed list of normalized bullet KPI rows / Вычисляемый список нормализованных строк KPI */
  readonly items = computedByLanguage<ChartBulletSimpleEntry[], ChartBulletSimpleEntry[]>(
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

      const intl = GeoIntl.getInstance()
      const usedKeys = new Set<string>()

      return validItems.map((entry, index) => {
        const finiteTarget = isNumber(entry.target) && Number.isFinite(entry.target) && entry.target >= 0
          ? entry.target
          : undefined
        const finiteRanges = (entry.ranges ?? [])
          .filter(bound => isNumber(bound) && Number.isFinite(bound) && bound > 0)
          .sort((first, second) => first - second)
        const maxRange = finiteRanges.length > 0 ? finiteRanges[finiteRanges.length - 1] : 0
        const computedMax = Math.max(entry.value, finiteTarget ?? 0, maxRange, 1)
        const scaleMax = isNumber(entry.max) && Number.isFinite(entry.max) && entry.max > 0
          ? entry.max
          : computedMax

        const barPercent = Math.min(100, Math.max(0, Math.round((entry.value / scaleMax) * 10000) / 100))
        const targetPercent = finiteTarget !== undefined
          ? Math.min(100, Math.max(0, Math.round((finiteTarget / scaleMax) * 10000) / 100))
          : undefined

        const denominator = finiteTarget !== undefined && finiteTarget > 0 ? finiteTarget : scaleMax
        const completionPercent = denominator > 0 ? Math.round((entry.value / denominator) * 1000) / 10 : 0
        const isAchieved = finiteTarget !== undefined && entry.value >= finiteTarget

        const formattedValue = entry.valueLabel ?? intl.number(entry.value)
        const formattedTarget = finiteTarget !== undefined
          ? (entry.targetLabel ?? intl.number(finiteTarget))
          : undefined
        const completionLabel = `${intl.number(completionPercent)}%`
        const baseKey = entry.key ?? `${entry.label || 'bullet'}-${index}`
        const key = ChartMath.getUniqueKey(baseKey, usedKeys)

        const ranges: ChartBulletSimpleRange[] = finiteRanges.map((bound, rangeIndex) => {
          const width = Math.min(100, Math.max(0, Math.round((bound / scaleMax) * 10000) / 100))

          return {
            key: `${key}-range-${rangeIndex}`,
            widthPercent: `${width}%` as `${number}%`,
            opacity: ChartBulletSimpleData.RANGE_OPACITIES[rangeIndex] ?? '0.05'
          }
        }).reverse()

        return {
          key,
          index,
          label: entry.label,
          value: entry.value,
          target: finiteTarget,
          scaleMax,
          formattedValue,
          formattedTarget,
          completionPercent,
          completionLabel,
          barWidthPercent: `${barPercent}%` as `${number}%`,
          targetPositionPercent: targetPercent !== undefined ? (`${targetPercent}%` as `${number}%`) : undefined,
          isAchieved,
          ranges,
          palette: entry.palette
        }
      })
    },
    []
  )
}
