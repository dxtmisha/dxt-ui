import type { TextWidgetResizePropsInclude } from '../../types/textTypes'
import type { WidgetAdaptive, WidgetPlacement } from './basicTypes'

/** Widget design token properties / Свойства дизайн-токенов Widget */
type WidgetPropsToken = {
  // :type [!] System label / Системная метка
  editing?: boolean
  // :type [!] System label / Системная метка
}

/** Basic properties of the Widget component / Базовые свойства компонента Widget */
export type WidgetPropsBasic = WidgetPlacement
  & TextWidgetResizePropsInclude
  & {
    /** Identifier of the widget / Идентификатор виджета */
    value?: string

    /** Place and size overrides for breakpoints / Переопределения места и размера для точек перелома */
    adaptive?: WidgetAdaptive

    /** Shows the resize handle while editing / Показывает маркер изменения размера во время редактирования */
    resizable?: boolean

    /** Identifier of the element describing the resize handle / Идентификатор элемента, описывающего маркер изменения размера */
    handleDescribedby?: string

    /** Blocks the content as during editing: no focus and no events / Блокирует содержимое как при редактировании: без фокуса и событий */
    contentInert?: boolean

    /** Keeps the content available during editing / Оставляет содержимое доступным при редактировании */
    contentActive?: boolean

    /** HTML tag name for the root element / Имя HTML-тега для корневого элемента */
    tag?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type WidgetProps = WidgetPropsBasic & WidgetPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsWidget = {
  tag: 'div',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
