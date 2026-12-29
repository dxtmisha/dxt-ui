import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartCoordinateItem, ChartCoordinateList, ChartPoint2D, ChartVisibilityMode } from '../../types/chartTypes'
import type { ChartSeriesLineProps } from './props'

/** Stacked point pair linking top curve coordinate and lower area baseline / Пара координат верхней линии и нижней базы стека */
type ChartSeriesLineSegmentEntry = {
  /** Top coordinate point / Координата верхней точки */
  point: ChartCoordinateItem
  /** Baseline coordinate for stacked area floor / Координата нижней границы для стековой области */
  base: ChartPoint2D
}

/**
 * Computes transformed coordinate points, stacked area coordinates, SVG line path, area fill path, and stroke width for ChartSeriesLine.
 *
 * Вычисляет преобразованные координаты точек, стековые координаты областей, SVG-путь линии, путь заливки и толщину обводки для ChartSeriesLine.
 */
export class ChartSeriesLinePath {
  /**
   * Constructor for ChartSeriesLinePath.
   *
   * Конструктор для ChartSeriesLinePath.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesLineProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Transformed coordinate points (adjusted for cumulative stacking when stackedX/stackedY is active) / Преобразованные точки координат (с учётом накопления при stackedX/stackedY) */
  readonly points = computedByLanguage<ChartCoordinateList, ChartCoordinateList>(
    () => {
      return this.segmentEntries.value.map(entry => entry.point)
    },
    []
  )

  /** Stacked point/baseline pairs preserving null gaps / Пары точек и базовых границ стека с сохранением пропусков null */
  protected readonly segmentEntries = computedByLanguage<ChartSeriesLineSegmentEntry[], ChartSeriesLineSegmentEntry[]>(
    () => {
      const context = this.context()
      const rawPoints = this.props.data !== undefined
        ? context.toCoordinates(this.props.data)
        : context.getSeriesByName(this.props.name ?? 'line')

      if (rawPoints.length === 0) {
        return []
      }

      const isDirectionX = context.getDirection() === 'x'
      const height = context.getHeight()
      const isStacked = context.isStacked() && context.getSeriesByType('line').length > 1
      const seriesName = this.props.name ?? 'line'

      return rawPoints.map((point) => {
        if (point.isNull || !isStacked) {
          return {
            point,
            base: isDirectionX
              ? { x: point.valueX, y: height }
              : { x: 0, y: point.valueY }
          }
        }

        const peerPoints = context.getPeerPointsAtAxis(point, 'line')
        let accumulatedValue = 0
        let accumulatedPercent = 0

        for (const peer of peerPoints) {
          if (peer.name === seriesName) {
            break
          }

          if (isDirectionX) {
            accumulatedValue += height - peer.item.valueY
            accumulatedPercent += 100 - peer.item.percentNumberY
          } else {
            accumulatedValue += peer.item.valueX
            accumulatedPercent += peer.item.percentNumberX
          }
        }

        if (isDirectionX) {
          const stackedValueY = point.valueY - accumulatedValue
          const stackedPercentY = Math.round((point.percentNumberY - accumulatedPercent) * 1e6) / 1e6

          return {
            point: {
              ...point,
              valueY: stackedValueY,
              valueByAxis: stackedValueY,
              percentNumberY: stackedPercentY,
              percentNumberByAxis: stackedPercentY,
              percentY: `${stackedPercentY}%`
            },
            base: {
              x: point.valueX,
              y: height - accumulatedValue
            }
          }
        }

        const stackedValueX = point.valueX + accumulatedValue
        const stackedPercentX = Math.round((point.percentNumberX + accumulatedPercent) * 1e6) / 1e6

        return {
          point: {
            ...point,
            valueX: stackedValueX,
            valueByAxis: stackedValueX,
            percentNumberX: stackedPercentX,
            percentNumberByAxis: stackedPercentX,
            percentX: `${stackedPercentX}%`
          },
          base: {
            x: accumulatedValue,
            y: point.valueY
          }
        }
      })
    },
    []
  )

  /** SVG path `d` attribute for the main line, split into separate subpaths on null gaps unless `connectNulls` is enabled / Атрибут `d` SVG-пути основной линии с разрывами на пропусках null */
  readonly linePath = computed<string>(() => {
    const runs = this.getContiguousRuns()

    if (runs.length === 0) {
      const context = this.context()
      const emptyHeight = this.props.emptyHeight ?? 28
      const emptyInset = this.props.emptyInset ?? 12
      const width = context.getWidth()
      const height = context.getHeight()

      if (context.getDirection() === 'x') {
        const positionY = height - emptyHeight

        return `M${emptyInset},${positionY} L${width - emptyInset},${positionY}`
      }

      return `M${emptyHeight},${emptyInset} L${emptyHeight},${height - emptyInset}`
    }

    const isDirectionX = this.context().getDirection() === 'x'

    return runs
      .map(run => this.buildPathFromPoints(
        run.map(entry => ({ x: entry.point.valueX, y: entry.point.valueY })),
        isDirectionX,
        true
      ))
      .join(' ')
  })

  /** SVG path `d` attribute for the filled area beneath each contiguous run (supports stacked area floor) / Атрибут `d` SVG-пути для заливки области под каждым сегментом (поддерживает стековую базу) */
  readonly areaPath = computed<string | undefined>(() => {
    if (this.props.areaStyle === 'none') {
      return undefined
    }

    const runs = this.getContiguousRuns()
    const context = this.context()
    const isDirectionX = context.getDirection() === 'x'

    if (runs.length === 0) {
      const emptyInset = this.props.emptyInset ?? 12
      const line = this.linePath.value

      if (isDirectionX) {
        return `${line} V${context.getHeight()} H${emptyInset} Z`
      }

      return `${line} H0 V${emptyInset} Z`
    }

    const isStacked = context.isStacked() && context.getSeriesByType('line').length > 1
    const paths: string[] = []

    for (const run of runs) {
      const topPoints = run.map(entry => ({ x: entry.point.valueX, y: entry.point.valueY }))
      const topPath = this.buildPathFromPoints(topPoints, isDirectionX, true)

      if (isStacked) {
        const reversedBase = run.map(entry => entry.base).reverse()
        const firstBase = reversedBase[0]
        const basePath = this.buildPathFromPoints(reversedBase, isDirectionX, false)

        paths.push(`${topPath} L${firstBase.x},${firstBase.y} ${basePath} Z`)
      } else if (isDirectionX) {
        paths.push(`${topPath} V${context.getHeight()} H${topPoints[0].x} Z`)
      } else {
        paths.push(`${topPath} H0 V${topPoints[0].y} Z`)
      }
    }

    return paths.join(' ')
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
   * Effective SVG stroke width scaled by resolution multiplier.
   *
   * Эффективная толщина обводки SVG с учётом множителя разрешения.
   * @returns stroke width / толщина обводки
   */
  get strokeWidth(): number {
    const resolution = this.context().getResolution()

    switch (this.props.lineSize) {
      case 'sm':
        return 1 / resolution
      case 'lg':
        return 2.5 / resolution
      case 'xl':
        return 4 / resolution
      default:
        return 1.5 / resolution
    }
  }

  /**
   * Checks whether area fill rendering is enabled.
   *
   * Проверяет, включена ли заливка области под линией.
   * @returns true when areaStyle is not 'none' / true, если areaStyle не равен 'none'
   */
  hasArea(): boolean {
    return this.props.areaStyle !== 'none'
  }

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
   * Checks whether the resolved SVG viewport has positive dimensions suitable for a viewBox attribute.
   *
   * Проверяет, имеет ли вычисленная область SVG положительные размеры для атрибута viewBox.
   * @returns true when width and height are greater than zero / true, если ширина и высота больше нуля
   */
  hasViewBox(): boolean {
    const context = this.context()

    return context.getWidth() > 0 && context.getHeight() > 0
  }

  /**
   * Resolves effective point visibility mode.
   *
   * Определяет итоговый режим отображения точек.
   * @returns visibility mode / режим отображения
   */
  getPointVisibility(): ChartVisibilityMode {
    return this.props.pointVisibility ?? this.context().getPointVisibility() ?? 'all'
  }

  /**
   * Resolves effective label visibility mode.
   *
   * Определяет итоговый режим отображения подписей.
   * @returns visibility mode / режим отображения
   */
  getLabelVisibility(): ChartVisibilityMode {
    return this.props.labelVisibility ?? this.context().getLabelVisibility() ?? 'all'
  }

  /**
   * Groups valid entries into contiguous runs, splitting on null gaps unless `connectNulls` is enabled.
   *
   * Группирует валидные точки в непрерывные сегменты, разрывая их на пропусках null при `connectNulls !== true`.
   * @returns array of non-empty contiguous entry runs / массив непустых сегментов
   */
  protected getContiguousRuns(): ChartSeriesLineSegmentEntry[][] {
    const entries = this.segmentEntries.value

    if (entries.length === 0) {
      return []
    }

    if (this.props.connectNulls) {
      const valid = entries.filter(entry => !entry.point.isNull)

      return valid.length > 0 ? [valid] : []
    }

    const runs: ChartSeriesLineSegmentEntry[][] = []
    let currentRun: ChartSeriesLineSegmentEntry[] = []

    for (const entry of entries) {
      if (entry.point.isNull) {
        if (currentRun.length > 0) {
          runs.push(currentRun)
          currentRun = []
        }

        continue
      }

      currentRun.push(entry)
    }

    if (currentRun.length > 0) {
      runs.push(currentRun)
    }

    return runs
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
