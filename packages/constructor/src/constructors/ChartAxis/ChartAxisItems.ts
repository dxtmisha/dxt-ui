import { computedByLanguage } from '@dxtmisha/functional'
import { GeoIntl, isNumber, isString } from '@dxtmisha/functional-basic'

import type { ChartContextInclude } from '../../classes/Chart/ChartContextInclude'
import { ChartMath } from '../../classes/Chart/ChartMath'

import type { ChartAxisDirection, ChartAxisInputItem } from '../../types/chartTypes'
import type { ChartAxisItem } from './basicTypes'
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
  readonly items = computedByLanguage<ChartAxisItem[], ChartAxisItem[]>(
    () => {
      const axis = this.getAxis()

      if (this.props.items !== undefined) {
        return this.formatExplicitItems(this.props.items)
      }

      const context = this.context()
      const intl = new GeoIntl()
      const result: ChartAxisItem[] = []
      const usedKeys = new Set<string>()
      const autoTicks = axis === 'x' ? context.getTickListX() : context.getTickListY()

      for (const tick of autoTicks) {
        result.push({
          key: ChartMath.getUniqueKey(`tick-${axis}-${tick.value}`, usedKeys),
          label: tick.label,
          labelShort: tick.label,
          position: tick.value,
          priority: false
        })
      }

      const customLines = axis === 'x'
        ? ChartMath.getGridLinesX(context.getGridLines(), true)
        : ChartMath.getGridLinesY(context.getGridLines(), true)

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
          key: ChartMath.getUniqueKey(`grid-${axis}-${line.name}`, usedKeys),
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
  protected formatExplicitItems(list: readonly ChartAxisInputItem[]): ChartAxisItem[] {
    const intl = new GeoIntl()
    const result: ChartAxisItem[] = []
    const usedKeys = new Set<string>()

    list.forEach((item, index) => {
      const formattedLabel = this.formatLabel(intl, item.label)

      if (!formattedLabel) {
        return
      }

      result.push({
        key: ChartMath.getUniqueKey(item.key ?? `axis-${index}-${item.position}`, usedKeys),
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

    if (isNumber(label) && Number.isFinite(label)) {
      const tickRounding = this.context().getTickRounding()
      const roundedValue = ChartMath.roundByStep(label, tickRounding)
      const maximumFractionDigits = ChartMath.getFractionDigits(tickRounding)

      return maximumFractionDigits !== undefined
        ? intl.number(roundedValue, { maximumFractionDigits })
        : intl.number(roundedValue)
    }

    return undefined
  }
}
