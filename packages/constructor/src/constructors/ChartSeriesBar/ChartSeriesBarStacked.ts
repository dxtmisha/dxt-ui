import { computed } from 'vue'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import type { ChartSeriesBarItem, ChartSeriesBarStackedItem } from './basicTypes'
import type { ChartSeriesBarItems } from './ChartSeriesBarItems'
import type { ChartSeriesBarProps } from './props'

/**
 * Generates connecting trapezoid polygons between adjacent stacked bars.
 *
 * Формирует соединительные трапеции между соседними столбцами в режиме isStacked.
 */
export class ChartSeriesBarStacked {
  /**
   * Constructor for ChartSeriesBarStacked.
   *
   * Конструктор для ChartSeriesBarStacked.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   * @param items lazy getter for ChartSeriesBarItems / ленивый геттер для ChartSeriesBarItems
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesBarProps>,
    protected readonly context: () => ChartContextInclude,
    protected readonly items: () => ChartSeriesBarItems
  ) {}

  /**
   * Checks whether stacked connector ribbons should be computed.
   *
   * Проверяет, нужно ли вычислять соединительные ленты.
   * @param props component properties / свойства компонента
   * @returns true if isStacked is enabled / true, если включён режим isStacked
   */
  static is(props?: Readonly<ChartSeriesBarProps>): boolean {
    return Boolean(props?.isStacked)
  }

  /** Computed list of connector trapezoid descriptors / Вычисляемый список соединительных трапеций */
  readonly list = computed<ChartSeriesBarStackedItem[]>(() => {
    const context = this.context()

    if (!this.props.isStacked || context.getDirection() !== 'x') {
      return []
    }

    const bars = this.items().bars.value
    const width = context.getWidth()
    const height = context.getHeight()
    const shiftVar = 'var(--chart-series-bar-stacked-shift, 0px)'
    const endVar = 'var(--chart-series-bar-stacked-end, 0px)'
    const polygons = `0,0 ${width},0 ${width},${height} 0,${height}`
    const result: ChartSeriesBarStackedItem[] = []
    let previousBar: ChartSeriesBarItem | undefined

    for (const bar of bars) {
      if (previousBar) {
        const leftY = this.parsePercent(previousBar.y)
        const rightY = this.parsePercent(bar.y)
        const clip = `polygon(`
          + `calc(${previousBar.x} + ${shiftVar}) ${previousBar.y}, `
          + `calc(${bar.x} - ${shiftVar}) ${bar.y}, `
          + `calc(${bar.x} - ${shiftVar}) calc(${rightY + bar.sizeNumber}% - ${endVar}), `
          + `calc(${previousBar.x} + ${shiftVar}) calc(${leftY + previousBar.sizeNumber}% - ${endVar})`
          + `)`

        result.push({
          key: `${previousBar.id}-${bar.id}`,
          points: polygons,
          clip,
          isStart: bar.isStart,
          isEnd: bar.isEnd
        })
      }

      previousBar = bar
    }

    return result
  })

  /**
   * Parses a CSS percentage string into a finite number.
   *
   * Преобразует строку процентов CSS в конечное число.
   * @param value percentage string / строка процентов
   * @returns numeric percentage / числовой процент
   */
  protected parsePercent(value: `${number}%`): number {
    const parsed = Number.parseFloat(value)

    return Number.isFinite(parsed) ? parsed : 0
  }
}
