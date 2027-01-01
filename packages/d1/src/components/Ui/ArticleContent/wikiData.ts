import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'html', type: 'string' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'sanitizeHtml', type: 'boolean' },
  { name: 'sanitizer', type: '((html: string) => string)' },
  { name: 'tag', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Content shown when html is empty / Содержимое, когда html пуст`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const ArticleContentWikiData: WikiDataItem = {
  component: 'ArticleContent',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
