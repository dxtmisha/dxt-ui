import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'direction', type: 'string', option: ['vertical', 'horizontal'] },
  { name: 'disabled', type: 'boolean' },
  { name: 'iconZoomIn', type: 'IconValue' },
  { name: 'iconZoomOut', type: 'IconValue' },
  { name: 'maxZoom', type: 'number' },
  { name: 'minZoom', type: 'number' },
  { name: 'showLevel', type: 'boolean' },
  { name: 'step', type: 'number' },
  { name: 'textMapControls', type: 'TextValue' },
  { name: 'textZoomIn', type: 'TextValue' },
  { name: 'textZoomOut', type: 'TextValue' },
  { name: 'zoom', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'level', description: `Custom zoom level indicator content / Пользовательское содержимое индикатора масштаба`, properties: [{ name: 'props', type: '({ zoom: number; }) | undefined' }] },
  { name: 'zoomIn', description: `Custom zoom-in button content / Пользовательское содержимое кнопки увеличения`, properties: [{ name: 'props', type: '({ zoom: number; disabled: boolean; }) | undefined' }] },
  { name: 'zoomOut', description: `Custom zoom-out button content / Пользовательское содержимое кнопки уменьшения`, properties: [{ name: 'props', type: '({ zoom: number; disabled: boolean; }) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'zoomIn', description: `Emitted when zoom-in button is clicked / Событие нажатия кнопки увеличения масштаба`, properties: [{ name: 'zoom', type: 'number' }] },
  { name: 'zoomOut', description: `Emitted when zoom-out button is clicked / Событие нажатия кнопки уменьшения масштаба`, properties: [{ name: 'zoom', type: 'number' }] }
  // :eventsList [!] System label / Системная метка
]

export const MapControlZoomWikiData: WikiDataItem = {
  component: 'MapControlZoom',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
