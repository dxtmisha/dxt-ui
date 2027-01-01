import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'bounds', type: 'MapBounds' },
  { name: 'city', type: 'string' },
  { name: 'clearable', type: 'boolean' },
  { name: 'coordinates', type: 'MapCoordinates' },
  { name: 'country', type: 'string' },
  { name: 'countryCode', type: 'string' },
  { name: 'delay', type: 'number' },
  { name: 'disabled', type: 'boolean' },
  { name: 'iconSearch', type: 'IconValue<IconProps>' },
  { name: 'inputPlaceAttrs', type: 'ConstrBind<InputPlaceProps>' },
  { name: 'language', type: 'string' },
  { name: 'limit', type: 'number' },
  { name: 'markerId', type: 'string' },
  { name: 'minQuery', type: 'number' },
  { name: 'modelCoordinates', type: 'MapCoordinates' },
  { name: 'modelPlace', type: 'MapPlaceData' },
  { name: 'modelValue', type: 'InputPlaceValue' },
  { name: 'moveMap', type: 'boolean' },
  { name: 'near', type: 'MapCoordinates' },
  { name: 'onUpdate:coordinates', type: 'ModelUpdateHandler<MapCoordinates > | undefined' },
  { name: 'onUpdate:modelCoordinates', type: 'ModelUpdateHandler<MapCoordinates > | undefined' },
  { name: 'onUpdate:modelPlace', type: 'ModelUpdateHandler<MapPlaceData > | undefined' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<InputPlaceValue>' },
  { name: 'onUpdate:place', type: 'ModelUpdateHandler<MapPlaceData > | undefined' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<InputPlaceValue>' },
  { name: 'place', type: 'MapPlaceData' },
  { name: 'placeholder', type: 'string' },
  { name: 'placesService', type: 'PlacesServiceContract<PlaceAbstract<unknown>>' },
  { name: 'placeType', type: 'string', option: ['region', 'country', 'city', 'district', 'street', 'address', 'pointOfInterest'] },
  { name: 'provider', type: 'string', option: ['google', 'openStreetMap', 'mapbox', 'yandex', 'twoGis', 'amap', 'baidu', 'goong', 'vietmap', 'google', 'openStreetMap', 'mapbox', 'yandex', 'twoGis', 'amap', 'baidu', 'goong', 'vietmap'] },
  { name: 'providerCountryCode', type: 'string' },
  { name: 'queryPrefix', type: 'string | readonly string[]' },
  { name: 'radius', type: 'number' },
  { name: 'region', type: 'string' },
  { name: 'rules', type: 'MapPlaceRulesInput' },
  { name: 'showMarker', type: 'boolean' },
  { name: 'strict', type: 'boolean' },
  { name: 'textMapSearch', type: 'TextValue' },
  { name: 'value', type: 'InputPlaceValue' },
  { name: 'zoom', type: 'string', option: ['world', 'continent', 'country', 'region', 'city', 'district', 'street', 'building'] }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Custom search control presentation / Пользовательское отображение контрола поиска`, properties: [{ name: 'props', type: '(MapControlSearchSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'clear', description: `Emitted when search input is cleared / Событие очистки поля поиска` },
  { name: 'error', description: `Emitted when places service lookup fails / Событие ошибки сервиса поиска мест`, properties: [{ name: 'event', type: 'InputPlaceErrorEvent' }] },
  { name: 'select', description: `Emitted when a place suggestion is selected / Событие выбора найденного места`, properties: [{ name: 'event', type: 'InputPlaceSelectEvent' }] },
  { name: 'update:coordinates', description: `Update coordinates event/ Событие обновления координат`, properties: [{ name: 'value', type: 'MapCoordinates | undefined' }] },
  { name: 'update:modelCoordinates', description: `Update model coordinates event/ Событие обновления координат модели`, properties: [{ name: 'value', type: 'MapCoordinates | undefined' }] },
  { name: 'update:modelPlace', description: `Update model place event/ Событие обновления места модели`, properties: [{ name: 'value', type: 'MapPlaceData | undefined' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'InputPlaceValue' }] },
  { name: 'update:place', description: `Update place event/ Событие обновления места`, properties: [{ name: 'value', type: 'MapPlaceData | undefined' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'InputPlaceValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const MapControlSearchWikiData: WikiDataItem = {
  component: 'MapControlSearch',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
