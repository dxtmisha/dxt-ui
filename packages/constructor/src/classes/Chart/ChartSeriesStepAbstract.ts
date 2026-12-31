import { ChartSeriesGeometryAbstract } from './ChartSeriesGeometryAbstract'

/**
 * Measures spacing between categories for series with sized SVG marks.
 *
 * Измеряет расстояние между категориями для расчёта размеров SVG-элементов серии.
 */
export abstract class ChartSeriesStepAbstract<Props> extends ChartSeriesGeometryAbstract<Props> {
  /**
   * Axis fraction used when there is no pair of distinct coordinates.
   *
   * Доля оси при отсутствии пары различных координат.
   * @returns single category fraction / доля одной категории
   */
  protected get singleStepRatio(): number {
    return 0.25
  }

  /**
   * Resolves minimum step distance between distinct category coordinates.
   *
   * Вычисляет минимальный шаг между уникальными позициями категорий.
   * @param coordinates category SVG coordinates / координаты категорий SVG
   * @param totalSize total axis length in SVG units / полная длина оси в единицах SVG
   * @returns step size / размер шага
   */
  protected resolveStep(
    coordinates: readonly number[],
    totalSize: number
  ): number {
    const rounded = new Set<number>()

    for (const value of coordinates) {
      rounded.add(Math.round(value * 1000) / 1000)
    }

    const unique = Array.from(rounded).sort((first, second) => first - second)

    if (unique.length < 2) {
      return totalSize * this.singleStepRatio
    }

    let minimumGap = Number.POSITIVE_INFINITY

    for (let index = 1; index < unique.length; index++) {
      const gap = unique[index] - unique[index - 1]

      if (gap > 0.001 && gap < minimumGap) {
        minimumGap = gap
      }
    }

    return Number.isFinite(minimumGap) ? minimumGap : totalSize / unique.length
  }
}
