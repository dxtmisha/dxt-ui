import { computed, type ComputedRef } from 'vue'

import { ChartMath } from './ChartMath'
import { ChartSeriesGeometryAbstract } from './ChartSeriesGeometryAbstract'
import type { ChartCoordinateList, ChartLineCurve, ChartPoint2D } from '../../types/chartTypes'

/**
 * Groups line and range points once per data change and builds their SVG curves.
 *
 * Группирует точки линий и диапазонов при изменении данных и строит их SVG-кривые.
 */
export abstract class ChartSeriesPathAbstract<
  Props extends { curve?: ChartLineCurve, connectNulls?: boolean },
  Entry
> extends ChartSeriesGeometryAbstract<Props> {
  /** Transformed coordinates / Преобразованные координаты */
  abstract readonly points: ComputedRef<ChartCoordinateList>

  /** Runs shared by the fill and boundary paths / Общие сегменты заливки и границ */
  protected readonly runs = computed(() => this.getContiguousRuns())

  /** Upper curves shared by the outline and fill / Верхние кривые для контура и заливки */
  protected readonly upperPaths = computed(() => {
    const runs = this.runs.value

    if (!runs.length) {
      return []
    }

    const isDirectionX = this.context().getDirection() === 'x'

    return runs.map(run => this.buildPathFromPoints(
      run.map(entry => this.getUpperPoint(entry, isDirectionX)),
      isDirectionX,
      true
    ))
  })

  /**
   * Checks whether the series contains at least one non-null point.
   *
   * Проверяет, содержит ли серия хотя бы одну непустую точку.
   * @returns true if at least one non-null point exists / true, если есть хотя бы одна валидная точка
   */
  hasPoints(): boolean {
    return this.points.value.some(point => !point.isNull)
  }

  /**
   * Collects the entries used by this series, including any stacked baselines.
   *
   * Собирает элементы серии с учётом оснований накопительных графиков.
   * @returns contiguous runs / непрерывные сегменты
   */
  protected abstract getContiguousRuns(): Entry[][]

  /**
   * Resolves a line or upper band coordinate.
   *
   * Определяет координату линии или верхней границы диапазона.
   * @param entry series entry / элемент серии
   * @param isDirectionX whether the primary axis is horizontal / горизонтальна ли основная ось
   * @returns curve point / точка кривой
   */
  protected abstract getUpperPoint(entry: Entry, isDirectionX: boolean): ChartPoint2D

  /**
   * Closes an area along its lower edge in the opposite direction.
   *
   * Замыкает область по нижней границе в обратном направлении.
   * @param upperPath upper curve / верхняя кривая
   * @param lowerPoints lower edge in reverse order / нижняя граница в обратном порядке
   * @param isDirectionX whether the primary axis is horizontal / горизонтальна ли основная ось
   * @returns closed SVG path / замкнутый SVG-путь
   */
  protected buildAreaPath(upperPath: string, lowerPoints: readonly ChartPoint2D[], isDirectionX: boolean): string {
    const first = lowerPoints[0]
    const lowerPath = this.buildPathFromPoints(lowerPoints, isDirectionX, false)

    return `${upperPath} L${first.x},${first.y} ${lowerPath} Z`
  }

  /**
   * Builds an SVG path string connecting an ordered list of 2D coordinates according to the active curve mode.
   *
   * Строит строку SVG-пути для упорядоченного списка координат согласно выбранному типу кривой.
   * @param coordinates ordered 2D points / упорядоченные 2D-координаты
   * @param isDirectionX whether primary axis is horizontal / горизонтальна ли основная ось
   * @param includeMoveTo whether to prepend `M` at the first point / добавлять ли `M` в первой точке
   * @returns SVG path commands string / строка команд SVG-пути
   */
  protected buildPathFromPoints(
    coordinates: readonly ChartPoint2D[],
    isDirectionX: boolean,
    includeMoveTo: boolean
  ): string {
    const segments: string[] = []
    const curve = this.props.curve

    coordinates.forEach((item, index) => {
      if (index === 0) {
        if (includeMoveTo) {
          segments.push(`M${item.x},${item.y}`)
        }

        return
      }

      const previous = coordinates[index - 1]

      switch (curve) {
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

  /**
   * Splits entries at gaps or skips missing points when connecting across gaps.
   *
   * Разделяет элементы на сегменты или пропускает отсутствующие точки при соединении разрывов.
   * @param entries ordered series entries / упорядоченные элементы серии
   * @param isGap missing point predicate / проверка отсутствующей точки
   * @returns non-empty runs / непустые сегменты
   */
  protected splitRuns(entries: readonly Entry[], isGap: (entry: Entry) => boolean): Entry[][] {
    const runs: Entry[][] = []
    let current: Entry[] | undefined

    for (const entry of entries) {
      if (isGap(entry)) {
        if (!this.props.connectNulls) {
          current = undefined
        }
      } else {
        if (!current) {
          current = []
          runs.push(current)
        }

        current.push(entry)
      }
    }

    return runs
  }
}
