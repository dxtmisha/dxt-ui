import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'code', type: 'boolean' },
  { name: 'delayHide', type: 'number' },
  { name: 'iconCopied', type: 'IconValue<IconProps>' },
  { name: 'iconCopy', type: 'IconValue<IconProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'textCodeSample', type: 'TextValue' },
  { name: 'textCopiedClipboard', type: 'TextValue' },
  { name: 'textCopy', type: 'TextValue' },
  { name: 'value', type: 'NumberOrString' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Custom presentation of the value, for example highlighted code / Своё представление значения, например подсвеченный код`, properties: [{ name: 'props', type: '(SnippetSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'copy', description: `Event triggered after the value is copied to the clipboard / Событие после копирования значения в буфер обмена`, properties: [{ name: 'value', type: 'string' }] }
  // :eventsList [!] System label / Системная метка
]

export const SnippetWikiData: WikiDataItem = {
  component: 'Snippet',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
