import type { MapGeolocationOptions } from '@dxtmisha/maps'

import type { MapGeolocationContract } from '../../types/mapTypes'

import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { FieldPropsBasic } from '../Field'
import type { FieldCounterPropsBasic } from '../FieldCounter'
import type { FieldLabelPropsBasic } from '../FieldLabel'
import type { FieldMessagePropsBasic } from '../FieldMessage'
import type { IconPropsBasic, IconValue } from '../Icon'
import { defaultsInputPlace, type InputPlacePropsBasic } from '../InputPlace'
import type { MenuPropsBasic } from '../Menu'
import type { ProgressPropsBasic } from '../Progress'

import type {
  TextEnterAddressPropsInclude,
  TextMapGeolocationPropsInclude
} from '../../types/textTypes'

/** InputAddress design token properties / Свойства дизайн-токенов InputAddress */
type InputAddressPropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the InputAddress component.
 * Inherits all InputPlace props (hidden context prefixes, places service connection, dual v-model)
 * and adds optional current-location geolocation detection.
 *
 * Базовые свойства компонента InputAddress.
 * Наследует все свойства InputPlace (скрытые префиксы, подключение сервиса карт, двойной v-model)
 * и добавляет опциональное определение адреса по текущей геолокации.
 */
export type InputAddressPropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Field extends FieldPropsBasic = FieldPropsBasic,
  FieldLabel extends FieldLabelPropsBasic = FieldLabelPropsBasic,
  FieldMessage extends FieldMessagePropsBasic = FieldMessagePropsBasic,
  FieldCounter extends FieldCounterPropsBasic = FieldCounterPropsBasic,
  Progress extends ProgressPropsBasic = ProgressPropsBasic,
  Menu extends MenuPropsBasic = MenuPropsBasic,
  Button extends ButtonPropsBasic = ButtonPropsBasic
> = InputPlacePropsBasic<Icon, Field, FieldLabel, FieldMessage, FieldCounter, Progress, Menu>
  & ButtonPropsInclude<Button>
  & TextEnterAddressPropsInclude
  & TextMapGeolocationPropsInclude
  & {
    /** Whether to display a current-location detection button / Показывать ли кнопку определения текущего местоположения */
    showGeolocation?: boolean
    /** Explicit geolocation service instance / Явный экземпляр сервиса геолокации */
    geolocation?: MapGeolocationContract
    /** Browser geolocation request options / Параметры запроса геолокации браузера */
    geolocationOptions?: MapGeolocationOptions
    /** Custom icon for the geolocation trigger button / Пользовательская иконка кнопки геолокации */
    iconGeolocation?: IconValue
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type InputAddressProps = InputAddressPropsBasic & InputAddressPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsInputAddress = {
  ...defaultsInputPlace,
  placeType: 'address',
  autocomplete: 'street-address',
  showGeolocation: false,
  iconGeolocation: 'my_location',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
