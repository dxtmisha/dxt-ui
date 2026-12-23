import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'autocomplete', type: 'string' },
  { name: 'disabled', type: 'boolean' },
  { name: 'fieldLabelAttrs', type: 'ConstrBind<FieldLabelProps>' },
  { name: 'fieldMessageAttrs', type: 'ConstrBind<FieldMessageProps>' },
  { name: 'forceShowMessage', type: 'boolean' },
  { name: 'hasHtmlCode', type: 'boolean' },
  { name: 'helperId', type: 'string' },
  { name: 'helperMessage', type: 'string' },
  { name: 'hide', type: 'boolean' },
  { name: 'inputMode', type: 'string' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'itemAttrs', type: 'ConstrBind<InputCodeItemProps>' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'length', type: 'number' },
  { name: 'loading', type: 'boolean' },
  { name: 'match', type: 'RegExp' },
  { name: 'modelValue', type: 'string' },
  { name: 'name', type: 'string' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<string>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<string>' },
  { name: 'placeholder', type: 'string' },
  { name: 'success', type: 'boolean' },
  { name: 'validation', type: 'boolean' },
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
  { name: 'label', description: `Label slot content/ Содержимое слота метки`, properties: [{ name: 'props', type: '(any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'input', description: `Event triggered on value change / Событие, вызываемое при изменении значения`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'string' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'string' }] }
  // :eventsList [!] System label / Системная метка
]

export const InputCodeWikiData: WikiDataItem = {
  component: 'InputCode',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
