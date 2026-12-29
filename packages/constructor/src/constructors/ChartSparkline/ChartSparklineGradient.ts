import { useId } from 'vue'

import type { ChartSparklineProps } from './props'

/**
 * Generates an SSR-safe unique SVG linearGradient ID for ChartSparkline area fills.
 *
 * Генерирует SSR-безопасный уникальный ID градиента SVG для заливки ChartSparkline.
 */
export class ChartSparklineGradient {
  /**
   * Checks whether area gradient fill is enabled.
   *
   * Проверяет, включена ли градиентная заливка области.
   * @param props component properties / свойства компонента
   * @returns true when variant is `'area'` / true, если variant равен `'area'`
   */
  static is(props: Readonly<ChartSparklineProps>): boolean {
    return props.variant === 'area'
  }

  /** Deterministic SSR-safe gradient identifier / Детерминированный SSR-безопасный идентификатор градиента */
  readonly id: string

  /**
   * Constructor for ChartSparklineGradient.
   *
   * Конструктор для ChartSparklineGradient.
   */
  constructor() {
    this.id = `chart-sparkline-gradient-${useId()}`
  }

  /**
   * Returns CSS/SVG `url(#id)` fill reference.
   *
   * Возвращает ссылку заливки `url(#id)`.
   * @returns SVG fill URL / URL заливки SVG
   */
  get fillUrl(): string {
    return `url(#${this.id})`
  }
}
