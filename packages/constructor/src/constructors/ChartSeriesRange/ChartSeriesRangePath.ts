import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartCoordinateItem, ChartCoordinateList, ChartPoint2D } from '../../types/chartTypes'
import type { ChartSeriesRangeProps } from './props'

/**
 * Computes upper/lower range band coordinates and SVG paths for ChartSeriesRange.
 *
 * Вычисляет координаты верхней/нижней границ диапазона и SVG-пути для ChartSeriesRange.
 */
export class ChartSeriesRangePath {
  /**
   * Constructor for ChartSeriesRangePath.
   *
   * Конструктор для ChartSeriesRangePath.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesRangeProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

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
    const runs = this.getContiguousRuns()

    if (runs.length === 0) {
      return ''
    }

    const isDirectionX = this.context().getDirection() === 'x'
    const paths: string[] = []

    for (const run of runs) {
      const upperPoints = run.map(point => this.getUpperPoint(point, isDirectionX))
      const lowerPoints = run.map(point => this.getLowerPoint(point, isDirectionX)).reverse()
      const upperPath = this.buildPathFromPoints(upperPoints, isDirectionX, true)
      const firstLower = lowerPoints[0]
      const lowerPath = this.buildPathFromPoints(lowerPoints, isDirectionX, false)

      paths.push(`${upperPath} L${firstLower.x},${firstLower.y} ${lowerPath} Z`)
    }

    return paths.join(' ')
  })

  /** SVG path `d` attribute for the upper boundary line / Атрибут `d` SVG-пути верхней границы полосы */
  readonly upperBoundaryPath = computed<string>(() => {
    const runs = this.getContiguousRuns()

    if (runs.length === 0) {
      return ''
    }

    const isDirectionX = this.context().getDirection() === 'x'

    return runs
      .map(run => this.buildPathFromPoints(
        run.map(point => this.getUpperPoint(point, isDirectionX)),
        isDirectionX,
        true
      ))
      .join(' ')
  })

  /** SVG path `d` attribute for the lower boundary line / Атрибут `d` SVG-пути нижней границы полосы */
  readonly lowerBoundaryPath = computed<string>(() => {
    const runs = this.getContiguousRuns()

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
   * SVG viewBox attribute string.
   *
   * Строка атрибута SVG viewBox.
   * @returns SVG viewBox string / строка SVG viewBox
   */
  get viewBox(): string {
    return this.context().getViewBox()
  }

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
   * Checks whether the series has at least one non-null point.
   *
   * Проверяет, содержит ли серия хотя бы одну валидную точку.
   * @returns true if at least one non-null point exists / true при наличии валидных точек
   */
  hasPoints(): boolean {
    return this.points.value.some(point => !point.isNull)
  }

  /**
   * Checks whether the resolved SVG viewport has positive dimensions.
   *
   * Проверяет, имеет ли область SVG положительные размеры.
   * @returns true when width and height are greater than zero / true, если ширина и высота больше нуля
   */
  hasViewBox(): boolean {
    const context = this.context()

    return context.getWidth() > 0 && context.getHeight() > 0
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
    const list = this.points.value

    if (list.length === 0) {
      return []
    }

    if (this.props.connectNulls) {
      const valid = list.filter(point => !point.isNull)

      return valid.length > 0 ? [valid] : []
    }

    const runs: ChartCoordinateItem[][] = []
    let currentRun: ChartCoordinateItem[] = []

    for (const point of list) {
      if (point.isNull) {
        if (currentRun.length > 0) {
          runs.push(currentRun)
          currentRun = []
        }

        continue
      }

      currentRun.push(point)
    }

    if (currentRun.length > 0) {
      runs.push(currentRun)
    }

    return runs
  }

  /**
   * Builds an SVG path string connecting ordered 2D points using the active curve mode.
   *
   * Строит строку SVG-пути по упорядоченному списку координат согласно выбранному режиму кривой.
   * @param coordinates ordered 2D coordinates / упорядоченные 2D-координаты
   * @param isDirectionX whether primary axis is horizontal / горизонтальна ли основная ось
   * @param includeMoveTo whether to prepend `M` for the first point / добавлять ли команду `M` в начале
   * @returns SVG path commands string / строка команд SVG-пути
   */
  protected buildPathFromPoints(
    coordinates: ChartPoint2D[],
    isDirectionX: boolean,
    includeMoveTo: boolean
  ): string {
    const segments: string[] = []

    coordinates.forEach((item, index) => {
      if (index === 0) {
        if (includeMoveTo) {
          segments.push(`M${item.x},${item.y}`)
        }

        return
      }

      const previous = coordinates[index - 1]

      switch (this.props.curve) {
        case 'linear':
          segments.push(`L${item.x},${item.y}`)
          break
        case 'step':
          if (isDirectionX) {
            const middleX = (previous.x + item.x) / 2
            segments.push(`H${middleX} V${item.y} H${item.x}`)
          } else {
            const middleY = (previous.y + item.y) / 2
            segments.push(`V${middleY} H${item.x} V${item.y}`)
          }
          break
        case 'stepBefore':
          if (isDirectionX) {
            segments.push(`V${item.y} H${item.x}`)
          } else {
            segments.push(`H${item.x} V${item.y}`)
          }
          break
        case 'stepAfter':
          if (isDirectionX) {
            segments.push(`H${item.x} V${item.y}`)
          } else {
            segments.push(`V${item.y} H${item.x}`)
          }
          break
        default: {
          const { pointFirst, pointSecond } = ChartMath.getControlPoints(item, previous)

          segments.push(
            `C${pointFirst.x},${pointFirst.y} ${pointSecond.x},${pointSecond.y} ${item.x},${item.y}`
          )
          break
        }
      }
    })

    return segments.join(' ')
  }
}
