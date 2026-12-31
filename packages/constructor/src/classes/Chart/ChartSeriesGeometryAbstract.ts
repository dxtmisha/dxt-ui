import type { ChartContextInclude } from './ChartContextInclude'

/**
 * Shares the lazy chart context and SVG viewport checks across series.
 *
 * Предоставляет сериям ленивый доступ к контексту графика и проверку размеров SVG.
 */
export abstract class ChartSeriesGeometryAbstract<Props> {
  /**
   * Stores the inputs without resolving the chart context.
   *
   * Сохраняет параметры без обращения к контексту графика.
   * @param props series properties / свойства серии
   * @param context lazy chart context getter / ленивый геттер контекста графика
   */
  constructor(
    protected readonly props: Readonly<Props>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /**
   * SVG viewBox attribute string.
   *
   * Строка атрибута SVG viewBox.
   * @returns SVG viewBox string / строка SVG viewBox
   */
  get viewBox(): string {
    return this.context().getViewBox()
  }

  /**
   * Checks whether the resolved SVG viewport has positive dimensions suitable for a viewBox attribute.
   *
   * Проверяет, имеет ли вычисленная область SVG положительные размеры для атрибута viewBox.
   * @returns true when width and height are greater than zero / true, если ширина и высота больше нуля
   */
  hasViewBox(): boolean {
    const context = this.context()

    return context.getWidth() > 0 && context.getHeight() > 0
  }
}
