import { getCurrentInstance, useId } from 'vue'
import { getElementId } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import type { ChartSeriesLineProps } from './props'

/**
 * Manages deterministic SSR-safe SVG linear gradient IDs and orientation for ChartSeriesLine.
 *
 * Управляет детерминированными SSR-безопасными ID и ориентацией SVG-градиентов для ChartSeriesLine.
 */
export class ChartSeriesLineGradient {
  /** Deterministic ID for the area fill gradient / Детерминированный ID градиента заливки области */
  readonly areaGradientId: string

  /** Deterministic ID for the line stroke gradient / Детерминированный ID градиента обводки линии */
  readonly lineGradientId: string

  /**
   * Constructor for ChartSeriesLineGradient.
   *
   * Конструктор для ChartSeriesLineGradient.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesLineProps>,
    protected readonly context: () => ChartContextInclude
  ) {
    const baseId = getCurrentInstance() ? useId() : getElementId()

    this.areaGradientId = `${baseId}-area`
    this.lineGradientId = `${baseId}-line`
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
   * Checks whether a multi-palette gradient stroke is configured.
   *
   * Проверяет, задан ли градиент линии из нескольких палитр.
   * @returns true if two palette stops are configured / true, если заданы две палитры
   */
  hasPaletteGradient(): boolean {
    return Boolean(this.props.paletteGradient && this.props.paletteGradient.length === 2)
  }
}
