import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonPropsBasic>' },
  { name: 'direction', type: 'string', option: ['vertical', 'horizontal'] },
  { name: 'disabled', type: 'boolean' },
  { name: 'disableFocusReturn', type: 'boolean' },
  { name: 'iconMapType', type: 'IconValue' },
  { name: 'mapType', type: 'string', option: ['roadmap', 'satellite', 'hybrid', 'terrain'] },
  { name: 'menuAttrs', type: 'ConstrBind<MenuPropsBasic>' },
  { name: 'mode', type: 'string', option: ['menu', 'buttons'] },
  { name: 'modelMapType', type: 'string', option: ['roadmap', 'satellite', 'hybrid', 'terrain'] },
  { name: 'onUpdate:mapType', type: 'ModelUpdateHandler<MapType>' },
  { name: 'onUpdate:modelMapType', type: 'ModelUpdateHandler<MapType>' },
  { name: 'textMapHybrid', type: 'TextValue' },
  { name: 'textMapRoadmap', type: 'TextValue' },
  { name: 'textMapSatellite', type: 'TextValue' },
  { name: 'textMapTerrain', type: 'TextValue' },
  { name: 'textMapType', type: 'TextValue' },
  { name: 'types', type: 'readonly MapType[]' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'option', description: `Custom option label in buttons mode / Пользовательское содержимое кнопки слоя`, properties: [{ name: 'props', type: '(MapControlMapTypeOption) | undefined' }] },
  { name: 'trigger', description: `Custom trigger content in menu mode / Пользовательское содержимое триггера в режиме меню`, properties: [{ name: 'props', type: '({ mapType: MapType; label: string; disabled: boolean; }) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'change', description: `Emitted when active map layer type changes / Событие смены типа базового слоя карты`, properties: [{ name: 'mapType', type: 'MapType' }] },
  { name: 'update:mapType', description: `Update map type event/ Событие обновления типа карты`, properties: [{ name: 'value', type: 'MapType' }] },
  { name: 'update:modelMapType', description: `Update model map type event/ Событие обновления типа карты модели`, properties: [{ name: 'value', type: 'MapType' }] }
  // :eventsList [!] System label / Системная метка
]

export const MapControlMapTypeWikiData: WikiDataItem = {
  component: 'MapControlMapType',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
