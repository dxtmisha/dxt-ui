import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'ariaLabelledby', type: 'string' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'itemAttrs', type: 'ConstrBind<SocialItemProps>' },
  { name: 'list', type: 'readonly SocialItemProps[]' },
  { name: 'role', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Default slot / Слот по умолчанию`, properties: [{ name: 'props', type: '((props?: Record<string, unknown> | undefined) => any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const SocialListWikiData: WikiDataItem = {
  component: 'SocialList',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
