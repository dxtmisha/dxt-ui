import { type FormattedUnitPropsBasic, defaultsFormattedUnit } from '@dxtmisha/constructor/FormattedUnit'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type FormattedUnitProps = FormattedUnitPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsFormattedUnit,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
