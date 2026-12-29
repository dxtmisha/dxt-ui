import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'
import { isNumber } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import type { ChartCoordinateList, ChartVisibilityMode } from '../../types/chartTypes'
import type { ChartSeriesScatterPointItem } from './basicTypes'
import type { ChartSeriesScatterProps } from './props'

/**
 * Computes scatter/bubble coordinates, normalized marker sizes, and focus state for ChartSeriesScatter.
 *
 * Вычисляет координаты, нормализованные размеры маркеров и состояние фокуса для ChartSeriesScatter.
 */
export class ChartSeriesScatterPoints {
  /**
   * Constructor for ChartSeriesScatterPoints.
   *
   * Конструктор для ChartSeriesScatterPoints.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesScatterProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Resolved coordinate list for the series / Вычисленный список координат серии */
  readonly coordinates = computedByLanguage<ChartCoordinateList, ChartCoordinateList>(
    () => {
      const context = this.context()

      if (this.props.data !== undefined) {
        return context.toCoordinates(this.props.data)
      }

      return context.getSeriesByName(this.props.name ?? 'scatter')
    },
    []
  )

  /** Computed scatter/bubble point descriptors / Вычисляемый список описаний точек/пузырьков */
  readonly items = computed<ChartSeriesScatterPointItem[]>(() => {
    const list = this.coordinates.value

    if (list.length === 0) {
      return []
    }

    const seriesName = this.props.name ?? 'scatter'
    const activeFocus = this.props.focusIndex ?? this.context().getFocusIndex(seriesName)
    const defaultSize = this.getDefaultPointSize()
    const minSize = this.getMinPointSize()
    const maxSize = Math.max(minSize, this.getMaxPointSize())

    const finiteSizes = list
      .map(point => point.size)
      .filter((value): value is number => isNumber(value) && Number.isFinite(value) && value >= 0)

    const hasBubbleSizes = finiteSizes.length > 0
    const minWeight = hasBubbleSizes ? Math.min(...finiteSizes) : 0
    const maxWeight = hasBubbleSizes ? Math.max(...finiteSizes) : 0
    const weightSpan = maxWeight - minWeight

    return list.map((point, index) => {
      let diameter = defaultSize

      if (hasBubbleSizes && isNumber(point.size) && Number.isFinite(point.size) && point.size >= 0) {
        const ratio = weightSpan > 0
          ? (point.size - minWeight) / weightSpan
          : 0.5

        diameter = Math.round((minSize + ratio * (maxSize - minSize)) * 10) / 10
      }

      return {
        key: `${seriesName}-point-${index}`,
        percentX: point.percentX,
        percentY: point.percentY,
        sizePx: `${diameter}px`,
        isFocus: activeFocus === index
      }
    })
  })

  /**
   * Resolves effective label visibility mode.
   *
   * Определяет итоговый режим отображения подписей значений.
   * @returns label visibility mode / режим отображения подписей
   */
  getLabelVisibility(): ChartVisibilityMode {
    return this.props.labelVisibility ?? this.context().getLabelVisibility() ?? 'none'
  }

  /**
   * Returns sanitized default marker diameter in pixels.
   *
   * Возвращает нормализованный диаметр маркера по умолчанию в пикселях.
   * @returns default diameter in pixels / диаметр по умолчанию в пикселях
   */
  protected getDefaultPointSize(): number {
    const size = this.props.pointSize

    return isNumber(size) && Number.isFinite(size) && size > 0 ? size : 10
  }

  /**
   * Returns sanitized minimum bubble diameter in pixels.
   *
   * Возвращает нормализованный минимальный диаметр пузырька в пикселях.
   * @returns minimum diameter in pixels / минимальный диаметр в пикселях
   */
  protected getMinPointSize(): number {
    const size = this.props.minPointSize

    return isNumber(size) && Number.isFinite(size) && size > 0 ? size : 10
  }

  /**
   * Returns sanitized maximum bubble diameter in pixels.
   *
   * Возвращает нормализованный максимальный диаметр пузырька в пикселях.
   * @returns maximum diameter in pixels / максимальный диаметр в пикселях
   */
  protected getMaxPointSize(): number {
    const size = this.props.maxPointSize

    return isNumber(size) && Number.isFinite(size) && size > 0 ? size : 32
  }
}
