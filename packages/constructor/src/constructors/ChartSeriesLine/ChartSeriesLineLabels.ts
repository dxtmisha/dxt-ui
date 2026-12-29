import { computed } from 'vue'

import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartSeriesLineLabelItem } from './basicTypes'
import type { ChartSeriesLinePath } from './ChartSeriesLinePath'
import type { ChartSeriesLineProps } from './props'

/**
 * Computes positioned value labels for ChartSeriesLine points, allowing boundary labels at 0% and 100%.
 *
 * Вычисляет позиционированные подписи значений для точек ChartSeriesLine, сохраняя краевые подписи на 0% и 100%.
 */
export class ChartSeriesLineLabels {
  /**
   * Constructor for ChartSeriesLineLabels.
   *
   * Конструктор для ChartSeriesLineLabels.
   * @param props component properties / свойства компонента
   * @param path lazy getter for ChartSeriesLinePath / ленивый геттер для ChartSeriesLinePath
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesLineProps>,
    protected readonly path: () => ChartSeriesLinePath
  ) {}

  /** Computed list of value label items / Вычисляемый список подписей значений */
  readonly items = computed<ChartSeriesLineLabelItem[]>(() => {
    const visibilityMode = this.path().getLabelVisibility()

    if (visibilityMode === 'none') {
      return []
    }

    const list = this.path().points.value
    const result: ChartSeriesLineLabelItem[] = []

    list.forEach((point, index) => {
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
        key: `${this.props.name ?? 'line'}-label-${index}`,
        label: point.labelByAxis,
        percentX: point.percentX,
        percentY: point.percentY,
        priority: index === 0 || index === list.length - 1,
        isVisible: ChartMath.isIndexVisible(index, list.length, visibilityMode),
        palette: point.palette
      })
    })

    return result
  })
}
