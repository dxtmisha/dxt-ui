import { computed } from 'vue'
import { isFilled } from '@dxtmisha/functional-basic'

import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartSeriesHeatmapLabelItem } from './basicTypes'
import type { ChartSeriesHeatmapCells } from './ChartSeriesHeatmapCells'
import type { ChartSeriesHeatmapProps } from './props'

/**
 * Computes centered value label items for ChartSeriesHeatmap.
 *
 * Вычисляет центрированные подписи значений ячеек для ChartSeriesHeatmap.
 */
export class ChartSeriesHeatmapLabels {
  /**
   * Constructor for ChartSeriesHeatmapLabels.
   *
   * Конструктор для ChartSeriesHeatmapLabels.
   * @param props component properties / свойства компонента
   * @param cells lazy getter for ChartSeriesHeatmapCells / ленивый геттер для ChartSeriesHeatmapCells
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesHeatmapProps>,
    protected readonly cells: () => ChartSeriesHeatmapCells
  ) {}

  /** Visible heatmap label items / Видимые подписи ячеек тепловой карты */
  readonly items = computed<ChartSeriesHeatmapLabelItem[]>(() => {
    const cellsHelper = this.cells()
    const list = cellsHelper.items.value

    if (list.length === 0) {
      return []
    }

    const visibilityMode = cellsHelper.getLabelVisibility()
    const result: ChartSeriesHeatmapLabelItem[] = []

    list.forEach((cell, index) => {
      const isVisible = cell.showLabel !== undefined
        ? cell.showLabel
        : ChartMath.isIndexVisible(index, list.length, visibilityMode)

      if (!isVisible || !isFilled(cell.label)) {
        return
      }

      result.push({
        key: `label-${cell.key}`,
        label: cell.label,
        percentX: cell.percentX,
        percentY: cell.percentY,
        priority: cell.showLabel === true,
        palette: cell.palette
      })
    })

    return result
  })
}
