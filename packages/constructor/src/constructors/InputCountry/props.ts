import type { IconPropsBasic } from '../Icon'
import type { FieldPropsBasic } from '../Field'
import type { FieldLabelPropsBasic } from '../FieldLabel'
import type { FieldMessagePropsBasic } from '../FieldMessage'
import type { FieldCounterPropsBasic } from '../FieldCounter'
import type { ProgressPropsBasic } from '../Progress'
import type { MenuPropsBasic } from '../Menu'
import type { SelectValuePropsBasic } from '../SelectValue'
import { defaultsSelect, type SelectPropsBasic } from '../Select'

/** InputCountry design token properties / Свойства дизайн-токенов InputCountry */
type InputCountryPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the InputCountry component.
 *
 * Базовые свойства компонента InputCountry.
 */
export type InputCountryPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Field extends FieldPropsBasic = FieldPropsBasic,
  FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic,
  FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic,
  FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic,
  Menu extends MenuPropsBasic = MenuPropsBasic,
  SelectValue extends SelectValuePropsBasic = SelectValuePropsBasic
> = Omit<
  SelectPropsBasic<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress, Menu, SelectValue>,
  'option'
>
& {
  // Value
  /**
   * Filter countries by code (ISO 3166-1 alpha-2) /
   * Фильтр стран по кодам (ISO 3166-1 alpha-2)
   */
  list?: string[]

  // Style
  /** Whether to show the phone code / Показывать ли код телефона */
  showPhoneCode?: boolean
  /** Starting length for search highlighting / Начальная длина для подсветки поиска */
  highlightLengthStart?: number
  /** Whether to show the selected flag icon inside the field / Показывать ли иконку флага выбранного элемента внутри поля */
  iconShow?: boolean

  // Technical
  /** Representation language / Язык представления */
  language?: string
}

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type InputCountryProps = InputCountryPropsBasic & InputCountryPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsInputCountry = {
  ...defaultsSelect,
  highlightLengthStart: 1,
  showSearch: true,
  filterMode: false,
  iconShow: true,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
