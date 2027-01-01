import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'copyHide', type: 'boolean' },
  { name: 'delayHide', type: 'number' },
  { name: 'iconCopied', type: 'IconValue' },
  { name: 'iconCopy', type: 'IconValue' },
  { name: 'iconEmail', type: 'IconValue' },
  { name: 'iconShare', type: 'IconValue' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'nativeHide', type: 'boolean' },
  { name: 'networks', type: 'readonly ShareNetwork[]' },
  { name: 'textCopiedClipboard', type: 'TextValue' },
  { name: 'textCopyLink', type: 'TextValue' },
  { name: 'textEmail', type: 'TextValue' },
  { name: 'textShare', type: 'TextValue' },
  { name: 'title', type: 'string' },
  { name: 'url', type: 'string' },
  { name: 'vertical', type: 'boolean' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Additional content after the buttons / Дополнительное содержимое после кнопок`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'copy', description: `The link is copied to the clipboard / Ссылка скопирована в буфер обмена`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'share', description: `The link is sent to a network or the system dialog / Ссылка отправлена в сеть или системное окно`, properties: [{ name: 'network', type: 'ShareNetwork | "native"' }, { name: 'url', type: 'string' }] }
  // :eventsList [!] System label / Системная метка
]

export const ShareWikiData: WikiDataItem = {
  component: 'Share',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
