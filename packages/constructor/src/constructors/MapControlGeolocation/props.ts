import type {
  MapGeolocationOptions,
  MapProviderName,
  MapZoom
} from '@dxtmisha/maps'

import type { MapGeolocationContract } from '../../types/mapTypes'

import type { ButtonPropsBasic, ButtonPropsInclude } from '../Button'
import type { IconValue } from '../Icon'

import type { TextMapGeolocationPropsInclude } from '../../types/textTypes'

/** MapControlGeolocation design token properties / Свойства дизайн-токенов MapControlGeolocation */
type MapControlGeolocationPropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the MapControlGeolocation component.
 *
 * Базовые свойства компонента MapControlGeolocation.
 */
export type MapControlGeolocationPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic
> = ButtonPropsInclude<Button>
  & TextMapGeolocationPropsInclude
  & {
    /** Explicit geolocation service instance / Явный экземпляр сервиса геолокации */
    geolocation?: MapGeolocationContract
    /** Browser geolocation request options / Параметры запроса геолокации браузера */
    geolocationOptions?: MapGeolocationOptions
    /** Optional provider override for standalone usage / Необязательное переопределение провайдера */
    provider?: MapProviderName
    /** Optional provider country code override / Необязательное переопределение кода страны для выбора провайдера */
    providerCountryCode?: string
    /** Whether to smoothly move the map to located coordinates / Перемещать ли карту к определённым координатам */
    flyTo?: boolean
    /** Target zoom level when moving the map / Целевой масштаб при перемещении карты */
    zoom?: MapZoom
    /** Whether to reverse geocode located coordinates into a place object / Выполнять ли обратное геокодирование в объект места */
    resolvePlace?: boolean
    /** Disabled state / Отключённое состояние */
    disabled?: boolean
    /** Custom icon for the geolocation button / Пользовательская иконка кнопки геолокации */
    iconGeolocation?: IconValue
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MapControlGeolocationProps = MapControlGeolocationPropsBasic & MapControlGeolocationPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMapControlGeolocation = {
  flyTo: true,
  resolvePlace: false,
  iconGeolocation: 'my_location',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
