import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'color', type: 'string' },
  { name: 'coordinates', type: 'MapCoordinates' },
  { name: 'description', type: 'string' },
  { name: 'draggable', type: 'boolean' },
  { name: 'icon', type: 'MapMarkerIcon' },
  { name: 'id', type: 'string' },
  { name: 'label', type: 'string' },
  { name: 'modelCoordinates', type: 'MapCoordinates' },
  { name: 'onUpdate:coordinates', type: 'ModelUpdateHandler<MapCoordinates > | undefined' },
  { name: 'onUpdate:modelCoordinates', type: 'ModelUpdateHandler<MapCoordinates > | undefined' },
  { name: 'openPopup', type: 'boolean' },
  { name: 'title', type: 'string' },
  { name: 'zIndex', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Emitted when the marker is clicked / Событие клика по метке`, properties: [{ name: 'event', type: 'MapMarkerEvent' }] },
  { name: 'dragEnd', description: `Emitted when dragging the marker completes / Событие завершения перетаскивания метки`, properties: [{ name: 'event', type: 'MapMarkerEvent' }] },
  { name: 'update:coordinates', description: `Update coordinates event/ Событие обновления координат`, properties: [{ name: 'value', type: 'MapCoordinates | undefined' }] },
  { name: 'update:modelCoordinates', description: `Update model coordinates event/ Событие обновления координат модели`, properties: [{ name: 'value', type: 'MapCoordinates | undefined' }] }
  // :eventsList [!] System label / Системная метка
]

export const MapMarkerWikiData: WikiDataItem = {
  component: 'MapMarker',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
