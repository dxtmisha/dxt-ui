import { computed } from 'vue'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartSeriesBarLabelItem } from './basicTypes'
import type { ChartSeriesBarItems } from './ChartSeriesBarItems'
import type { ChartSeriesBarProps } from './props'

/**
 * Computes positioned value labels for ChartSeriesBar columns.
 *
 * Вычисляет позиционированные подписи значений для столбцов ChartSeriesBar.
 */
export class ChartSeriesBarLabels {
  /**
   * Constructor for ChartSeriesBarLabels.
   *
   * Конструктор для ChartSeriesBarLabels.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   * @param barItems lazy getter for ChartSeriesBarItems / ленивый геттер для ChartSeriesBarItems
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesBarProps>,
    protected readonly context: () => ChartContextInclude,
    protected readonly barItems: () => ChartSeriesBarItems
  ) {}

  /** Computed list of bar value labels / Вычисляемый список подписей значений столбцов */
  readonly items = computed<ChartSeriesBarLabelItem[]>(() => {
    const context = this.context()
    const visibilityMode = this.props.labelVisibility ?? context.getLabelVisibility() ?? 'all'

    if (visibilityMode === 'none' || context.isStacked()) {
      return []
    }

    const seriesCount = this.barItems().seriesCount

    if (seriesCount > 1 && !this.props.overlaid) {
      return []
    }

    const points = this.barItems().points.value
    const result: ChartSeriesBarLabelItem[] = []

    points.forEach((point, index) => {
      if (
        point.isNull
        || point.showLabel === false
        || point.percentNumberX < 0
        || point.percentNumberX > 100
        || point.percentNumberY < 0
        || point.percentNumberY > 100
      ) {
        return
      }

      result.push({
        key: `${this.props.name ?? 'bar'}-label-${index}`,
        label: point.labelByAxis,
        percentX: point.percentX,
        percentY: point.percentY,
        isNegative: point.isNegative,
        priority: index === 0 || index === points.length - 1,
        isVisible: ChartMath.isIndexVisible(index, points.length, visibilityMode),
        palette: point.palette
      })
    })

    return result
  })
}
