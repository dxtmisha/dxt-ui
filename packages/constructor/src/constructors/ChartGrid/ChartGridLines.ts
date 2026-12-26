import { computed } from 'vue'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'

import type { ChartGridLine } from './basicTypes'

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

  /** Computed list of vertical (X) SVG grid lines / Вычисляемый список вертикальных (X) линий сетки */
  readonly linesX = computed<ChartGridLine[]>(() => {
    if (!this.isShowX()) {
      return []
    }

    const context = this.context()
    const basePaddingY = context.getPaddingY() - context.getPaddingTop()
    const startY: `${number}%` = `${basePaddingY + context.getPaddingTop() * 2}%`
    const endY: `${number}%` = `${100 - basePaddingY}%`
    const result: ChartGridLine[] = []
    const usedKeys = new Set<string>()

    for (const tick of context.getTickListX()) {
      result.push({
        key: this.getUniqueKey(`tick-x-${tick.value}`, usedKeys),
        x1: tick.value,
        x2: tick.value,
        y1: startY,
        y2: endY
      })
    }

    const customLines = ChartMath.getGridLinesX(context.getGridLines())

    for (const line of customLines) {
      const coordinate = context.toCoordinateItem({ x: line.x, y: 0 })

      result.push({
        key: this.getUniqueKey(`custom-x-${line.name}`, usedKeys),
        x1: coordinate.percentX,
        x2: coordinate.percentX,
        y1: startY,
        y2: endY
      })
    }

    return result
  })

  /** Computed list of horizontal (Y) SVG grid lines / Вычисляемый список горизонтальных (Y) линий сетки */
  readonly linesY = computed<ChartGridLine[]>(() => {
    if (!this.isShowY()) {
      return []
    }

    const context = this.context()
    const hideBottomEdge = context.isBaseline()
    const result: ChartGridLine[] = []
    const usedKeys = new Set<string>()

    for (const tick of context.getTickListY()) {
      if (hideBottomEdge && this.isBottomEdge(tick.position)) {
        continue
      }

      result.push({
        key: this.getUniqueKey(`tick-y-${tick.value}`, usedKeys),
        x1: '0%',
        x2: '100%',
        y1: tick.value,
        y2: tick.value
      })
    }

    const customLines = ChartMath.getGridLinesY(context.getGridLines())

    for (const line of customLines) {
      const coordinate = context.toCoordinateItem({ x: 0, y: line.y })

      if (hideBottomEdge && this.isBottomEdge(coordinate.percentNumberY)) {
        continue
      }

      result.push({
        key: this.getUniqueKey(`custom-y-${line.name}`, usedKeys),
        x1: '0%',
        x2: '100%',
        y1: coordinate.percentY,
        y2: coordinate.percentY
      })
    }

    return result
  })

  /** Combined list of all visible X and Y grid lines / Объединённый список всех видимых линий сетки */
  readonly items = computed<ChartGridLine[]>(() => {
    return [
      ...this.linesX.value,
      ...this.linesY.value
    ]
  })

  /**
   * Effective SVG viewBox attribute.
   *
   * Эффективный атрибут SVG viewBox.
   * @returns SVG viewBox string / строка SVG viewBox
   */
  get viewBox(): string {
    return this.context().getViewBox()
  }

  /**
   * Effective SVG stroke width scaled by resolution multiplier.
   *
   * Эффективная толщина линии SVG с учётом множителя разрешения.
   * @returns stroke width / толщина линии
   */
  get strokeWidth(): number {
    return 1 / this.context().getResolution()
  }

  /**
   * Checks whether vertical (X) grid lines should be rendered.
   *
   * Проверяет, должны ли отображаться вертикальные (X) линии сетки.
   * @returns true if X grid lines are enabled / true, если линии по X включены
   */
  isShowX(): boolean {
    const mode = this.context().getGridVisibility()

    return mode === 'all' || mode === 'x'
  }

  /**
   * Checks whether horizontal (Y) grid lines should be rendered.
   *
   * Проверяет, должны ли отображаться горизонтальные (Y) линии сетки.
   * @returns true if Y grid lines are enabled / true, если линии по Y включены
   */
  isShowY(): boolean {
    const mode = this.context().getGridVisibility()

    return mode === 'all' || mode === 'y'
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
   * Checks whether a vertical percentage coordinate lies on the bottom SVG edge (100%)
   * where the baseline border is rendered.
   *
   * Проверяет, находится ли вертикальная процентная координата на нижней границе SVG (100%),
   * где отображается базовая линия.
   * @param position vertical coordinate percentage / вертикальная координата в процентах
   * @returns true when position is effectively 100% / true, если координата равна 100%
   */
  private isBottomEdge(position: number): boolean {
    return Math.abs(position - 100) < 1e-6
  }

  /**
   * Returns a unique VNode key by appending a numeric suffix when a collision occurs.
   *
   * Возвращает уникальный ключ VNode, добавляя числовой суффикс при совпадении ключей.
   * @param baseKey preferred key string / предпочтительный базовый ключ
   * @param usedKeys set of keys already emitted in the current axis / набор уже использованных ключей оси
   * @returns unique key string / уникальная строка ключа
   */
  private getUniqueKey(baseKey: string, usedKeys: Set<string>): string {
    if (!usedKeys.has(baseKey)) {
      usedKeys.add(baseKey)

      return baseKey
    }

    let duplicateIndex = 1
    let candidate = `${baseKey}-${duplicateIndex}`

    while (usedKeys.has(candidate)) {
      duplicateIndex++
      candidate = `${baseKey}-${duplicateIndex}`
    }

    usedKeys.add(candidate)

    return candidate
  }
}
