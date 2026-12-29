import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'align', type: 'string', option: ['center', 'right', 'left'] },
  { name: 'autocomplete', type: 'string' },
  { name: 'autofocus', type: 'boolean' },
  { name: 'cancel', type: 'string', option: ['none', 'auto', 'always'] },
  { name: 'captionDecorative', type: 'boolean' },
  { name: 'counterId', type: 'string' },
  { name: 'country', type: 'string' },
  { name: 'countryBlock', type: 'boolean' },
  { name: 'countryDefault', type: 'string' },
  { name: 'countryList', type: 'string[]' },
  { name: 'countryReadonly', type: 'boolean' },
  { name: 'detail', type: 'Record<string, any>' },
  { name: 'digits', type: 'string' },
  { name: 'disabled', type: 'boolean' },
  { name: 'e164', type: 'string' },
  { name: 'fieldAttrs', type: 'ConstrBind<FieldProps>' },
  { name: 'fieldCounterAttrs', type: 'ConstrBind<FieldCounterProps>' },
  { name: 'fieldLabelAttrs', type: 'ConstrBind<FieldLabelProps>' },
  { name: 'fieldMessageAttrs', type: 'ConstrBind<FieldMessageProps>' },
  { name: 'focus', type: 'boolean' },
  { name: 'forceShowMessage', type: 'boolean' },
  { name: 'form', type: 'string' },
  { name: 'formatOutput', type: 'string', option: ['mask', 'e164', 'digits'] },
  { name: 'hasHtmlCode', type: 'boolean' },
  { name: 'helperId', type: 'string' },
  { name: 'helperMessage', type: 'string' },
  { name: 'href', type: 'string' },
  { name: 'icon', type: 'IconValue<IconProps>' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconDir', type: 'boolean' },
  { name: 'iconHide', type: 'boolean' },
  { name: 'iconPalette', type: 'boolean' },
  { name: 'iconTrailing', type: 'IconValue<IconProps>' },
  { name: 'iconTrailingDirOnly', type: 'boolean' },
  { name: 'iconTrailingPalette', type: 'boolean' },
  { name: 'iconTrailingTurnOnly', type: 'boolean' },
  { name: 'iconTurn', type: 'boolean' },
  { name: 'id', type: 'string | number' },
  { name: 'index', type: 'string | number' },
  { name: 'inputAttrs', type: 'ConstrBind<Record<string, any>>' },
  { name: 'inputPhoneDialCodeAttrs', type: 'ConstrBind<InputPhoneDialCodeProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'loading', type: 'boolean | ConstrBind<ProgressProps>' },
  { name: 'maskAttrs', type: 'ConstrBind<MaskProps>' },
  { name: 'modelCountry', type: 'string' },
  { name: 'modelDigits', type: 'string' },
  { name: 'modelE164', type: 'string' },
  { name: 'modelValue', type: 'string' },
  { name: 'name', type: 'string' },
  { name: 'onUpdate:country', type: 'ModelUpdateHandler<string>' },
  { name: 'onUpdate:digits', type: 'ModelUpdateHandler<string > | undefined' },
  { name: 'onUpdate:e164', type: 'ModelUpdateHandler<string > | undefined' },
  { name: 'onUpdate:modelCountry', type: 'ModelUpdateHandler<string>' },
  { name: 'onUpdate:modelDigits', type: 'ModelUpdateHandler<string > | undefined' },
  { name: 'onUpdate:modelE164', type: 'ModelUpdateHandler<string > | undefined' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<string>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<string>' },
  { name: 'pattern', type: 'string' },
  { name: 'phoneMatch', type: 'InputPhoneMatch' },
  { name: 'placeholder', type: 'string' },
  { name: 'prefix', type: 'string | number' },
  { name: 'prefixId', type: 'string' },
  { name: 'readonly', type: 'boolean' },
  { name: 'required', type: 'boolean' },
  { name: 'selected', type: 'boolean' },
  { name: 'spaceValue', type: 'string' },
  { name: 'suffix', type: 'string | number' },
  { name: 'suffixId', type: 'string' },
  { name: 'tabindex', type: 'number' },
  { name: 'target', type: 'string', option: ['_blank', '_self', '_parent', '_top'] },
  { name: 'textCancel', type: 'TextValue' },
  { name: 'textInvalidPhone', type: 'TextValue' },
  { name: 'type', type: 'string', option: ['number', 'currency', 'checkbox', 'radio', 'search', 'text', 'number-format', 'email', 'password', 'datetime', 'date', 'year-month', 'time', 'hour-minute', 'tel', 'url'] },
  { name: 'validationCode', type: 'FieldValidityCode' },
  { name: 'validationId', type: 'string' },
  { name: 'validationMessage', type: 'string' },
  { name: 'value', type: 'string' },
  { name: 'warning', type: 'boolean' },
  { name: 'warningId', type: 'string' },
  { name: 'warningMessage', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'caption', description: `Caption slot/ Слот заголовка`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'label', description: `Label slot content/ Содержимое слота метки`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'leading', description: `Slot for displaying content before the input area / Слот для отображения контента перед областью ввода`, properties: [{ name: 'props', type: '(FieldControl) | undefined' }] },
  { name: 'prefix', description: `Prefix slot/ Слот префикса`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'suffix', description: `Suffix slot/ Слот суффикса`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'trailing', description: `Slot for displaying content after the input area / Слот для отображения контента после области ввода`, properties: [{ name: 'props', type: '(FieldControl) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'blur', description: `Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`, properties: [{ name: 'event', type: 'FocusEvent' }] },
  { name: 'change', description: `Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`, properties: [{ name: 'event', type: 'InputEvent | Event' }, { name: 'value', type: 'FieldValidationItem<any>' }] },
  { name: 'changeLite', description: `Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`, properties: [{ name: 'value', type: 'FieldValidationItem<any>' }] },
  { name: 'focus', description: `Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`, properties: [{ name: 'event', type: 'FocusEvent' }] },
  { name: 'input', description: `Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`, properties: [{ name: 'event', type: 'InputEvent | Event' }, { name: 'value', type: 'FieldValidationItem<any>' }] },
  { name: 'inputLite', description: `Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`, properties: [{ name: 'value', type: 'FieldValidationItem<any>' }] },
  { name: 'update:country', description: `Update country event/ Событие обновления страны`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'update:digits', description: `Update digits event/ Событие обновления цифр номера`, properties: [{ name: 'value', type: 'string | undefined' }] },
  { name: 'update:e164', description: `Update E.164 event/ Событие обновления номера E.164`, properties: [{ name: 'value', type: 'string | undefined' }] },
  { name: 'update:modelCountry', description: `Update model country event/ Событие обновления страны модели`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'update:modelDigits', description: `Update model digits event/ Событие обновления цифр номера модели`, properties: [{ name: 'value', type: 'string | undefined' }] },
  { name: 'update:modelE164', description: `Update model E.164 event/ Событие обновления номера E.164 модели`, properties: [{ name: 'value', type: 'string | undefined' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'any' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'any' }] }
  // :eventsList [!] System label / Системная метка
]

export const InputPhoneWikiData: WikiDataItem = {
  component: 'InputPhone',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
