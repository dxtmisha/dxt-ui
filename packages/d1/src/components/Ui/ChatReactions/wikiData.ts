import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'addable', type: 'boolean' },
  { name: 'ariaLabel', type: 'string' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'chipAttrs', type: 'ConstrBind<ChipProps>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'iconAdd', type: 'IconValue<IconProps>' },
  { name: 'list', type: 'readonly ChatReactionItem[]' },
  { name: 'textAddReaction', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Content after the reactions, for example an emoji picker trigger / Содержимое после реакций, например кнопка выбора эмодзи`, properties: [{ name: 'props', type: '(() => any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'add', description: `The add button was pressed / Нажата кнопка добавления`, properties: [{ name: 'event', type: 'MouseEvent' }] },
  { name: 'select', description: `A reaction was toggled; 'selected' is the requested new state / Реакция переключена; 'selected' — запрошенное новое состояние`, properties: [{ name: 'value', type: 'string' }, { name: 'selected', type: 'boolean' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChatReactionsWikiData: WikiDataItem = {
  component: 'ChatReactions',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
