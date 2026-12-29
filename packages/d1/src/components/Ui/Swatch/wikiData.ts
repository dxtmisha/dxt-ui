import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'allowEmpty', type: 'boolean' },
  { name: 'allowOutOfStockClick', type: 'boolean' },
  { name: 'ariaLabel', type: 'string' },
  { name: 'disabled', type: 'boolean' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconCheck', type: 'IconValue<IconProps>' },
  { name: 'imageAttrs', type: 'ConstrBind<ImageProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'items', type: 'readonly SwatchItem[]' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'modelValue', type: 'SwatchValue' },
  { name: 'multiple', type: 'boolean' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<SwatchValue>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<SwatchValue>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'readonly', type: 'boolean' },
  { name: 'selectedLabelShow', type: 'boolean' },
  { name: 'shape', type: 'string', option: ['circle', 'rounded', 'square', 'pill'] },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'textUnavailable', type: 'TextValue' },
  { name: 'value', type: 'SwatchValue' },
  { name: 'wrap', type: 'boolean' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Extra content appended to the root / Дополнительное содержимое в корне`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'item', description: `Custom swatch item content slot / Пользовательский слот содержимого варианта`, properties: [{ name: 'props', type: '(SwatchSlotData) | undefined' }] },
  { name: 'label', description: `Custom group label slot / Пользовательский слот заголовка группы`, properties: [{ name: 'props', type: '(() => any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'change', description: `Emitted when the selected swatch value changes / Испускается при изменении выбранного варианта`, properties: [{ name: 'value', type: 'SwatchValue' }, { name: 'data', type: 'SwatchEventData' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'SwatchValue' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'SwatchValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const SwatchWikiData: WikiDataItem = {
  component: 'Swatch',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
