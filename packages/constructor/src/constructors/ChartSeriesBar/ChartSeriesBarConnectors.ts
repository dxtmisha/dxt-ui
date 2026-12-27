import { computed } from 'vue'
import type { DesignName } from '@dxtmisha/functional'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import type { ChartSeriesBarConnectorItem, ChartSeriesBarItem } from './basicTypes'
import type { ChartSeriesBarItems } from './ChartSeriesBarItems'
import type { ChartSeriesBarProps } from './props'

/**
 * Generates connecting trapezoid polygons between adjacent bars when `showConnectors` is enabled.
 *
 * Формирует соединительные трапеции между соседними столбцами в режиме `showConnectors`.
 */
export class ChartSeriesBarConnectors {
  /**
   * Constructor for ChartSeriesBarConnectors.
   *
   * Конструктор для ChartSeriesBarConnectors.
   * @param props component properties / свойства компонента
   * @param naming component naming helper / помощник именования компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   * @param barItems lazy getter for ChartSeriesBarItems / ленивый геттер для ChartSeriesBarItems
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesBarProps>,
    protected readonly naming: DesignName,
    protected readonly context: () => ChartContextInclude,
    protected readonly barItems: () => ChartSeriesBarItems
  ) {}

  /**
   * Checks whether connector ribbons should be computed.
   *
   * Проверяет, нужно ли вычислять соединительные ленты.
   * @param props component properties / свойства компонента
   * @returns true if showConnectors is enabled / true, если включён режим showConnectors
   */
  static is(props?: Readonly<ChartSeriesBarProps>): boolean {
    return Boolean(props?.showConnectors)
  }

  /** Computed list of connector trapezoid descriptors / Вычисляемый список соединительных трапеций */
  readonly items = computed<ChartSeriesBarConnectorItem[]>(() => {
    const context = this.context()

    if (!this.props.showConnectors || context.getDirection() !== 'x') {
      return []
    }

    const bars = this.barItems().items.value
    const width = context.getWidth()
    const height = context.getHeight()

    if (width <= 0 || height <= 0) {
      return []
    }

    const shiftVar = `var(${this.naming.getStyle('connectorShift')}, 0px)`
    const endVar = `var(${this.naming.getStyle('connectorEnd')}, 0px)`
    const polygons = `0,0 ${width},0 ${width},${height} 0,${height}`
    const result: ChartSeriesBarConnectorItem[] = []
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
