import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'closable', type: 'boolean' },
  { name: 'disabled', type: 'boolean' },
  { name: 'dot', type: 'boolean' },
  { name: 'hide', type: 'boolean' },
  { name: 'icon', type: 'IconValue<IconProps>' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconClose', type: 'IconValue<IconProps>' },
  { name: 'iconDir', type: 'boolean' },
  { name: 'iconHide', type: 'boolean' },
  { name: 'iconPalette', type: 'boolean' },
  { name: 'iconTurn', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'outline', type: 'boolean' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'primary', type: 'boolean' },
  { name: 'readonly', type: 'boolean' },
  { name: 'roundedFull', type: 'boolean' },
  { name: 'selected', type: 'boolean' },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'tag', type: 'string' },
  { name: 'textClose', type: 'TextValue' },
  { name: 'tonal', type: 'boolean' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'close', description: `Custom close button slot / Пользовательский слот кнопки закрытия`, properties: [{ name: 'props', type: '((props: { close: (event: MouseEvent) => void; }) => any) | undefined' }] },
  { name: 'default', description: `Default slot for label content / Основной слот для текста метки`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'icon', description: `Custom icon slot / Пользовательский слот иконки`, properties: [{ name: 'props', type: '(() => any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'close', description: `Emitted when the close button is clicked / Испускается при нажатии кнопки закрытия`, properties: [{ name: 'event', type: 'MouseEvent' }] }
  // :eventsList [!] System label / Системная метка
]

export const TagWikiData: WikiDataItem = {
  component: 'Tag',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
