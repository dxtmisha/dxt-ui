import { forEach, isFilledOrNumber } from '@dxtmisha/functional-basic'
import type { DesignName } from '@dxtmisha/functional'

import type { WidgetBreakpoint, WidgetLevel } from './basicTypes'

/** Breakpoints from the narrowest to the widest / Точки перелома от самой узкой к самой широкой */
export const WIDGET_BREAKPOINTS: readonly WidgetBreakpoint[] = ['sm', 'md', 'lg', 'xl', '2xl']

/** Adaptive levels in the order of cascading / Адаптивные уровни в порядке каскада */
export const WIDGET_LEVELS: readonly WidgetLevel[] = ['base', ...WIDGET_BREAKPOINTS]

/**
 * Mobile-first cascade of values by breakpoints, shared by widgets and the widget grid.
 *
 * Каскад значений по точкам перелома от мобильных устройств, общий для виджетов и сетки виджетов.
 */
export class WidgetCascade {
  /**
   * Merges the base values with all overrides up to the given level.
   * Undefined fields keep the value of the previous level.
   *
   * Объединяет базовые значения со всеми переопределениями до указанного уровня.
   * Незаданные поля сохраняют значение предыдущего уровня.
   * @param base base values / базовые значения
   * @param adaptive overrides for breakpoints / переопределения для точек перелома
   * @param level requested level / запрошенный уровень
   * @returns values of the level / значения уровня
   */
  static resolve<T extends object>(
    base: T,
    adaptive: Partial<Record<WidgetBreakpoint, Partial<T>>> | undefined,
    level: WidgetLevel
  ): T {
    const result: Record<string, unknown> = { ...base } as Record<string, unknown>
    const end = WIDGET_LEVELS.indexOf(level)

    for (let index = 1; index <= end; index++) {
      const item = adaptive?.[WIDGET_LEVELS[index] as WidgetBreakpoint]

      if (item) {
        forEach(item as Record<string, unknown>, (value, key: string) => {
          if (value !== undefined) {
            result[key] = value
          }
        })
      }
    }

    return result as T
  }

  /**
   * Converts values of all levels into CSS variables.
   * Only filled values are written, the cascade itself is performed by CSS.
   *
   * Преобразует значения всех уровней в CSS-переменные.
   * Записываются только заполненные значения, сам каскад выполняет CSS.
   * @param naming component naming helper / помощник именования компонента
   * @param base base values / базовые значения
   * @param adaptive overrides for breakpoints / переопределения для точек перелома
   * @returns CSS variables / CSS-переменные
   */
  static toStyles<T extends object>(
    naming: DesignName,
    base: T,
    adaptive: Partial<Record<WidgetBreakpoint, Partial<T>>> | undefined
  ): Record<string, string> {
    const styles: Record<string, string> = {}
    const add = (values: object, level?: WidgetBreakpoint) => {
      forEach(values as Record<string, unknown>, (value, name: string) => {
        if (isFilledOrNumber(value)) {
          const key = level ? naming.getStyle(name, level) : naming.getStyle(name)

          styles[key] = String(value)
        }
      })
    }

    add(base)

    for (const level of WIDGET_BREAKPOINTS) {
      const item = adaptive?.[level]

      if (item) {
        add(item, level)
      }
    }

    return styles
  }
}
