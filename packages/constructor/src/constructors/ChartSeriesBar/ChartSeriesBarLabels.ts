import { computed } from 'vue'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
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
   * @param items lazy getter for ChartSeriesBarItems / ленивый геттер для ChartSeriesBarItems
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesBarProps>,
    protected readonly context: () => ChartContextInclude,
    protected readonly items: () => ChartSeriesBarItems
  ) {}

  /** Computed list of bar value labels / Вычисляемый список подписей значений столбцов */
  readonly list = computed<ChartSeriesBarLabelItem[]>(() => {
    const context = this.context()
    const showMode = this.props.showLabel ?? context.getShowItemLabel() ?? 'all'

    if (showMode === 'none' || context.isSum()) {
      return []
    }

    const quantity = this.items().quantitySeries.value

    if (quantity > 1 && !this.props.groupBar) {
      return []
    }

    const points = this.items().points.value
    const result: ChartSeriesBarLabelItem[] = []

    points.forEach((point, index) => {
      if (point.showLabel === false) {
        return
      }

      result.push({
        key: `${this.props.name ?? 'bar'}-label-${index}`,
        label: point.labelByAxis,
        percentX: point.percentX,
        percentY: point.percentY,
        isNegative: point.isNegative,
        priority: index === 0 || index === points.length - 1,
        isVisible: this.isIndexVisible(index, points.length, showMode)
      })
    })

    return result
  })

  /**
   * Checks whether a label index is visible for the given show mode.
   *
   * Проверяет, видима ли подпись с указанным индексом в текущем режиме отображения.
   * @param index point index / индекс точки
   * @param length total number of points / общее число точек
   * @param showMode visibility mode / режим отображения
   * @returns true if visible / true, если подпись видима
   */
  protected isIndexVisible(
    index: number,
    length: number,
    showMode: string
  ): boolean {
    if (showMode === 'all') {
      return true
    }

    if (showMode === 'edge') {
      return index === 0 || index === length - 1
    }

    if (showMode === 'start') {
      return index === 0
    }

    if (showMode === 'end') {
      return index === length - 1
    }

    return false
  }
}
