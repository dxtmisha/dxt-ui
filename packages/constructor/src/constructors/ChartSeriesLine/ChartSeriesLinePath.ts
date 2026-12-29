import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartCoordinateList, ChartVisibilityMode } from '../../types/chartTypes'
import type { ChartSeriesLineProps } from './props'

/**
 * Computes transformed coordinate points, SVG line path, area fill path, and stroke width for ChartSeriesLine.
 *
 * Вычисляет преобразованные координаты точек, SVG-путь линии, путь заливки области и толщину обводки для ChartSeriesLine.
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

  /** Transformed coordinate points from explicit data prop or parent context series / Преобразованные точки координат из prop data или родительской серии */
  readonly points = computedByLanguage<ChartCoordinateList, ChartCoordinateList>(
    () => {
      const context = this.context()

      if (this.props.data !== undefined) {
        return context.toCoordinates(this.props.data)
      }

      return context.getSeriesByName(this.props.name ?? 'line')
    },
    []
  )

  /** SVG path `d` attribute for the main line (smooth Bezier, linear, or stepped) / Атрибут `d` SVG-пути основной линии (Безье, ломаная или ступенчатая) */
  readonly linePath = computed<string>(() => {
    const list = this.points.value
    const context = this.context()

    if (list.length > 0) {
      const segments: string[] = []
      const isDirectionX = context.getDirection() === 'x'

      list.forEach((item, index) => {
        if (index === 0) {
          segments.push(`M${item.valueX},${item.valueY}`)
          return
        }

        const previous = list[index - 1]

        switch (this.props.curve) {
          case 'linear':
            segments.push(`L${item.valueX},${item.valueY}`)
            break
          case 'step':
            if (isDirectionX) {
              const middleX = (previous.valueX + item.valueX) / 2
              segments.push(`H${middleX} V${item.valueY} H${item.valueX}`)
            } else {
              const middleY = (previous.valueY + item.valueY) / 2
              segments.push(`V${middleY} H${item.valueX} V${item.valueY}`)
            }
            break
          case 'stepBefore':
            if (isDirectionX) {
              segments.push(`V${item.valueY} H${item.valueX}`)
            } else {
              segments.push(`H${item.valueX} V${item.valueY}`)
            }
            break
          case 'stepAfter':
            if (isDirectionX) {
              segments.push(`H${item.valueX} V${item.valueY}`)
            } else {
              segments.push(`V${item.valueY} H${item.valueX}`)
            }
            break
          default: {
            const { pointFirst, pointSecond } = ChartMath.getControlPoints(
              { x: item.valueX, y: item.valueY },
              { x: previous.valueX, y: previous.valueY }
            )

            segments.push(
              `C${pointFirst.x},${pointFirst.y} ${pointSecond.x},${pointSecond.y} ${item.valueX},${item.valueY}`
            )
            break
          }
        }
      })

      return segments.join(' ')
    }

    const emptyHeight = this.props.emptyHeight ?? 28
    const emptyInset = this.props.emptyInset ?? 12
    const width = context.getWidth()
    const height = context.getHeight()

    if (context.getDirection() === 'x') {
      const positionY = height - emptyHeight

      return `M${emptyInset},${positionY} L${width - emptyInset},${positionY}`
    }

    return `M${emptyHeight},${emptyInset} L${emptyHeight},${height - emptyInset}`
  })

  /** SVG path `d` attribute for the filled area beneath the line / Атрибут `d` SVG-пути для залитой области под линией */
  readonly areaPath = computed<string | undefined>(() => {
    if (this.props.areaStyle === 'none') {
      return undefined
    }

    const list = this.points.value
    const context = this.context()
    const line = this.linePath.value
    const emptyInset = this.props.emptyInset ?? 12

    if (list.length > 0) {
      if (context.getDirection() === 'x') {
        return `${line} V${context.getHeight()} H${list[0].valueX} Z`
      }

      return `${line} H0 V${list[0].valueY} Z`
    }

    if (context.getDirection() === 'x') {
      return `${line} V${context.getHeight()} H${emptyInset} Z`
    }

    return `${line} H0 V${emptyInset} Z`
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
   * Checks whether the series contains at least one point.
   *
   * Проверяет, содержит ли серия хотя бы одну точку.
   * @returns true if at least one point exists / true, если есть хотя бы одна точка
   */
  hasPoints(): boolean {
    return this.points.value.length > 0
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
}
