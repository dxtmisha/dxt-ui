import { getCurrentInstance, useId } from 'vue'
import { getElementId } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import type { ChartSeriesBarProps } from './props'

/**
 * Manages deterministic SSR-safe SVG linear gradient ID and orientation for ChartSeriesBar.
 *
 * Управляет детерминированным SSR-безопасным ID и ориентацией SVG-градиента для ChartSeriesBar.
 */
export class ChartSeriesBarGradient {
  /** Deterministic ID for the bar fill gradient / Детерминированный ID градиента заливки столбцов */
  readonly barGradientId: string

  /**
   * Checks whether bar gradient fill is enabled.
   *
   * Проверяет, включена ли градиентная заливка столбцов.
   * @param props component properties / свойства компонента
   * @returns true if barStyle is gradient / true, если выбран градиентный стиль столбцов
   */
  static is(props: Readonly<ChartSeriesBarProps>): boolean {
    return props.barStyle === 'gradient'
  }

  /**
   * Constructor for ChartSeriesBarGradient.
   *
   * Конструктор для ChartSeriesBarGradient.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesBarProps>,
    protected readonly context: () => ChartContextInclude
  ) {
    const baseId = getCurrentInstance() ? useId() : getElementId()

    this.barGradientId = `${baseId}-bar`
  }

  /**
   * SVG gradientTransform rotation matching axis direction.
   *
   * Поворот SVG gradientTransform согласно направлению оси.
   * @returns SVG rotate transform string / строка поворота SVG
   */
  get gradientTransform(): string {
    const angle = this.context().getDirection() === 'x' ? '90' : '0'

    return `rotate(${angle})`
  }

  /**
   * Checks whether bar gradient fill is currently active.
   *
   * Проверяет, активна ли градиентная заливка столбцов.
   * @returns true if barStyle is gradient / true, если выбран градиентный стиль столбцов
   */
  isActive(): boolean {
    return ChartSeriesBarGradient.is(this.props)
  }
}
