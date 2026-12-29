import { computed } from 'vue'
import { isFilled } from '@dxtmisha/functional-basic'

import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartSeriesWaterfallLabelItem } from './basicTypes'
import type { ChartSeriesWaterfallItems } from './ChartSeriesWaterfallItems'
import type { ChartSeriesWaterfallProps } from './props'

/**
 * Computes positioned delta and total labels for ChartSeriesWaterfall.
 *
 * Вычисляет позиционированные подписи дельт и итогов для ChartSeriesWaterfall.
 */
export class ChartSeriesWaterfallLabels {
  /**
   * Constructor for ChartSeriesWaterfallLabels.
   *
   * Конструктор для ChartSeriesWaterfallLabels.
   * @param props component properties / свойства компонента
   * @param items lazy getter for ChartSeriesWaterfallItems / ленивый геттер для ChartSeriesWaterfallItems
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesWaterfallProps>,
    protected readonly items: () => ChartSeriesWaterfallItems
  ) {}

  /** Visible waterfall value labels / Видимые подписи значений waterfall */
  readonly itemsList = computed<ChartSeriesWaterfallLabelItem[]>(() => {
    const itemsHelper = this.items()
    const list = itemsHelper.items.value

    if (list.length === 0) {
      return []
    }

    const visibilityMode = itemsHelper.getLabelVisibility()
    const result: ChartSeriesWaterfallLabelItem[] = []

    list.forEach((entry, index) => {
      const isVisible = entry.showLabel !== undefined
        ? entry.showLabel
        : ChartMath.isIndexVisible(index, list.length, visibilityMode)

      if (!isVisible || !isFilled(entry.label)) {
        return
      }

      result.push({
        key: `label-${entry.key}`,
        status: entry.status,
        label: entry.label,
        percentX: entry.percentX,
        percentY: entry.percentY,
        priority: entry.showLabel === true || entry.status === 'total',
        palette: entry.palette
      })
    })

    return result
  })
}
