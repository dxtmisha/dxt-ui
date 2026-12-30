import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'
import { wikiInputPlace } from './wikiInputPlace'

/**
 * The wikiInputAddress object contains descriptions of properties for the InputAddress component.
 *
 * Объект wikiInputAddress содержит описания свойств для компонента InputAddress.
 */
export const wikiInputAddress: StorybookArgsToList = {
  'inputAddress.placeType': wikiInputPlace['inputPlace.placeType'],
  'inputAddress.valueMode': wikiInputPlace['inputPlace.valueMode'],
  'inputAddress.country': wikiInputPlace['inputPlace.country'],
  'inputAddress.countryCode': wikiInputPlace['inputPlace.countryCode'],
  'inputAddress.region': wikiInputPlace['inputPlace.region'],
  'inputAddress.city': wikiInputPlace['inputPlace.city'],
  'inputAddress.district': wikiInputPlace['inputPlace.district'],
  'inputAddress.street': wikiInputPlace['inputPlace.street'],
  'inputAddress.queryPrefix': wikiInputPlace['inputPlace.queryPrefix'],
  'inputAddress.querySeparator': wikiInputPlace['inputPlace.querySeparator'],
  'inputAddress.placesService': wikiInputPlace['inputPlace.placesService'],
  'inputAddress.provider': wikiInputPlace['inputPlace.provider'],
  'inputAddress.providerCountryCode': wikiInputPlace['inputPlace.providerCountryCode'],
  'inputAddress.language': wikiInputPlace['inputPlace.language'],
  'inputAddress.limit': wikiInputPlace['inputPlace.limit'],
  'inputAddress.strict': wikiInputPlace['inputPlace.strict'],
  'inputAddress.fetchDetails': wikiInputPlace['inputPlace.fetchDetails'],
  'inputAddress.minQuery': wikiInputPlace['inputPlace.minQuery'],
  'inputAddress.delay': wikiInputPlace['inputPlace.delay'],
  'inputAddress.openOnFocus': wikiInputPlace['inputPlace.openOnFocus'],
  'inputAddress.place': wikiInputPlace['inputPlace.place'],
  'inputAddress.coordinates': wikiInputPlace['inputPlace.coordinates'],
  'inputAddress.near': wikiInputPlace['inputPlace.near'],
  'inputAddress.radius': wikiInputPlace['inputPlace.radius'],
  'inputAddress.bounds': wikiInputPlace['inputPlace.bounds'],
  'inputAddress.rules': wikiInputPlace['inputPlace.rules'],
  'inputAddress.showGeolocation': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays a trailing button to detect the user address via browser geolocation and reverse geocoding',
        ru: 'Показывает кнопку определения адреса по текущей геолокации браузера с обратным геокодированием'
      }
    }
  },
  'inputAddress.geolocation': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Explicit MapGeolocationContract instance overriding useMapGeolocation()',
        ru: 'Явный экземпляр сервиса геолокации MapGeolocationContract вместо useMapGeolocation()'
      }
    },
    hide: true
  },
  'inputAddress.geolocationOptions': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Browser geolocation options such as enableHighAccuracy, timeout, and maximumAge',
        ru: 'Параметры браузерной геолокации (enableHighAccuracy, timeout, maximumAge)'
      }
    },
    hide: true
  },
  'inputAddress.iconGeolocation': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Custom icon for the trailing geolocation trigger button',
        ru: 'Пользовательская иконка для кнопки определения местоположения'
      }
    }
  }
}
