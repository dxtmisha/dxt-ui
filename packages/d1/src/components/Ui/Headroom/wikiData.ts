import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'disappears', type: 'boolean' },
  { name: 'scrollElement', type: 'string | ElementOrWindow' },
  { name: 'tag', type: 'string' },
  { name: 'transformThreshold', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Default slot for headroom content / Основной слот для содержимого headroom`, properties: [{ name: 'props', type: '((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'headroomScroll', description: `Triggered when scroll container scrolls / Срабатывает при прокрутке контейнера`, properties: [{ name: 'event', type: 'HeadroomEventItem' }] },
  { name: 'headroomSticky', description: `Triggered when sticky state changes / Срабатывает при изменении состояния прилипания`, properties: [{ name: 'event', type: 'HeadroomEventItem' }] }
  // :eventsList [!] System label / Системная метка
]

export const HeadroomWikiData: WikiDataItem = {
  component: 'Headroom',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
