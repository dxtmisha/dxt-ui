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

    const seriesCount = this.barItems().seriesCount.value

    if (seriesCount > 1 && !this.props.overlaid) {
      return []
    }

    const points = this.barItems().points.value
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
        isVisible: this.isIndexVisible(index, points.length, visibilityMode)
      })
    })

    return result
  })

  /**
   * Checks whether a label index is visible for the given visibility mode.
   *
   * Проверяет, видима ли подпись с указанным индексом в текущем режиме отображения.
   * @param index point index / индекс точки
   * @param length total number of points / общее число точек
   * @param visibilityMode visibility mode / режим отображения
   * @returns true if visible / true, если подпись видима
   */
  protected isIndexVisible(
    index: number,
    length: number,
    visibilityMode: string
  ): boolean {
    if (visibilityMode === 'all') {
      return true
    }

    if (visibilityMode === 'edge') {
      return index === 0 || index === length - 1
    }

    if (visibilityMode === 'start') {
      return index === 0
    }

    if (visibilityMode === 'end') {
      return index === length - 1
    }

    return false
  }
}
