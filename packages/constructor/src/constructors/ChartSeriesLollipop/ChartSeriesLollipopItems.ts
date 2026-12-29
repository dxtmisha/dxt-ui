import { computedByLanguage } from '@dxtmisha/functional'
import { isNumber } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'
import type { ChartVisibilityMode } from '../../types/chartTypes'
import type { ChartSeriesLollipopItem } from './basicTypes'
import type { ChartSeriesLollipopProps } from './props'

/**
 * Computes stem coordinates and endpoint marker positions for ChartSeriesLollipop (lollipop & dumbbell).
 *
 * Вычисляет координаты ножек и позиций маркеров для ChartSeriesLollipop (lollipop и dumbbell).
 */
export class ChartSeriesLollipopItems {
  /**
   * Constructor for ChartSeriesLollipopItems.
   *
   * Конструктор для ChartSeriesLollipopItems.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartSeriesLollipopProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Computed lollipop and dumbbell render items / Вычисленные элементы lollipop и dumbbell */
  readonly items = computedByLanguage<ChartSeriesLollipopItem[], ChartSeriesLollipopItem[]>(
    () => {
      const context = this.context()
      const points = this.props.data !== undefined
        ? context.toCoordinates(this.props.data)
        : context.getSeriesByName(this.props.name ?? 'lollipop')

      if (points.length === 0) {
        return []
      }

      const isDirectionX = context.getDirection() === 'x'
      const minByAxis = context.getMinByAxis()
      const maxByAxis = context.getMaxByAxis()
      const baselineValue = Math.min(Math.max(0, minByAxis), maxByAxis)
      const baselinePoint = context.toCoordinateItem(
        isDirectionX ? { x: 0, y: baselineValue } : { x: baselineValue, y: 0 }
      )
      const diameter = isNumber(this.props.pointSize) && Number.isFinite(this.props.pointSize) && this.props.pointSize > 0
        ? this.props.pointSize
        : 10
      const markerRadiusViewBox = (diameter * (9 / 24)) / context.getResolution()
      const focusIndex = this.props.focusIndex ?? context.getFocusIndex(this.props.name ?? 'lollipop')
      const usedKeys = new Set<string>()
      const result: ChartSeriesLollipopItem[] = []

      points.forEach((point, index) => {
        if (point.isNull) {
          return
        }

        if (
          point.percentNumberX < 0
          || point.percentNumberX > 100
          || point.percentNumberY < 0
          || point.percentNumberY > 100
        ) {
          return
        }

        const isDumbbell = point.isMinMax
        const rawX1 = isDirectionX
          ? point.valueX
          : (isDumbbell ? point.valueMinX : baselinePoint.valueX)
        const rawY1 = isDirectionX
          ? (isDumbbell ? point.valueMinY : baselinePoint.valueY)
          : point.valueY
        const rawX2 = point.valueX
        const rawY2 = point.valueY
        const trimStart = isDumbbell ? markerRadiusViewBox : 0
        const trimEnd = markerRadiusViewBox

        let x1 = rawX1
        let y1 = rawY1
        let x2 = rawX2
        let y2 = rawY2
        let hasStem = false

        if (isDirectionX) {
          const deltaY = rawY2 - rawY1
          const distance = Math.abs(deltaY)

          if (distance > trimStart + trimEnd) {
            const sign = deltaY >= 0 ? 1 : -1
            y1 = rawY1 + sign * trimStart
            y2 = rawY2 - sign * trimEnd
            hasStem = true
          }
        } else {
          const deltaX = rawX2 - rawX1
          const distance = Math.abs(deltaX)

          if (distance > trimStart + trimEnd) {
            const sign = deltaX >= 0 ? 1 : -1
            x1 = rawX1 + sign * trimStart
            x2 = rawX2 - sign * trimEnd
            hasStem = true
          }
        }

        const percentStartX = isDirectionX
          ? point.percentX
          : (isDumbbell ? point.percentMinX : baselinePoint.percentX)
        const percentStartY = isDirectionX
          ? (isDumbbell ? point.percentMinY : baselinePoint.percentY)
          : point.percentY
        const key = ChartMath.getUniqueKey(`lollipop-${index}-${point.pointX}-${point.pointY}`, usedKeys)

        result.push({
          key,
          x1,
          y1,
          x2,
          y2,
          hasStem,
          percentX: point.percentX,
          percentY: point.percentY,
          percentStartX,
          percentStartY,
          isDumbbell,
          isNegative: isDirectionX && !isDumbbell && point.isNegative,
          sizePx: `${diameter}px`,
          label: point.labelByAxis,
          isFocus: focusIndex === index,
          showLabel: point.showLabel,
          palette: point.palette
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
   * Effective stem stroke width scaled by resolution.
   *
   * Эффективная толщина ножки с учётом множителя разрешения.
   * @returns stroke width / толщина ножки
   */
  get stemWidth(): number {
    const rawWidth = isNumber(this.props.stemWidth) && Number.isFinite(this.props.stemWidth) && this.props.stemWidth > 0
      ? this.props.stemWidth
      : 2

    return rawWidth / this.context().getResolution()
  }

  /**
   * Checks whether the SVG viewport has positive dimensions.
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
}
