import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'author', type: 'string' },
  { name: 'cite', type: 'string' },
  { name: 'image', type: 'string | ConstrBind<ImageProps>' },
  { name: 'imageAttrs', type: 'ConstrBind<ImageProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'role', type: 'string' },
  { name: 'text', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'author', description: `Replaces the author and role / Заменяет автора и роль`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] },
  { name: 'default', description: `Replaces the text of the quote / Заменяет текст цитаты`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const QuoteWikiData: WikiDataItem = {
  component: 'Quote',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
