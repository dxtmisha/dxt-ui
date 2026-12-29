import { computedByLanguage } from '@dxtmisha/functional'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import type { ChartReferenceLineItem } from './basicTypes'
import type { ChartReferenceLineProps } from './props'

/**
 * Computes positioned horizontal reference threshold lines and badge labels.
 *
 * Вычисляет позиционированные горизонтальные опорные линии и их подписи.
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

  /** Computed list of reference line render items / Вычисляемый список опорных линий */
  readonly items = computedByLanguage<ChartReferenceLineItem[], ChartReferenceLineItem[]>(
    () => {
      const context = this.context()
      const points = this.props.data !== undefined
        ? context.toCoordinates(this.props.data)
        : context.getSeriesByName(this.props.name ?? 'reference')

      const result: ChartReferenceLineItem[] = []

      points.forEach((point, index) => {
        if (point.percentNumberY < 0 || point.percentNumberY > 100) {
          return
        }

        const rawLabel = point.label
        const label = this.props.showLabel !== false
          && rawLabel !== undefined
          && rawLabel !== null
          && String(rawLabel).length > 0
          ? String(rawLabel)
          : undefined

        result.push({
          key: `${this.props.name ?? 'reference'}-reference-${index}`,
          percentY: point.percentY,
          label
        })
      })

      return result
    },
    []
  )
}
