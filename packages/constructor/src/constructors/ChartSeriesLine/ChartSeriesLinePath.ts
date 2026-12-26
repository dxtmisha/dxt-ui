import { computed } from 'vue'
import { computedByLanguage } from '@dxtmisha/functional'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartCoordinateList, ChartShowMode } from '../../types/chartTypes'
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

  /** Whether the series contains at least one point / Содержит ли серия хотя бы одну точку */
  readonly hasPoints = computed<boolean>(() => this.points.value.length > 0)

  /** SVG viewBox attribute string / Строка атрибута SVG viewBox */
  readonly viewBox = computed<string>(() => this.context().getViewBox())

  /** Effective SVG stroke width scaled by resolution factor / Эффективная толщина обводки SVG с учётом множителя */
  readonly strokeWidth = computed<number>(() => {
    const factor = this.context().getFactor()

    switch (this.props.lineSize) {
      case 'sm':
        return 1 / factor
      case 'lg':
        return 2.5 / factor
      case 'xl':
        return 4 / factor
      default:
        return 1.5 / factor
    }
  })

  /** SVG path `d` attribute for the main line (Bezier or straight) / Атрибут `d` SVG-пути основной линии (Безье или прямая) */
  readonly linePath = computed<string>(() => {
    const list = this.points.value
    const context = this.context()

    if (list.length > 0) {
      const segments: string[] = []

      list.forEach((item, index) => {
        if (index === 0) {
          segments.push(`M${item.valueX},${item.valueY}`)
        } else if (this.props.direct) {
          segments.push(`L${item.valueX},${item.valueY}`)
        } else {
          const previous = list[index - 1]
          const { pointFirst, pointSecond } = ChartMath.getControlPoints(
            { x: item.valueX, y: item.valueY },
            { x: previous.valueX, y: previous.valueY }
          )

          segments.push(
            `C${pointFirst.x},${pointFirst.y} ${pointSecond.x},${pointSecond.y} ${item.valueX},${item.valueY}`
          )
        }
      })

      return segments.join(' ')
    }

    const noneHeight = this.props.noneHeight ?? 28
    const noneShift = this.props.noneShift ?? 12
    const width = context.getWidth()
    const height = context.getHeight()

    if (context.getDirection() === 'x') {
      const positionY = height - noneHeight

      return `M${noneShift},${positionY} L${width - noneShift},${positionY}`
    }

    return `M${noneHeight},${noneShift} L${noneHeight},${height - noneShift}`
  })

  /** SVG path `d` attribute for the filled area beneath the line / Атрибут `d` SVG-пути для залитой области под линией */
  readonly areaPath = computed<string | undefined>(() => {
    if (this.props.showBackground === false) {
      return undefined
    }

    const list = this.points.value
    const context = this.context()
    const line = this.linePath.value
    const noneShift = this.props.noneShift ?? 12

    if (list.length > 0) {
      if (context.getDirection() === 'x') {
        return `${line} V${context.getHeight()} H${list[0].valueX} Z`
      }

      return `${line} H0 V${list[0].valueY} Z`
    }

    if (context.getDirection() === 'x') {
      return `${line} V${context.getHeight()} H${noneShift} Z`
    }

    return `${line} H0 V${noneShift} Z`
  })

  /**
   * Resolves effective point visibility mode.
   *
   * Определяет итоговый режим отображения точек.
   * @returns visibility mode / режим отображения
   */
  getShowPoint(): ChartShowMode {
    return this.props.showPoint ?? this.context().getShowItemPoint() ?? 'all'
  }

  /**
   * Resolves effective label visibility mode.
   *
   * Определяет итоговый режим отображения подписей.
   * @returns visibility mode / режим отображения
   */
  getShowLabel(): ChartShowMode {
    return this.props.showLabel ?? this.context().getShowItemLabel() ?? 'all'
  }
}
