import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'align', type: 'string', option: ['start', 'alternate', 'end'] },
  { name: 'ariaLabel', type: 'string' },
  { name: 'compact', type: 'boolean' },
  { name: 'direction', type: 'string', option: ['vertical', 'horizontal'] },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'items', type: 'readonly TimelineItem[]' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'pending', type: 'string | boolean' },
  { name: 'reverse', type: 'boolean' },
  { name: 'size', type: 'string', option: ['sm', 'md'] },
  { name: 'textLoading', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Default slot appended inside the list after items / Основной слот внутри списка после записей`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'description', description: `Custom description slot / Пользовательский слот описания`, properties: [{ name: 'props', type: '(TimelineSlotData) | undefined' }] },
  { name: 'dot', description: `Custom dot/node slot / Пользовательский слот маркера узла`, properties: [{ name: 'props', type: '(TimelineSlotData) | undefined' }] },
  { name: 'item', description: `Custom full item slot / Пользовательский слот записи целиком`, properties: [{ name: 'props', type: '(TimelineSlotData) | undefined' }] },
  { name: 'label', description: `Custom label slot / Пользовательский слот заголовка`, properties: [{ name: 'props', type: '(TimelineSlotData) | undefined' }] },
  { name: 'pending', description: `Custom pending item content slot / Пользовательский слот ожидающего элемента`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'timestamp', description: `Custom timestamp slot / Пользовательский слот времени`, properties: [{ name: 'props', type: '(TimelineSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const TimelineWikiData: WikiDataItem = {
  component: 'Timeline',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
