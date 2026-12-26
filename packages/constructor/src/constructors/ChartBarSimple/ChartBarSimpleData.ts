import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'
import { GeoIntl, toNumber, toPercentBy100 } from '@dxtmisha/functional-basic'

import type { ChartBarSimpleFormattedItem, ChartBarSimpleItem } from './basicTypes'
import type { ChartBarSimpleSize } from './ChartBarSimpleSize'
import type { ChartBarSimpleProps } from './props'

/**
 * Computes responsive bar collapsing (+N), percentages, and localized value labels for ChartBarSimple.
 *
 * Вычисляет адаптивное сворачивание столбцов (+N), проценты и локализованные подписи значений для ChartBarSimple.
 */
export class ChartBarSimpleData {
  /**
   * Constructor for ChartBarSimpleData.
   *
   * Конструктор для ChartBarSimpleData.
   * @param props component properties / свойства компонента
   * @param size lazy getter for ChartBarSimpleSize / ленивый геттер для ChartBarSimpleSize
   */
  constructor(
    protected readonly props: Readonly<ChartBarSimpleProps>,
    protected readonly size: () => ChartBarSimpleSize
  ) {}

  /** Maximum number of bars that fit within current container width / Максимальное число столбцов, помещающихся в текущую ширину */
  readonly allowedCount = computed<number>(() => {
    const quantity = this.props.data.length
    const containerWidth = this.size().width.value
    const minWidth = this.props.minWidth ?? 34
    const gapWidth = this.props.gapWidth ?? 8

    if (quantity === 0 || containerWidth <= 0 || minWidth <= 0) {
      return quantity
    }

    const totalGap = gapWidth * (quantity - 1)
    const availableWidth = containerWidth - totalGap

    if (availableWidth / quantity < minWidth) {
      return Math.max(1, Math.floor(availableWidth / minWidth))
    }

    return quantity
  })

  /** Processed list of formatted bar items with optional overflow summary / Обработанный список столбцов с необязательным остатком */
  readonly items = computedByLanguage<ChartBarSimpleFormattedItem[], ChartBarSimpleFormattedItem[]>(
    () => {
      const intl = new GeoIntl()
      const maxQuantity = this.props.maxQuantity ?? 999
      const allowed = Math.min(maxQuantity, this.allowedCount.value)
      const source = this.props.data
      const shouldCollapse = source.length - allowed > 1 || (source.length > maxQuantity && source.length > 1)
      const visibleLimit = shouldCollapse ? Math.max(1, allowed - 1) : allowed

      const visible: ChartBarSimpleItem[] = []
      let overflowValue = 0
      let overflowCount = 0

      source.forEach((entry, index) => {
        if (index < visibleLimit) {
          visible.push(entry)
        } else {
          overflowValue += toNumber(entry.value)
          overflowCount += 1
        }
      })

      if (overflowCount > 0) {
        visible.push({
          label: `+${overflowCount}`,
          value: overflowValue,
          palette: 'neutral'
        })
      }

      const maxValue = visible.reduce(
        (maximum, entry) => Math.max(maximum, toNumber(entry.value)),
        0
      )
      const sumValue = visible.reduce(
        (sum, entry) => sum + toNumber(entry.value),
        0
      )

      return visible.map((entry, index) => {
        const numericValue = toNumber(entry.value)
        const isOther = overflowCount > 0 && index === visible.length - 1
        const labelValueFormatted = this.props.isLabelValuePercent && sumValue > 0
          ? intl.percentBy100(
              toPercentBy100(sumValue, numericValue),
              { minimumFractionDigits: 2 }
            )
          : (entry.labelValue ?? intl.number(numericValue))
        const percentValue = maxValue > 0 ? toPercentBy100(maxValue, numericValue) : 0

        return {
          ...entry,
          key: isOther ? 'overflow-other' : `bar-${index}-${entry.label ?? numericValue}`,
          labelValueFormatted,
          percent: `${Math.max(0, percentValue)}%`,
          isOther
        }
      })
    },
    []
  )
}
