import { computedByLanguage } from '@dxtmisha/functional'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import type { ChartReferenceLineRenderedItem } from './basicTypes'
import type { ChartReferenceLineProps } from './props'

/**
 * Computes positioned horizontal guideline thresholds and badge labels.
 *
 * Вычисляет позиционированные горизонтальные линии-направляющие и их подписи.
 */
export class ChartReferenceLineItems {
  /**
   * Constructor for ChartReferenceLineItems.
   *
   * Конструктор для ChartReferenceLineItems.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartReferenceLineProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Computed list of guideline render items / Вычисляемый список линий-направляющих */
  readonly items = computedByLanguage<ChartReferenceLineRenderedItem[], ChartReferenceLineRenderedItem[]>(
    () => {
      const context = this.context()
      const points = this.props.data !== undefined
        ? context.toCoordinates(this.props.data)
        : context.getSeriesByName(this.props.name ?? 'guideline')

      return points.map((point, index) => ({
        key: `${this.props.name ?? 'guideline'}-guideline-${index}`,
        percentY: point.percentY,
        label: this.props.showLabel !== false && point.label !== undefined && point.label !== null
          ? String(point.label)
          : undefined
      }))
    },
    []
  )
}
