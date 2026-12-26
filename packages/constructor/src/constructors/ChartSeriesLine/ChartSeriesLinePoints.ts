import { computed } from 'vue'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import type { ChartSeriesLinePointItem } from './basicTypes'
import type { ChartSeriesLinePath } from './ChartSeriesLinePath'
import type { ChartSeriesLineProps } from './props'

/**
 * Computes rendered SVG circle point items and focus states for ChartSeriesLine.
 *
 * Вычисляет элементы точек SVG-окружностей и состояние фокуса для ChartSeriesLine.
 */
export class ChartSeriesLinePoints {
  /**
   * Constructor for ChartSeriesLinePoints.
   *
   * Конструктор для ChartSeriesLinePoints.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   * @param path lazy getter for ChartSeriesLinePath / ленивый геттер для ChartSeriesLinePath
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesLineProps>,
    protected readonly context: () => ChartContextInclude,
    protected readonly path: () => ChartSeriesLinePath
  ) {}

  /** Computed list of SVG point items / Вычисляемый список точек SVG */
  readonly items = computed<ChartSeriesLinePointItem[]>(() => {
    const visibilityMode = this.path().getPointVisibility()

    if (visibilityMode === 'none') {
      return []
    }

    const list = this.path().points.value
    const seriesName = this.props.name ?? 'line'
    const activeFocus = this.props.focusIndex ?? this.context().getFocusIndex(seriesName)

    return list.map((point, index) => ({
      key: `${seriesName}-point-${index}`,
      cx: point.valueX,
      cy: point.valueY,
      percentX: point.percentX,
      percentY: point.percentY,
      isFocus: activeFocus === index,
      isVisible: this.isIndexVisible(index, list.length, visibilityMode)
    }))
  })

  /**
   * Base circle radius scaled by resolution multiplier.
   *
   * Базовый радиус точки с учётом множителя разрешения.
   * @returns circle radius / радиус окружности
   */
  get radius(): number {
    return 4 / this.context().getResolution()
  }

  /**
   * Highlighted/focused circle radius scaled by resolution multiplier.
   *
   * Увеличенный радиус выделенной точки.
   * @returns focused circle radius / радиус выделенной окружности
   */
  get focusRadius(): number {
    return 6 / this.context().getResolution()
  }

  /**
   * Stroke width scaled by line size and resolution multiplier.
   *
   * Толщина обводки точки.
   * @returns stroke width / толщина обводки
   */
  get strokeWidth(): number {
    const resolution = this.context().getResolution()

    switch (this.props.lineSize) {
      case 'lg':
      case 'xl':
        return 2.5 / resolution
      default:
        return 1.5 / resolution
    }
  }

  /**
   * Checks whether a point index is visible for the given visibility mode.
   *
   * Проверяет, видима ли точка с указанным индексом в текущем режиме отображения.
   * @param index point index / индекс точки
   * @param length total number of points / общее число точек
   * @param visibilityMode visibility mode / режим отображения
   * @returns true if visible / true, если точка видима
   */
  protected isIndexVisible(
    index: number,
    length: number,
    visibilityMode: string
  ): boolean {
    if (visibilityMode === 'all') {
      return true
    }

    if (visibilityMode === 'edge') {
      return index === 0 || index === length - 1
    }

    if (visibilityMode === 'start') {
      return index === 0
    }

    if (visibilityMode === 'end') {
      return index === length - 1
    }

    return false
  }
}
