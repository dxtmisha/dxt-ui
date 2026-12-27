import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'alt', type: 'string' },
  { name: 'ariaLabel', type: 'string' },
  { name: 'buttonZoomInAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonZoomOutAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonZoomResetAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'doubleClickZoom', type: 'number' },
  { name: 'iconZoomIn', type: 'IconValue<IconProps>' },
  { name: 'iconZoomOut', type: 'IconValue<IconProps>' },
  { name: 'iconZoomReset', type: 'IconValue<IconProps>' },
  { name: 'image', type: 'string | ConstrBind<ImageProps>' },
  { name: 'imageAttrs', type: 'ConstrBind<ImageProps>' },
  { name: 'maxZoom', type: 'number' },
  { name: 'minZoom', type: 'number' },
  { name: 'modelZoom', type: 'number' },
  { name: 'showControls', type: 'boolean' },
  { name: 'textZoomArea', type: 'TextValue' },
  { name: 'textZoomIn', type: 'TextValue' },
  { name: 'textZoomOut', type: 'TextValue' },
  { name: 'textZoomReset', type: 'TextValue' },
  { name: 'wheel', type: 'boolean' },
  { name: 'zoom', type: 'number' },
  { name: 'zoomStep', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'controls', properties: [{ name: 'props', type: '(ImageZoomSlotData) | undefined' }] },
  { name: 'default', properties: [{ name: 'props', type: '(ImageZoomSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'update:modelZoom', properties: [{ name: 'zoom', type: 'number' }] },
  { name: 'update:zoom', properties: [{ name: 'zoom', type: 'number' }] },
  { name: 'zoom', properties: [{ name: 'detail', type: 'ImageZoomDetail' }] }
  // :eventsList [!] System label / Системная метка
]

export const ImageZoomWikiData: WikiDataItem = {
  component: 'ImageZoom',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
