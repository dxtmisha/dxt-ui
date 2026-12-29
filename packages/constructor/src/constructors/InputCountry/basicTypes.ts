import type { ConstrBind } from '@dxtmisha/functional'

import type { ComponentIncludeExposeItem } from '../../types/componentInclude'
import { MENU_EXPOSE_ITEMS } from '../Menu/basicTypes'
import type { InputCountryPropsBasic } from './props'
import type { InputCountryExpose } from './types'

/** Exposed methods shared by InputCountry and derived country/language includes / Экспонируемые методы, общие для InputCountry и производных включений стран/языков */
export const INPUT_COUNTRY_EXPOSE_ITEMS: readonly ComponentIncludeExposeItem[] = [
  { name: 'getValue' },
  { name: 'setValue' },
  { name: 'clear' },
  { name: 'isChanged', type: 'boolean' },
  { name: 'checkValidity', type: 'boolean' },
  { name: 'getValidationMessage' },
  { name: 'toFocus' },
  ...MENU_EXPOSE_ITEMS
]

/**
 * Interface for describing which components need to be connected for InputCountry work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы InputCountry.
 */
export type InputCountryComponentInclude = {
  /** InputCountry component configuration / Конфигурация компонента InputCountry */
  inputCountry?: object
}

/**
 * Exposed API returned by InputCountryInclude.
 *
 * Экспортируемое API, возвращаемое InputCountryInclude.
 */
export interface InputCountryExposeInclude extends InputCountryExpose {
  /** Returns the underlying InputCountry component instance / Возвращает экземпляр компонента InputCountry */
  getInputCountryElement(): ConstrBind<InputCountryExpose> | undefined
}

/**
 * Shared parent properties forwarded to an embedded InputCountry component.
 *
 * Общие свойства родителя, передаваемые во встроенный компонент InputCountry.
 * @template InputCountry InputCountry props contract / контракт свойств InputCountry
 */
export type InputCountryPropsInclude<
  InputCountry extends InputCountryPropsBasic = InputCountryPropsBasic
> = {
  /** Additional attributes forwarded to InputCountry / Дополнительные атрибуты, передаваемые в InputCountry */
  inputCountryAttrs?: ConstrBind<InputCountry>
}
