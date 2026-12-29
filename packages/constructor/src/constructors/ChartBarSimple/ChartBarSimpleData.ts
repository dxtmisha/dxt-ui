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

  /** Processed list of formatted bar items with optional overflow summary / Обработанный список столбцов с необязательным остатком */
  readonly items = computedByLanguage<ChartBarSimpleFormattedItem[], ChartBarSimpleFormattedItem[]>(
    () => {
      const intl = new GeoIntl()
      const maxItems = this.props.maxItems ?? 999
      const allowed = Math.min(maxItems, this.allowedCount)
      const source = this.props.data ?? []
      if (source.length === 0) {
        return []
      }
      const shouldCollapse = source.length - allowed > 1 || (source.length > maxItems && source.length > 1)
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
        const isOverflow = overflowCount > 0 && index === visible.length - 1
        const formattedValue = this.props.showPercent && sumValue > 0
          ? intl.percentBy100(
              toPercentBy100(sumValue, numericValue),
              { minimumFractionDigits: 2 }
            )
          : (entry.valueLabel ?? intl.number(numericValue))
        const percentValue = maxValue > 0 ? toPercentBy100(maxValue, numericValue) : 0

        return {
          ...entry,
          key: isOverflow ? 'overflow' : `bar-${index}-${entry.label ?? numericValue}`,
          formattedValue,
          percent: `${Math.max(0, percentValue)}%`,
          isOverflow
        }
      })
    },
    []
  )

  /**
   * Maximum number of bars that fit within current container width (vertical orientation).
   * In horizontal orientation, rows stack vertically and are limited only by `maxItems`.
   *
   * Максимальное число столбцов, помещающихся в текущую ширину (в вертикальной ориентации).
   * В горизонтальной ориентации строки располагаются друг под другом и ограничиваются только `maxItems`.
   * @returns maximum visible bar count / максимальное количество видимых столбцов
   */
  get allowedCount(): number {
    const totalCount = (this.props.data ?? []).length

    if (this.props.orientation === 'horizontal') {
      return totalCount
    }

    const containerWidth = this.size().width
    const minBarWidth = this.props.minBarWidth ?? 34
    const barGap = this.props.barGap ?? 8

    if (totalCount === 0 || containerWidth <= 0 || minBarWidth <= 0) {
      return totalCount
    }

    const totalGap = barGap * (totalCount - 1)
    const availableWidth = containerWidth - totalGap

    if (availableWidth / totalCount < minBarWidth) {
      return Math.max(1, Math.floor(availableWidth / minBarWidth))
    }

    return totalCount
  }
}
