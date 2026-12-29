import { computed } from 'vue'
import { isFilled } from '@dxtmisha/functional-basic'

import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartSeriesLollipopLabelItem } from './basicTypes'
import type { ChartSeriesLollipopItems } from './ChartSeriesLollipopItems'
import type { ChartSeriesLollipopProps } from './props'

/**
 * Computes positioned value labels for ChartSeriesLollipop.
 *
 * Вычисляет позиционированные подписи значений для ChartSeriesLollipop.
 */
export class ChartSeriesLollipopLabels {
  /**
   * Constructor for ChartSeriesLollipopLabels.
   *
   * Конструктор для ChartSeriesLollipopLabels.
   * @param props component properties / свойства компонента
   * @param items lazy getter for ChartSeriesLollipopItems / ленивый геттер для ChartSeriesLollipopItems
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesLollipopProps>,
    protected readonly items: () => ChartSeriesLollipopItems
  ) {}

  /** Visible lollipop value labels / Видимые подписи значений lollipop */
  readonly itemsList = computed<ChartSeriesLollipopLabelItem[]>(() => {
    const itemsHelper = this.items()
    const list = itemsHelper.items.value

    if (list.length === 0) {
      return []
    }

    const visibilityMode = itemsHelper.getLabelVisibility()
    const result: ChartSeriesLollipopLabelItem[] = []

    list.forEach((entry, index) => {
      const isVisible = entry.showLabel !== undefined
        ? entry.showLabel
        : ChartMath.isIndexVisible(index, list.length, visibilityMode)

      if (!isVisible || !isFilled(entry.label)) {
        return
      }

      result.push({
        key: `label-${entry.key}`,
        label: entry.label,
        percentX: entry.percentX,
        percentY: entry.percentY,
        sizePx: entry.sizePx,
        isNegative: entry.isNegative,
        priority: entry.showLabel === true,
        palette: entry.palette
      })
    })

    return result
  })
}
