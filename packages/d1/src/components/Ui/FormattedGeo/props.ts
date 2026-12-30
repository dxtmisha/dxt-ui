import { type FormattedGeoPropsBasic, defaultsFormattedGeo } from '@dxtmisha/constructor/FormattedGeo'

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
export type FormattedGeoProps = FormattedGeoPropsBasic & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsFormattedGeo,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
