import { computedByLanguage } from '@dxtmisha/functional'
import { GeoIntl, isString } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'

import type { ChartAxisDirection } from '../../types/chartTypes'
import type { ChartAxisDisplayItem, ChartAxisInputItem } from './basicTypes'
import type { ChartAxisProps } from './props'

/**
 * Builds localized, positioned axis tick labels from explicit props or injected Chart context.
 *
 * Формирует локализованные позиционированные подписи оси из явных props или инжектированного контекста Chart.
 */
export class ChartAxisItems {
  /**
   * Constructor for ChartAxisItems.
   *
   * Конструктор для ChartAxisItems.
   * @param props component properties / свойства компонента
   * @param context lazy getter for ChartContextInclude / ленивый геттер для ChartContextInclude
   */
  constructor(
    protected readonly props: Readonly<ChartAxisProps>,
    protected readonly context: () => ChartContextInclude
  ) {}

  /** Formatted display items for the active axis / Отформатированные элементы отображения для активной оси */
  readonly items = computedByLanguage<ChartAxisDisplayItem[], ChartAxisDisplayItem[]>(
    () => {
      const axis = this.getAxis()

      if (this.props.items !== undefined) {
        return this.formatExplicitItems(this.props.items)
      }

      const context = this.context()
      const intl = new GeoIntl()
      const result: ChartAxisDisplayItem[] = []
      const autoTicks = axis === 'x' ? context.getTickListX() : context.getTickListY()

      for (const tick of autoTicks) {
        result.push({
          key: `tick-${axis}-${tick.value}`,
          label: tick.label,
          labelShort: tick.label,
          position: tick.value,
          priority: false
        })
      }

      const customLines = axis === 'x'
        ? ChartMath.getGridLinesX(context.getGridLine(), true)
        : ChartMath.getGridLinesY(context.getGridLine(), true)

      customLines.forEach((line, index) => {
        if (line.showLabel === false) {
          return
        }

        const rawLabel = line.label !== undefined
          ? line.label
          : (axis === 'x' ? line.x : line.y)
        const formattedLabel = this.formatLabel(intl, rawLabel)

        if (!formattedLabel) {
          return
        }

        const coordinate = axis === 'x'
          ? context.toCoordinateItem({ x: line.x, y: 0 })
          : context.toCoordinateItem({ x: 0, y: line.y })

        result.push({
          key: `grid-${axis}-${line.name}`,
          label: formattedLabel,
          labelShort: line.labelShort ?? formattedLabel,
          labelSecondary: line.labelSecondary,
          position: axis === 'x' ? coordinate.percentX : coordinate.percentY,
          priority: axis === 'x' && (index === 0 || index === customLines.length - 1)
        })
      })

      return result
    },
    []
  )

  /**
   * Returns the resolved axis direction ('x' or 'y').
   *
   * Возвращает направление оси ('x' или 'y').
   * @returns axis direction / направление оси
   */
  getAxis(): ChartAxisDirection {
    return this.props.axis ?? 'x'
  }

  /**
   * Formats explicit prop-supplied items while preserving numeric 0 and hiding null labels.
   *
   * Форматирует явно переданные элементы из props, сохраняя число 0 и скрывая подписи null.
   * @param list explicit input items / явный список входных элементов
   * @returns formatted display items / отформатированный список элементов
   */
  protected formatExplicitItems(list: readonly ChartAxisInputItem[]): ChartAxisDisplayItem[] {
    const intl = new GeoIntl()
    const result: ChartAxisDisplayItem[] = []

    list.forEach((item, index) => {
      const formattedLabel = this.formatLabel(intl, item.label)

      if (!formattedLabel) {
        return
      }

      result.push({
        key: item.key ?? `axis-${index}-${item.position}`,
        label: formattedLabel,
        labelShort: item.labelShort ?? formattedLabel,
        labelSecondary: item.labelSecondary,
        position: item.position,
        priority: Boolean(item.priority)
      })
    })

    return result
  }

  /**
   * Formats a raw label value into a localized string.
   * Preserves numeric `0` as `'0'` and hides `null` / empty strings.
   *
   * Форматирует исходное значение подписи в локализованную строку.
   * Сохраняет число `0` как `'0'` и скрывает `null` / пустые строки.
   * @param intl GeoIntl formatter / форматтер GeoIntl
   * @param label raw label value / исходное значение подписи
   * @returns formatted string or undefined when hidden / отформатированная строка или undefined при скрытии
   */
  protected formatLabel(
    intl: GeoIntl,
    label?: string | number | null
  ): string | undefined {
    if (label === null || label === undefined) {
      return undefined
    }

    if (isString(label)) {
      return label.length > 0 ? label : undefined
    }

    if (typeof label === 'number' && Number.isFinite(label)) {
      return intl.number(label, { maximumFractionDigits: Math.abs(label) > 100 ? 0 : 1 })
    }

    return undefined
  }
}
