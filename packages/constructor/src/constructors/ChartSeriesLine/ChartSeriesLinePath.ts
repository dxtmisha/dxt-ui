import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'

import { ChartSeriesPathAbstract } from '../../classes/Chart/ChartSeriesPathAbstract'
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
export class ChartSeriesLinePath extends ChartSeriesPathAbstract<ChartSeriesLineProps, ChartSeriesLineSegmentEntry> {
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
    const runs = this.runs.value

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

    return this.upperPaths.value.join(' ')
  })

  /** SVG path `d` attribute for the filled area beneath each contiguous run (supports stacked area floor) / Атрибут `d` SVG-пути для заливки области под каждым сегментом (поддерживает стековую базу) */
  readonly areaPath = computed<string | undefined>(() => {
    if (this.props.areaStyle === 'none') {
      return undefined
    }

    const runs = this.runs.value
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
    const upperPaths = this.upperPaths.value

    return runs.map((run, index) => {
      const upperPath = upperPaths[index]

      if (isStacked) {
        return this.buildAreaPath(upperPath, run.map(entry => entry.base).reverse(), isDirectionX)
      }

      const first = run[0].point

      return isDirectionX
        ? `${upperPath} V${context.getHeight()} H${first.valueX} Z`
        : `${upperPath} H0 V${first.valueY} Z`
    }).join(' ')
  })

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
    return this.splitRuns(this.segmentEntries.value, entry => entry.point.isNull)
  }

  /**
   * Projects the stacked point onto the line.
   *
   * Переносит точку с учётом накопления на линию.
   * @param entry line segment entry / элемент сегмента линии
   * @returns curve point / точка кривой
   */
  protected getUpperPoint(entry: ChartSeriesLineSegmentEntry): ChartPoint2D {
    return { x: entry.point.valueX, y: entry.point.valueY }
  }
}
