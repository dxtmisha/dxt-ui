import { computed } from 'vue'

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

    if (visibilityMode === 'none' || this.props.variant === 'subtle') {
      return []
    }

    const list = this.path().points.value
    const result: ChartSeriesLineLabelItem[] = []

    list.forEach((point, index) => {
      if (
        point.showLabel === false
        || point.percentNumberX < 0
        || point.percentNumberX > 100
      ) {
        return
      }

      result.push({
        key: `${this.props.name ?? 'line'}-label-${index}`,
        label: point.labelByAxis,
        percentX: point.percentX,
        percentY: point.percentY,
        priority: index === 0 || index === list.length - 1,
        isVisible: this.isIndexVisible(index, list.length, visibilityMode)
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
