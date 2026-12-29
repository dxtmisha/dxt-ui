import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'clockPeriodAttrs', type: 'ConstrBind<ClockPeriodPropsBasic>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'hourFormat', type: 'string', option: ['auto', '12', '24'] },
  { name: 'label', type: 'string' },
  { name: 'locale', type: 'string' },
  { name: 'max', type: 'string' },
  { name: 'min', type: 'string' },
  { name: 'minuteStep', type: 'NumberOrString' },
  { name: 'mode', type: 'string', option: ['input', 'button'] },
  { name: 'modelValue', type: 'ClockInputValue' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<ClockInputValue>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<ClockInputValue>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'period', type: 'string', option: ['am', 'pm'] },
  { name: 'readonly', type: 'boolean' },
  { name: 'showPeriod', type: 'boolean' },
  { name: 'showSeconds', type: 'boolean' },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'textEnterTime', type: 'TextValue' },
  { name: 'textHour', type: 'TextValue' },
  { name: 'textMinute', type: 'TextValue' },
  { name: 'textSecond', type: 'TextValue' },
  { name: 'textSelectTime', type: 'TextValue' },
  { name: 'value', type: 'ClockInputValue' },
  { name: 'view', type: 'string', option: ['hour', 'minute', 'second'] }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'enter', description: `Emitted when Enter is pressed in a field / Генерируется при нажатии Enter в поле` },
  { name: 'input', description: `Emitted when the user changes a unit / Генерируется при изменении единицы пользователем`, properties: [{ name: 'event', type: 'ClockInputEventData' }, { name: 'value', type: 'string | undefined' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'update:view', description: `Emitted when the edited unit changes / Генерируется при смене редактируемой единицы`, properties: [{ name: 'view', type: 'TimePickerView' }] },
  { name: 'validity', description: `Emitted when the typed text becomes correct or incorrect / Генерируется, когда набранный текст становится корректным или некорректным`, properties: [{ name: 'isValid', type: 'boolean' }] }
  // :eventsList [!] System label / Системная метка
]

export const ClockInputWikiData: WikiDataItem = {
  component: 'ClockInput',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
