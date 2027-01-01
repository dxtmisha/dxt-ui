import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'clickable', type: 'boolean' },
  { name: 'direction', type: 'string', option: ['horizontal', 'vertical'] },
  { name: 'disabled', type: 'boolean' },
  { name: 'dot', type: 'boolean' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconError', type: 'IconValue<IconProps>' },
  { name: 'iconFinish', type: 'IconValue<IconProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'items', type: 'readonly StepsItem<IconProps>[]' },
  { name: 'labelPlacement', type: 'string', option: ['horizontal', 'vertical'] },
  { name: 'linear', type: 'boolean' },
  { name: 'modelValue', type: 'number' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<number>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<number>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'readonly', type: 'boolean' },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'status', type: 'string', option: ['wait', 'process', 'finish', 'error'] },
  { name: 'textCompleted', type: 'TextValue' },
  { name: 'textError', type: 'TextValue' },
  { name: 'textNavigation', type: 'TextValue' },
  { name: 'value', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Additional content appended to the root / Дополнительное содержимое в корне`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'description', description: `Custom description slot / Пользовательский слот описания`, properties: [{ name: 'props', type: '(StepsSlotData) | undefined' }] },
  { name: 'indicator', description: `Custom indicator slot / Пользовательский слот индикатора`, properties: [{ name: 'props', type: '(StepsSlotData) | undefined' }] },
  { name: 'item', description: `Custom full step item slot / Пользовательский слот шага целиком`, properties: [{ name: 'props', type: '(StepsSlotData) | undefined' }] },
  { name: 'label', description: `Custom label slot / Пользовательский слот заголовка`, properties: [{ name: 'props', type: '(StepsSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'change', description: `Emitted when the active step index changes / Испускается при смене активного шага`, properties: [{ name: 'index', type: 'number' }, { name: 'data', type: 'StepsEventData' }] },
  { name: 'click', description: `Emitted when a clickable step is activated / Испускается при нажатии на доступный шаг`, properties: [{ name: 'index', type: 'number' }, { name: 'data', type: 'StepsEventData' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'number' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'number' }] }
  // :eventsList [!] System label / Системная метка
]

export const StepsWikiData: WikiDataItem = {
  component: 'Steps',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
