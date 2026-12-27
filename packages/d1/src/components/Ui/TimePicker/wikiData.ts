import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'actionsAttrs', type: 'ConstrBind<ActionsPropsBasic>' },
  { name: 'actionsHide', type: 'boolean' },
  { name: 'actionsList', type: 'ConstrBind<ButtonPropsBasic>[]' },
  { name: 'actionsSecondary', type: 'ConstrBind<ButtonPropsBasic>[]' },
  { name: 'allowInput', type: 'boolean' },
  { name: 'autoConfirm', type: 'boolean' },
  { name: 'barsAttrs', type: 'ConstrBind<BarsPropsBasic>' },
  { name: 'barsBackHide', type: 'boolean' },
  { name: 'barsDescription', type: 'string' },
  { name: 'barsHide', type: 'boolean' },
  { name: 'barsLabel', type: 'string | number' },
  { name: 'barsList', type: 'ConstrBind<ButtonPropsBasic>[]' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonPropsBasic>' },
  { name: 'clockDialAttrs', type: 'ConstrBind<ClockDialProps>' },
  { name: 'clockInputAttrs', type: 'ConstrBind<ClockInputProps>' },
  { name: 'clockPeriodAttrs', type: 'ConstrBind<ClockPeriodPropsBasic>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'hourFormat', type: 'string', option: ['auto', '12', '24'] },
  { name: 'iconClock', type: 'IconValue' },
  { name: 'iconEdit', type: 'IconValue' },
  { name: 'inputMode', type: 'boolean' },
  { name: 'label', type: 'string' },
  { name: 'locale', type: 'string' },
  { name: 'max', type: 'string' },
  { name: 'min', type: 'string' },
  { name: 'minuteStep', type: 'NumberOrString' },
  { name: 'modelValue', type: 'string' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<string>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<string>' },
  { name: 'orientation', type: 'string', option: ['vertical', 'horizontal'] },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'readonly', type: 'boolean' },
  { name: 'showActions', type: 'boolean' },
  { name: 'showHeader', type: 'boolean' },
  { name: 'showSeconds', type: 'boolean' },
  { name: 'textAm', type: 'TextValue' },
  { name: 'textCancel', type: 'TextValue' },
  { name: 'textClock', type: 'TextValue' },
  { name: 'textEnterTime', type: 'TextValue' },
  { name: 'textHour', type: 'TextValue' },
  { name: 'textMinute', type: 'TextValue' },
  { name: 'textOk', type: 'TextValue' },
  { name: 'textPm', type: 'TextValue' },
  { name: 'textSecond', type: 'TextValue' },
  { name: 'textSelectTime', type: 'TextValue' },
  { name: 'value', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'footer', description: `Custom footer replacing default action buttons / Пользовательский подвал вместо кнопок`, properties: [{ name: 'props', type: '((props: { confirm: () => void; cancel: () => void; isValid: boolean; }) => any) | undefined' }] },
  { name: 'header', description: `Custom header content / Пользовательское содержимое заголовка`, properties: [{ name: 'props', type: '({ title: string; value: string | undefined; }) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'actions', description: `Click event for actions / Событие клика для действий`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'actionsLite', description: `Simple click event for actions / Простое событие клика для действий`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'actionsTo', description: `Route navigation of an action/ Переход по маршруту из действия`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'bars', description: `Click event for bars/ Событие клика для панелей`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'barsBack', description: `Back button click event for bars/ Событие клика кнопки назад для панелей`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'barsLite', description: `Simple click event for bars/ Простое событие клика для панелей`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'barsTo', description: `Route navigation of a bar button/ Переход по маршруту из кнопки панели`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'cancel', description: `Emitted when the selection is cancelled / Генерируется при отмене выбора` },
  { name: 'change', description: `Emitted when the time is committed / Генерируется при подтверждении времени`, properties: [{ name: 'event', type: 'TimePickerEvent' }, { name: 'value', type: 'string | undefined' }] },
  { name: 'confirm', description: `Emitted when the selection is confirmed / Генерируется при подтверждении выбора`, properties: [{ name: 'value', type: 'string | undefined' }] },
  { name: 'input', description: `Emitted when the draft time changes / Генерируется при изменении черновика`, properties: [{ name: 'event', type: 'TimePickerEvent' }, { name: 'value', type: 'string | undefined' }] },
  { name: 'modeChange', description: `Emitted when mode switches between dial and input / Генерируется при переключении режима`, properties: [{ name: 'mode', type: 'TimePickerMode' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'viewChange', description: `Emitted when the edited unit changes / Генерируется при смене редактируемой единицы`, properties: [{ name: 'view', type: 'TimePickerView' }] }
  // :eventsList [!] System label / Системная метка
]

export const TimePickerWikiData: WikiDataItem = {
  component: 'TimePicker',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
