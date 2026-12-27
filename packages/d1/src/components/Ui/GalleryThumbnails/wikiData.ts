import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'control', type: 'boolean' },
  { name: 'imageAttrs', type: 'ConstrBind<ImageProps>' },
  { name: 'list', type: 'GalleryThumbnailsItem[]' },
  { name: 'modelSelected', type: 'string | number' },
  { name: 'onUpdate:modelSelected', type: 'ModelUpdateHandler<number>' },
  { name: 'onUpdate:selected', type: 'ModelUpdateHandler<number>' },
  { name: 'selected', type: 'string | number' },
  { name: 'textSlide', type: 'TextValue' },
  { name: 'textThumbnails', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'item', properties: [{ name: 'props', type: '(GalleryThumbnailsSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'change', properties: [{ name: 'selected', type: 'number' }, { name: 'item', type: 'GalleryThumbnailsItem | undefined' }] },
  { name: 'update:modelSelected', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'number' }] },
  { name: 'update:selected', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'number' }] }
  // :eventsList [!] System label / Системная метка
]

export const GalleryThumbnailsWikiData: WikiDataItem = {
  component: 'GalleryThumbnails',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
