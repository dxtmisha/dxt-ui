import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'string' },
  { name: 'list', type: 'readonly TableOfContentsItem[]' },
  { name: 'observeHide', type: 'boolean' },
  { name: 'offset', type: 'number' },
  { name: 'selected', type: 'string' },
  { name: 'textTableOfContents', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'item', description: `Replaces the text of an item / Заменяет текст пункта`, properties: [{ name: 'props', type: '(TableOfContentsItem) | undefined' }] },
  { name: 'label', description: `Replaces the title / Заменяет заголовок`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `An item of the list is clicked / Нажат пункт списка`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'item', type: 'TableOfContentsItem' }] },
  { name: 'update:selected', description: `The current heading changed / Изменился текущий заголовок`, properties: [{ name: 'id', type: 'string' }] }
  // :eventsList [!] System label / Системная метка
]

export const TableOfContentsWikiData: WikiDataItem = {
  component: 'TableOfContents',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
