import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'flyTo', type: 'boolean' },
  { name: 'geolocation', type: 'MapGeolocationContract' },
  { name: 'geolocationOptions', type: 'MapGeolocationOptions' },
  { name: 'iconGeolocation', type: 'IconValue' },
  { name: 'provider', type: 'string', option: ['google', 'openStreetMap', 'mapbox', 'yandex', 'twoGis', 'amap', 'baidu', 'goong', 'vietmap', 'google', 'openStreetMap', 'mapbox', 'yandex', 'twoGis', 'amap', 'baidu', 'goong', 'vietmap'] },
  { name: 'providerCountryCode', type: 'string' },
  { name: 'resolvePlace', type: 'boolean' },
  { name: 'textMapGeolocation', type: 'TextValue' },
  { name: 'zoom', type: 'string', option: ['world', 'continent', 'country', 'region', 'city', 'district', 'street', 'building'] }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Custom button content / Пользовательское содержимое кнопки`, properties: [{ name: 'props', type: '({ loading: boolean; disabled: boolean; }) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'error', description: `Emitted when geolocation fails / Событие ошибки определения геолокации`, properties: [{ name: 'event', type: 'MapErrorEvent' }] },
  { name: 'locate', description: `Emitted when user position is located / Событие определения местоположения пользователя`, properties: [{ name: 'event', type: 'MapGeolocationEvent' }] }
  // :eventsList [!] System label / Системная метка
]

export const MapControlGeolocationWikiData: WikiDataItem = {
  component: 'MapControlGeolocation',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
