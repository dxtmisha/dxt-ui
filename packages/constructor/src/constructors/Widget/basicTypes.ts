import type { ConstrBind } from '@dxtmisha/functional'
import type { WidgetPropsBasic } from './props'

/** Adaptive breakpoint of a widget / Адаптивная точка перелома виджета */
export type WidgetBreakpoint = 'sm' | 'md' | 'lg' | 'xl' | '2xl'

/** Adaptive level: the base values or a breakpoint / Адаптивный уровень: базовые значения или точка перелома */
export type WidgetLevel = 'base' | WidgetBreakpoint

/** Place and size of a widget in grid cells / Место и размер виджета в ячейках сетки */
export type WidgetPlacement = {
  /** Column from the start of the grid, counted from 0 / Колонка от начала сетки, считая с 0 */
  x?: number | string
  /** Row from the top of the grid, counted from 0 / Строка от верха сетки, считая с 0 */
  y?: number | string
  /** Number of occupied columns / Количество занимаемых колонок */
  width?: number | string
  /** Number of occupied rows / Количество занимаемых строк */
  height?: number | string
}

/** Placement overrides for breakpoints / Переопределения положения для точек перелома */
export type WidgetAdaptive = Partial<Record<WidgetBreakpoint, WidgetPlacement>>

/** Type describing components for nested widgets / Тип, описывающий компоненты для вложенных виджетов */
export type WidgetComponentInclude = {
  /** Widget component / Компонент Widget */
  widget?: object
}

/** Type describing properties for nested widgets / Тип, описывающий свойства для вложенных виджетов */
export type WidgetPropsInclude<
  WidgetProps extends WidgetPropsBasic = WidgetPropsBasic
> = {
  /** Shared attributes for the widget component / Общие атрибуты для компонента виджета */
  widgetAttrs?: ConstrBind<WidgetProps>
}
