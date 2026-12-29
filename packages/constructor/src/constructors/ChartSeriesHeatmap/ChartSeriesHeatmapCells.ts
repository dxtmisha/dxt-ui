import { computedByLanguage } from '@dxtmisha/functional'
import { isNumber } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartVisibilityMode } from '../../types/chartTypes'
import type { ChartSeriesHeatmapCellItem } from './basicTypes'
import type { ChartSeriesHeatmapProps } from './props'

/**
 * Computes SVG cell rectangles and normalized intensity opacities for ChartSeriesHeatmap.
 *
 * Вычисляет прямоугольники ячеек SVG и нормализованную интенсивность заливки для ChartSeriesHeatmap.
 */
export class ChartSeriesHeatmapCells {
  /**
   * Constructor for ChartSeriesHeatmapCells.
   *
   * Конструктор для ChartSeriesHeatmapCells.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesHeatmapProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Computed heatmap cell items / Вычисленные элементы ячеек тепловой карты */
  readonly items = computedByLanguage<ChartSeriesHeatmapCellItem[], ChartSeriesHeatmapCellItem[]>(
    () => {
      const context = this.context()
      const points = this.props.data !== undefined
        ? context.toCoordinates(this.props.data, 'heatmap')
        : context.getSeriesByName(this.props.name ?? 'heatmap')

      if (points.length === 0) {
        return []
      }

      const width = context.getWidth()
      const height = context.getHeight()

      if (width <= 0 || height <= 0) {
        return []
      }

      const validEntries = points
        .map((point, index) => ({ point, index }))
        .filter(({ point }) => !point.isNull)

      if (validEntries.length === 0) {
        return []
      }

      const resolution = context.getResolution()
      const gap = Math.max(0, (this.props.cellGap ?? 2) / resolution)
      const radius = Math.max(0, (this.props.cellRadius ?? 4) / resolution)
      const stepX = this.resolveStep(validEntries.map(entry => entry.point.valueX), width)
      const stepY = this.resolveStep(validEntries.map(entry => entry.point.valueY), height)
      const cellWidth = Math.max(1, stepX - gap)
      const cellHeight = Math.max(1, stepY - gap)

      const intensities = validEntries.map(({ point }) => this.resolveIntensity(point))
      let minIntensity = intensities[0]
      let maxIntensity = intensities[0]

      for (let index = 1; index < intensities.length; index++) {
        if (intensities[index] < minIntensity) {
          minIntensity = intensities[index]
        }

        if (intensities[index] > maxIntensity) {
          maxIntensity = intensities[index]
        }
      }

      const minOpacity = this.clampOpacity(this.props.minOpacity, 0.15)
      const maxOpacity = this.clampOpacity(this.props.maxOpacity, 0.95)
      const intensitySpan = maxIntensity - minIntensity
      const focusIndex = this.props.focusIndex ?? context.getFocusIndex(this.props.name ?? 'heatmap')
      const usedKeys = new Set<string>()
      const result: ChartSeriesHeatmapCellItem[] = []

      validEntries.forEach(({ point, index }, entryPosition) => {
        if (
          point.percentNumberX < 0
          || point.percentNumberX > 100
          || point.percentNumberY < 0
          || point.percentNumberY > 100
        ) {
          return
        }

        const intensity = intensities[entryPosition]
        const ratio = intensitySpan > 0
          ? (intensity - minIntensity) / intensitySpan
          : 0.5
        const fillOpacity = Math.round((minOpacity + ratio * (maxOpacity - minOpacity)) * 1000) / 1000
        const key = ChartMath.getUniqueKey(`cell-${index}-${point.pointX}-${point.pointY}`, usedKeys)

        result.push({
          key,
          x: point.valueX - cellWidth / 2,
          y: point.valueY - cellHeight / 2,
          width: cellWidth,
          height: cellHeight,
          radius: Math.min(radius, cellWidth / 2, cellHeight / 2),
          percentX: point.percentX,
          percentY: point.percentY,
          fillOpacity,
          label: point.labelByAxis,
          isFocus: focusIndex === index,
          showLabel: point.showLabel,
          palette: point.palette,
          valueByAxis: point.valueByAxis
        })
      })

      return result
    },
    []
  )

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
   * Resolves effective label visibility mode.
   *
   * Определяет итоговый режим отображения подписей значений.
   * @returns visibility mode / режим отображения
   */
  getLabelVisibility(): ChartVisibilityMode {
    return this.props.labelVisibility ?? this.context().getLabelVisibility() ?? 'all'
  }

  /**
   * Extracts raw numeric intensity for a cell (`value` > `size` > `pointY`).
   *
   * Извлекает числовую интенсивность ячейки (`value` > `size` > `pointY`).
   * @param point transformed coordinate item / преобразованная точка координат
   * @returns numeric intensity / числовая интенсивность
   */
  protected resolveIntensity(point: { value?: number, size?: number, pointY: number }): number {
    if (isNumber(point.value) && Number.isFinite(point.value)) {
      return point.value
    }

    if (isNumber(point.size) && Number.isFinite(point.size)) {
      return point.size
    }

    return point.pointY
  }

  /**
   * Computes uniform cell step size from sorted unique coordinates along an axis.
   *
   * Вычисляет шаг ячейки по отсортированным уникальным координатам вдоль оси.
   * @param coordinates SVG axis coordinates / координаты SVG по оси
   * @param totalSize total axis length in SVG units / полная длина оси в единицах SVG
   * @returns positive cell step / положительный шаг ячейки
   */
  protected resolveStep(
    coordinates: number[],
    totalSize: number
  ): number {
    const unique = Array.from(new Set(coordinates.map(value => Math.round(value * 1000) / 1000)))
      .sort((first, second) => first - second)

    if (unique.length < 2) {
      return totalSize * 0.5
    }

    let minGap = Number.POSITIVE_INFINITY

    for (let index = 1; index < unique.length; index++) {
      const gap = unique[index] - unique[index - 1]

      if (gap > 0.001 && gap < minGap) {
        minGap = gap
      }
    }

    return Number.isFinite(minGap) ? minGap : totalSize / unique.length
  }

  /**
   * Clamps an opacity bound into [0, 1].
   *
   * Ограничивает значение прозрачности диапазоном [0, 1].
   * @param value input opacity / входная прозрачность
   * @param fallback default opacity / значение по умолчанию
   * @returns clamped opacity / ограниченная прозрачность
   */
  protected clampOpacity(
    value: number | undefined,
    fallback: number
  ): number {
    if (isNumber(value) && Number.isFinite(value)) {
      return Math.min(1, Math.max(0, value))
    }

    return fallback
  }
}
