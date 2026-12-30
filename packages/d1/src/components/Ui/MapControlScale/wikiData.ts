import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'latitude', type: 'number' },
  { name: 'maxWidth', type: 'number' },
  { name: 'textMapScale', type: 'TextValue' },
  { name: 'unit', type: 'string', option: ['metric', 'imperial'] },
  { name: 'zoom', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Custom scale bar label content / Пользовательское содержимое подписи масштаба`, properties: [{ name: 'props', type: '(MapScaleBarResult) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const MapControlScaleWikiData: WikiDataItem = {
  component: 'MapControlScale',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
