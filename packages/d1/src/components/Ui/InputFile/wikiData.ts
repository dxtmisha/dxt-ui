import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'accept', type: 'string' },
  { name: 'appearance', type: 'string', option: ['list', 'compact', 'tile'] },
  { name: 'autocapitalize', type: 'string', option: ['off', 'none', 'sentences', 'words', 'characters'] },
  { name: 'autocomplete', type: 'string' },
  { name: 'autocorrect', type: 'string', option: ['on', 'off'] },
  { name: 'autofocus', type: 'boolean' },
  { name: 'capture', type: 'string | boolean' },
  { name: 'confirmDelete', type: 'boolean' },
  { name: 'counter', type: 'string | number' },
  { name: 'counterId', type: 'string' },
  { name: 'counterShow', type: 'boolean' },
  { name: 'counterTemplate', type: 'string' },
  { name: 'crop', type: 'boolean' },
  { name: 'detail', type: 'Record<string, any>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'dropzoneAttrs', type: 'ConstrBind<DropzoneProps>' },
  { name: 'dropzoneDescription', type: 'NumberOrString' },
  { name: 'dropzoneIcon', type: 'IconValue<IconProps>' },
  { name: 'dropzoneLabel', type: 'NumberOrString' },
  { name: 'enterKeyHint', type: 'string', option: ['enter', 'done', 'go', 'next', 'previous', 'search', 'send'] },
  { name: 'fieldCounterAttrs', type: 'ConstrBind<FieldCounterProps>' },
  { name: 'fieldLabelAttrs', type: 'ConstrBind<FieldLabelProps>' },
  { name: 'fieldMessageAttrs', type: 'ConstrBind<FieldMessageProps>' },
  { name: 'forceShowMessage', type: 'boolean' },
  { name: 'form', type: 'string' },
  { name: 'hasHtmlCode', type: 'boolean' },
  { name: 'helperId', type: 'string' },
  { name: 'helperMessage', type: 'string' },
  { name: 'id', type: 'string | number' },
  { name: 'inputAttrs', type: 'ConstrBind<Record<string, any>>' },
  { name: 'inputFileDropzoneAttrs', type: 'ConstrBind<InputFileDropzoneProps>' },
  { name: 'inputFileItemAttrs', type: 'ConstrBind<InputFileItemProps>' },
  { name: 'inputMode', type: 'string', option: ['none', 'text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url'] },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'match', type: 'FieldMatch' },
  { name: 'maxFileSize', type: 'number' },
  { name: 'maxlength', type: 'string | number' },
  { name: 'modelValue', type: 'InputFileValue' },
  { name: 'multiple', type: 'boolean' },
  { name: 'name', type: 'string' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<InputFileValue>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<InputFileValue>' },
  { name: 'placeholder', type: 'string' },
  { name: 'readonly', type: 'boolean' },
  { name: 'required', type: 'boolean' },
  { name: 'spellcheck', type: 'string', option: ['true', 'false'] },
  { name: 'tabindex', type: 'number' },
  { name: 'textDropzone', type: 'TextValue' },
  { name: 'textFileLimit', type: 'TextValue' },
  { name: 'textFileWords', type: 'TextValue' },
  { name: 'validationCode', type: 'FieldValidityCode' },
  { name: 'validationId', type: 'string' },
  { name: 'validationMessage', type: 'string' },
  { name: 'value', type: 'InputFileValue' },
  { name: 'warning', type: 'boolean' },
  { name: 'warningId', type: 'string' },
  { name: 'warningMessage', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Content of the drop zone / Содержимое области сброса`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'label', description: `Label slot content/ Содержимое слота метки`, properties: [{ name: 'props', type: '(any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'add', description: `Files were added to the list / Файлы добавлены в список`, properties: [{ name: 'items', type: 'InputFileValueItem[]' }] },
  { name: 'blur', description: `Emitted when the field loses focus/
Эмит при потере фокуса полем: [event]`, properties: [{ name: 'event', type: 'FocusEvent' }] },
  { name: 'change', description: `Emitted when value is committed (blur/confirm)/
Эмит при подтверждении значения (blur/confirm): [event, value]`, properties: [{ name: 'event', type: 'InputEvent | Event' }, { name: 'value', type: 'FieldValidationItem<InputFileValue>' }] },
  { name: 'changeLite', description: `Lightweight change emit without DOM event/
Лёгкий эмит подтверждения без события: [value]`, properties: [{ name: 'value', type: 'FieldValidationItem<InputFileValue>' }] },
  { name: 'crop', description: `Crop area of an image was changed / Изменена область кадрирования изображения`, properties: [{ name: 'item', type: 'InputFileValueItem' }] },
  { name: 'delete', description: `A file was removed from the list / Файл удалён из списка`, properties: [{ name: 'item', type: 'InputFileValueItem' }] },
  { name: 'focus', description: `Emitted when the field receives focus/
Эмит при получении фокуса полем: [event]`, properties: [{ name: 'event', type: 'FocusEvent' }] },
  { name: 'input', description: `Emitted on input events (every change while typing)/
Эмит при вводе (каждое изменение): [event, value]`, properties: [{ name: 'event', type: 'InputEvent | Event' }, { name: 'value', type: 'FieldValidationItem<InputFileValue>' }] },
  { name: 'inputLite', description: `Lightweight input emit without DOM event/
Лёгкий эмит ввода без DOM-события: [value]`, properties: [{ name: 'value', type: 'FieldValidationItem<InputFileValue>' }] },
  { name: 'reject', description: `Files were rejected by maxFileSize or maxlength / Файлы отклонены из-за maxFileSize или maxlength`, properties: [{ name: 'files', type: 'File[]' }] },
  { name: 'retry', description: `Repeated upload of a file was requested / Запрошена повторная загрузка файла`, properties: [{ name: 'item', type: 'InputFileValueItem' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'InputFileValue' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'InputFileValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const InputFileWikiData: WikiDataItem = {
  component: 'InputFile',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
