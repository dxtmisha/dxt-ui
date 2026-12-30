import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'allowCustom', type: 'boolean' },
  { name: 'autoSubmit', type: 'boolean' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'cancelLabel', type: 'string' },
  { name: 'compact', type: 'boolean' },
  { name: 'confirmLabel', type: 'string' },
  { name: 'customLabel', type: 'string' },
  { name: 'description', type: 'string' },
  { name: 'disabled', type: 'boolean' },
  { name: 'icon', type: 'IconValue<IconProps>' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconDir', type: 'boolean' },
  { name: 'iconHide', type: 'boolean' },
  { name: 'iconPalette', type: 'boolean' },
  { name: 'iconSelected', type: 'IconValue<IconProps>' },
  { name: 'iconTurn', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'mode', type: 'string', option: ['single', 'multiple', 'confirm'] },
  { name: 'modelValue', type: 'ChatChoicesValue' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<ChatChoicesValue>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<ChatChoicesValue>' },
  { name: 'options', type: 'ChatChoiceOption[]' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'question', type: 'string' },
  { name: 'resolved', type: 'boolean' },
  { name: 'selected', type: 'boolean' },
  { name: 'textCancel', type: 'TextValue' },
  { name: 'textConfirm', type: 'TextValue' },
  { name: 'textSelectItem', type: 'TextValue' },
  { name: 'value', type: 'ChatChoicesValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Custom actions footer slot / Пользовательский слот подвала действий`, properties: [{ name: 'props', type: '(ChatChoicesSlotData) | undefined' }] },
  { name: 'option', description: `Custom option content slot / Пользовательский слот содержимого варианта`, properties: [{ name: 'props', type: '(ChatChoicesOptionSlotData) | undefined' }] },
  { name: 'question', description: `Custom question header slot / Пользовательский слот заголовка вопроса`, properties: [{ name: 'props', type: '(ChatChoicesSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'cancel', description: `Emitted when the user cancels in confirm mode / Вызывается при отмене в режиме confirm` },
  { name: 'custom', description: `Emitted when the user chooses to enter a custom answer / Вызывается при выборе ввода своего ответа` },
  { name: 'select', description: `Emitted whenever an option is clicked or toggled / Вызывается при выборе или переключении варианта`, properties: [{ name: 'option', type: 'ChatChoiceOption' }, { name: 'value', type: 'ChatChoicesValue' }] },
  { name: 'submit', description: `Emitted when the answer is confirmed / Вызывается при подтверждении ответа`, properties: [{ name: 'value', type: 'ChatChoicesValue' }, { name: 'options', type: 'ChatChoiceOption[]' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'ChatChoicesValue' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'ChatChoicesValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const ChatChoicesWikiData: WikiDataItem = {
  component: 'ChatChoices',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
