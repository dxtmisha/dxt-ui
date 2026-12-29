import { type WidgetPropsBasic, defaultsWidget } from '@dxtmisha/constructor/Widget'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  editing?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type WidgetProps = WidgetPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsWidget,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
