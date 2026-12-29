import { computed } from 'vue'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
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

    const result: ChartSeriesLinePointItem[] = []

    list.forEach((point, index) => {
      if (point.isNull) {
        return
      }

      result.push({
        key: `${seriesName}-point-${index}`,
        cx: point.valueX,
        cy: point.valueY,
        percentX: point.percentX,
        percentY: point.percentY,
        isFocus: activeFocus === index,
        isVisible: point.percentNumberX >= 0
          && point.percentNumberX <= 100
          && point.percentNumberY >= 0
          && point.percentNumberY <= 100
          && ChartMath.isIndexVisible(index, list.length, visibilityMode),
        palette: point.palette
      })
    })

    return result
  })

  /**
   * Base circle radius in CSS pixels (pointsSvg renders without viewBox).
   *
   * Базовый радиус точки в CSS-пикселях (pointsSvg рендерится без viewBox).
   * @returns circle radius / радиус окружности
   */
  get radius(): number {
    return 4
  }

  /**
   * Highlighted/focused circle radius in CSS pixels.
   *
   * Увеличенный радиус выделенной точки в CSS-пикселях.
   * @returns focused circle radius / радиус выделенной окружности
   */
  get focusRadius(): number {
    return 6
  }

  /**
   * Stroke width in CSS pixels matching line size.
   *
   * Толщина обводки точки в CSS-пикселях согласно толщине линии.
   * @returns stroke width / толщина обводки
   */
  get strokeWidth(): number {
    switch (this.props.lineSize) {
      case 'lg':
      case 'xl':
        return 2.5
      default:
        return 1.5
    }
  }
}
