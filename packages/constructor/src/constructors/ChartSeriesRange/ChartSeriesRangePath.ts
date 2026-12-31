import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'

import { ChartSeriesPathAbstract } from '../../classes/Chart/ChartSeriesPathAbstract'
import type { ChartCoordinateItem, ChartCoordinateList, ChartPoint2D } from '../../types/chartTypes'
import type { ChartSeriesRangeProps } from './props'

/**
 * Computes upper/lower range band coordinates and SVG paths for ChartSeriesRange.
 *
 * Вычисляет координаты верхней/нижней границ диапазона и SVG-пути для ChartSeriesRange.
 */
export class ChartSeriesRangePath extends ChartSeriesPathAbstract<ChartSeriesRangeProps, ChartCoordinateItem> {
  /** Transformed coordinate items for the range series / Преобразованные точки координат серии диапазона */
  readonly points = computedByLanguage<ChartCoordinateList, ChartCoordinateList>(
    () => {
      const context = this.context()

      return this.props.data !== undefined
        ? context.toCoordinates(this.props.data, 'range')
        : context.getSeriesByName(this.props.name ?? 'range')
    },
    []
  )

  /** SVG path `d` attribute closing the upper and lower band curves / Атрибут `d` SVG-пути, замыкающего верхнюю и нижнюю границы полосы */
  readonly areaPath = computed<string>(() => {
    const runs = this.runs.value

    if (runs.length === 0) {
      return ''
    }

    const isDirectionX = this.context().getDirection() === 'x'
    const upperPaths = this.upperPaths.value

    return runs.map((run, index) => this.buildAreaPath(
      upperPaths[index],
      run.map(point => this.getLowerPoint(point, isDirectionX)).reverse(),
      isDirectionX
    )).join(' ')
  })

  /** SVG path `d` attribute for the upper boundary line / Атрибут `d` SVG-пути верхней границы полосы */
  readonly upperBoundaryPath = computed<string>(() => this.upperPaths.value.join(' '))

  /** SVG path `d` attribute for the lower boundary line / Атрибут `d` SVG-пути нижней границы полосы */
  readonly lowerBoundaryPath = computed<string>(() => {
    const runs = this.runs.value

    if (runs.length === 0) {
      return ''
    }

    const isDirectionX = this.context().getDirection() === 'x'

    return runs
      .map(run => this.buildPathFromPoints(
        run.map(point => this.getLowerPoint(point, isDirectionX)),
        isDirectionX,
        true
      ))
      .join(' ')
  })

  /**
   * Effective SVG boundary stroke width in CSS pixels (paired with `vector-effect: non-scaling-stroke`).
   *
   * Эффективная толщина линии границы SVG в пикселях CSS (в паре с `vector-effect: non-scaling-stroke`).
   * @returns stroke width / толщина линии
   */
  get strokeWidth(): number {
    return 1.5
  }

  /**
   * Resolves the upper boundary coordinate for a point.
   *
   * Возвращает координату верхней границы точки.
   * @param point transformed coordinate item / преобразованная точка координат
   * @param isDirectionX whether primary axis is horizontal / горизонтальна ли основная ось
   * @returns upper 2D coordinate / верхняя 2D-координата
   */
  protected getUpperPoint(
    point: ChartCoordinateItem,
    isDirectionX: boolean
  ): ChartPoint2D {
    return isDirectionX
      ? { x: point.valueX, y: Math.min(point.valueY, point.valueMinY) }
      : { x: Math.max(point.valueX, point.valueMinX), y: point.valueY }
  }

  /**
   * Resolves the lower boundary coordinate for a point.
   *
   * Возвращает координату нижней границы точки.
   * @param point transformed coordinate item / преобразованная точка координат
   * @param isDirectionX whether primary axis is horizontal / горизонтальна ли основная ось
   * @returns lower 2D coordinate / нижняя 2D-координата
   */
  protected getLowerPoint(
    point: ChartCoordinateItem,
    isDirectionX: boolean
  ): ChartPoint2D {
    return isDirectionX
      ? { x: point.valueX, y: Math.max(point.valueY, point.valueMinY) }
      : { x: Math.min(point.valueX, point.valueMinX), y: point.valueY }
  }

  /**
   * Splits valid points into contiguous runs around null gaps unless `connectNulls` is enabled.
   *
   * Разделяет валидные точки на непрерывные сегменты по пропускам null, если не включён `connectNulls`.
   * @returns array of contiguous point runs / массив непрерывных сегментов точек
   */
  protected getContiguousRuns(): ChartCoordinateItem[][] {
    return this.splitRuns(this.points.value, point => point.isNull)
  }
}
