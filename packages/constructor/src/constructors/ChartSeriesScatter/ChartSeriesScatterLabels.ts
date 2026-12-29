import { computed } from 'vue'

import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartSeriesScatterLabelItem } from './basicTypes'
import type { ChartSeriesScatterPoints } from './ChartSeriesScatterPoints'
import type { ChartSeriesScatterProps } from './props'

/**
 * Computes positioned value labels for ChartSeriesScatter points.
 *
 * Вычисляет позиционированные подписи значений для точек ChartSeriesScatter.
 */
export class ChartSeriesScatterLabels {
  /**
   * Constructor for ChartSeriesScatterLabels.
   *
   * Конструктор для ChartSeriesScatterLabels.
   * @param props component properties / свойства компонента
   * @param points lazy getter for ChartSeriesScatterPoints / ленивый геттер для ChartSeriesScatterPoints
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesScatterProps>,
    protected readonly points: () => ChartSeriesScatterPoints
  ) {}

  /** Computed positioned label items / Вычисляемый список позиционированных подписей */
  readonly items = computed<ChartSeriesScatterLabelItem[]>(() => {
    const pointsHelper = this.points()
    const list = pointsHelper.coordinates.value
    const pointItems = pointsHelper.items.value
    const visibilityMode = pointsHelper.getLabelVisibility()
    const seriesName = this.props.name ?? 'scatter'
    const result: ChartSeriesScatterLabelItem[] = []
    let validIndex = 0

    list.forEach((point, index) => {
      if (
        point.isNull
        || point.percentNumberX < 0
        || point.percentNumberX > 100
        || point.percentNumberY < 0
        || point.percentNumberY > 100
      ) {
        return
      }

      const sizePx = pointItems[validIndex]?.sizePx ?? '10px'
      validIndex += 1

      const visible = point.showLabel !== undefined
        ? point.showLabel
        : ChartMath.isIndexVisible(index, list.length, visibilityMode)

      if (!visible || !point.labelByAxis) {
        return
      }

      result.push({
        key: `${seriesName}-label-${index}`,
        label: point.labelByAxis,
        percentX: point.percentX,
        percentY: point.percentY,
        sizePx,
        priority: index === 0 || index === list.length - 1,
        palette: point.palette
      })
    })

    return result
  })
}
