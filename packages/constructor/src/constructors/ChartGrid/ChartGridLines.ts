import { computed } from 'vue'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'

import type { ChartGridRenderedLine } from './basicTypes'

/**
 * Calculates SVG grid lines for both automatic ticks and custom grid line definitions.
 *
 * Вычисляет линии SVG-сетки как для автоматических делений, так и для пользовательских линий.
 */
export class ChartGridLines {
  /**
   * Constructor for ChartGridLines.
   *
   * Конструктор для ChartGridLines.
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Effective SVG viewBox attribute / Эффективный атрибут SVG viewBox */
  readonly viewBox = computed<string>(() => {
    return this.context().getViewBox()
  })

  /** Effective SVG stroke width scaled by resolution factor / Эффективная толщина линии SVG с учётом множителя */
  readonly strokeWidth = computed<number>(() => {
    return 1 / this.context().getFactor()
  })

  /** Computed list of vertical (X) SVG grid lines / Вычисляемый список вертикальных (X) линий сетки */
  readonly linesX = computed<ChartGridRenderedLine[]>(() => {
    if (!this.isShowX()) {
      return []
    }

    const context = this.context()
    const startY: `${number}%` = `${context.getPaddingTop() * 2}%`
    const result: ChartGridRenderedLine[] = []

    for (const tick of context.getTickListX()) {
      result.push({
        key: `tick-x-${tick.value}`,
        x1: tick.value,
        x2: tick.value,
        y1: startY,
        y2: '100%'
      })
    }

    const customLines = ChartMath.getGridLinesX(context.getGridLine())

    for (const line of customLines) {
      const coordinate = context.toCoordinateItem({ x: line.x, y: 0 })

      result.push({
        key: `custom-x-${line.name}`,
        x1: coordinate.percentX,
        x2: coordinate.percentX,
        y1: startY,
        y2: '100%'
      })
    }

    return result
  })

  /** Computed list of horizontal (Y) SVG grid lines / Вычисляемый список горизонтальных (Y) линий сетки */
  readonly linesY = computed<ChartGridRenderedLine[]>(() => {
    if (!this.isShowY()) {
      return []
    }

    const context = this.context()
    const result: ChartGridRenderedLine[] = []

    for (const tick of context.getTickListY()) {
      result.push({
        key: `tick-y-${tick.value}`,
        x1: '0%',
        x2: '100%',
        y1: tick.value,
        y2: tick.value
      })
    }

    const customLines = ChartMath.getGridLinesY(context.getGridLine())

    for (const line of customLines) {
      const coordinate = context.toCoordinateItem({ x: 0, y: line.y })

      result.push({
        key: `custom-y-${line.name}`,
        x1: '0%',
        x2: '100%',
        y1: coordinate.percentY,
        y2: coordinate.percentY
      })
    }

    return result
  })

  /** Combined list of all visible X and Y grid lines / Объединённый список всех видимых линий сетки */
  readonly allLines = computed<ChartGridRenderedLine[]>(() => {
    return [
      ...this.linesX.value,
      ...this.linesY.value
    ]
  })

  /**
   * Checks whether vertical (X) grid lines should be rendered.
   *
   * Проверяет, должны ли отображаться вертикальные (X) линии сетки.
   * @returns true if X grid lines are enabled / true, если линии по X включены
   */
  isShowX(): boolean {
    const mode = this.context().getDirectionLine()

    return mode === 'all' || mode === 'x'
  }

  /**
   * Checks whether horizontal (Y) grid lines should be rendered.
   *
   * Проверяет, должны ли отображаться горизонтальные (Y) линии сетки.
   * @returns true if Y grid lines are enabled / true, если линии по Y включены
   */
  isShowY(): boolean {
    const mode = this.context().getDirectionLine()

    return mode === 'all' || mode === 'y'
  }
}
