import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'author', type: 'string' },
  { name: 'authorHref', type: 'string' },
  { name: 'date', type: 'NumberOrStringOrDate' },
  { name: 'formattedDateAttrs', type: 'ConstrBind<FormattedDateProps>' },
  { name: 'image', type: 'string | ConstrBind<ImageProps>' },
  { name: 'imageAttrs', type: 'ConstrBind<ImageProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'language', type: 'string' },
  { name: 'readingTime', type: 'NumberOrString' },
  { name: 'textReadingTime', type: 'TextValue' },
  { name: 'textViewsCount', type: 'TextValue' },
  { name: 'views', type: 'NumberOrString' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'author', description: `Replaces the author / Заменяет автора`, properties: [{ name: 'props', type: '(ArticleMetaSlotData) | undefined' }] },
  { name: 'default', description: `Additional content at the end / Дополнительное содержимое в конце`, properties: [{ name: 'props', type: '(ArticleMetaSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const ArticleMetaWikiData: WikiDataItem = {
  component: 'ArticleMeta',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
