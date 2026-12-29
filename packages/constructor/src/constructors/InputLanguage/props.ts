import type { IconPropsBasic } from '../Icon'
import type { FieldPropsBasic } from '../Field'
import type { FieldLabelPropsBasic } from '../FieldLabel'
import type { FieldMessagePropsBasic } from '../FieldMessage'
import type { FieldCounterPropsBasic } from '../FieldCounter'
import type { ProgressPropsBasic } from '../Progress'
import type { MenuPropsBasic } from '../Menu'
import type { SelectValuePropsBasic } from '../SelectValue'
import { defaultsInputCountry, type InputCountryPropsBasic } from '../InputCountry'

/** InputLanguage design token properties / Свойства дизайн-токенов InputLanguage */
type InputLanguagePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the InputLanguage component.
 *
 * Базовые свойства компонента InputLanguage.
 */
export type InputLanguagePropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Field extends FieldPropsBasic = FieldPropsBasic,
  FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic,
  FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic,
  FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic,
  Menu extends MenuPropsBasic = MenuPropsBasic,
  SelectValue extends SelectValuePropsBasic = SelectValuePropsBasic
> = InputCountryPropsBasic<
  Icon,
  Field,
  FieldLabel,
  FieldMessage,
  FieldCounter,
  Progress,
  Menu,
  SelectValue
>

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type InputLanguageProps = InputLanguagePropsBasic & InputLanguagePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsInputLanguage = {
  ...defaultsInputCountry,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
