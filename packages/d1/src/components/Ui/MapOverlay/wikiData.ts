import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'center', type: 'MapCoordinates' },
  { name: 'color', type: 'string' },
  { name: 'dashed', type: 'boolean' },
  { name: 'fillColor', type: 'string' },
  { name: 'fillOpacity', type: 'number' },
  { name: 'id', type: 'string' },
  { name: 'opacity', type: 'number' },
  { name: 'points', type: 'readonly MapCoordinates[]' },
  { name: 'radius', type: 'number' },
  { name: 'strokeColor', type: 'string' },
  { name: 'strokeOpacity', type: 'number' },
  { name: 'strokeWeight', type: 'number' },
  { name: 'type', type: 'string', option: ['polyline', 'polygon', 'circle'] },
  { name: 'weight', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const MapOverlayWikiData: WikiDataItem = {
  component: 'MapOverlay',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
