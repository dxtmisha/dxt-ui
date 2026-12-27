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
  { name: 'calendarMultipleAttrs', type: 'ConstrBind<CalendarMultipleProps>' },
  { name: 'calendarSelectAttrs', type: 'ConstrBind<CalendarSelectProps>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'disabledDates', type: 'CalendarDisabledDates' },
  { name: 'endInputAttrs', type: 'ConstrBind<InputPropsBasic>' },
  { name: 'iconCalendar', type: 'IconValue' },
  { name: 'iconEdit', type: 'IconValue' },
  { name: 'inputAttrs', type: 'ConstrBind<InputPropsBasic>' },
  { name: 'inputMode', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'string' },
  { name: 'locale', type: 'string' },
  { name: 'max', type: 'NumberOrStringOrDate' },
  { name: 'min', type: 'NumberOrStringOrDate' },
  { name: 'modelValue', type: 'CalendarValue' },
  { name: 'motionAxisAttrs', type: 'ConstrBind<MotionAxisPropsBasic>' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<CalendarValue>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<CalendarValue>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'range', type: 'boolean' },
  { name: 'rangeSeparator', type: 'string' },
  { name: 'readonly', type: 'boolean' },
  { name: 'selected', type: 'MotionAxisSelectedValue' },
  { name: 'showActions', type: 'boolean' },
  { name: 'showHeader', type: 'boolean' },
  { name: 'startInputAttrs', type: 'ConstrBind<InputPropsBasic>' },
  { name: 'textCalendar', type: 'TextValue' },
  { name: 'textCancel', type: 'TextValue' },
  { name: 'textEdit', type: 'TextValue' },
  { name: 'textEndDate', type: 'TextValue' },
  { name: 'textEnterDate', type: 'TextValue' },
  { name: 'textOk', type: 'TextValue' },
  { name: 'textSave', type: 'TextValue' },
  { name: 'textSelectDate', type: 'TextValue' },
  { name: 'textSelectRange', type: 'TextValue' },
  { name: 'textStartDate', type: 'TextValue' },
  { name: 'today', type: 'NumberOrStringOrDate' },
  { name: 'value', type: 'CalendarValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'day', description: `Custom day cell content slot / Пользовательский слот содержимого дня`, properties: [{ name: 'props', type: '(CalendarDaySlot) | undefined' }] },
  { name: 'dayExtra', description: `Extra content slot inside each day cell / Дополнительный слот внутри ячейки дня`, properties: [{ name: 'props', type: '(CalendarDaySlot) | undefined' }] },
  { name: 'footer', description: `Custom footer slot replacing default action buttons / Пользовательский слот подвала`, properties: [{ name: 'props', type: '((props: { confirm: () => void; cancel: () => void; isValid: boolean; }) => any) | undefined' }] },
  { name: 'header', description: `Custom summary header slot / Пользовательский слот заголовка`, properties: [{ name: 'props', type: '(DatePickerDisplayView) | undefined' }] },
  { name: 'weekday', description: `Custom weekday header cell slot / Пользовательский слот ячейки дня недели`, properties: [{ name: 'props', type: '(CalendarWeekdaySlot) | undefined' }] }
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
  { name: 'cancel', description: `Emitted when user cancels selection / Генерируется при отмене выбора` },
  { name: 'change', description: `Emitted when selection is committed / Генерируется при подтверждении выбора`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'value', type: 'CalendarValue' }] },
  { name: 'confirm', description: `Emitted when user confirms selection / Генерируется при нажатии подтверждения`, properties: [{ name: 'value', type: 'CalendarValue' }] },
  { name: 'input', description: `Emitted when draft or committed value updates / Генерируется при изменении значения`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'value', type: 'CalendarValue' }] },
  { name: 'modeChange', description: `Emitted when mode switches between calendar and input / Генерируется при переключении режима`, properties: [{ name: 'mode', type: 'DatePickerMode' }] },
  { name: 'select', description: `Emitted when a date is selected / Генерируется при выборе даты`, properties: [{ name: 'event', type: 'CalendarDayEvent' }, { name: 'value', type: 'CalendarValue' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'CalendarValue' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'CalendarValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const DatePickerWikiData: WikiDataItem = {
  component: 'DatePicker',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
