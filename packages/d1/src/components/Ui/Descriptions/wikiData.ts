import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'bordered', type: 'boolean' },
  { name: 'colon', type: 'boolean' },
  { name: 'columns', type: 'number' },
  { name: 'compact', type: 'boolean' },
  { name: 'description', type: 'string | number' },
  { name: 'descriptionId', type: 'string' },
  { name: 'dotted', type: 'boolean' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconCopied', type: 'IconValue<IconProps>' },
  { name: 'iconCopy', type: 'IconValue<IconProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'items', type: 'readonly DescriptionsItem[]' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'layout', type: 'string', option: ['horizontal', 'vertical'] },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'schema', type: 'boolean' },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'striped', type: 'boolean' },
  { name: 'textCopiedClipboard', type: 'TextValue' },
  { name: 'textCopy', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Default slot appended below the list / Основной слот под списком записей`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'description', description: `Header description slot / Слот описания заголовка`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'extra', description: `Extra content in the header end area / Дополнительное содержимое справа в заголовке`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'item', description: `Custom full item slot / Пользовательский слот записи целиком`, properties: [{ name: 'props', type: '(DescriptionsSlotData) | undefined' }] },
  { name: 'itemLabel', description: `Custom item label slot / Пользовательский слот названия записи`, properties: [{ name: 'props', type: '(DescriptionsSlotData) | undefined' }] },
  { name: 'itemValue', description: `Custom item value slot / Пользовательский слот значения записи`, properties: [{ name: 'props', type: '(DescriptionsSlotData) | undefined' }] },
  { name: 'label', description: `Header label slot / Слот заголовка`, properties: [{ name: 'props', type: '(() => any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'copy', description: `Emitted when a copyable item value is copied / Испускается при копировании значения записи`, properties: [{ name: 'value', type: 'string' }, { name: 'item', type: 'DescriptionsItem' }] }
  // :eventsList [!] System label / Системная метка
]

export const DescriptionsWikiData: WikiDataItem = {
  component: 'Descriptions',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
