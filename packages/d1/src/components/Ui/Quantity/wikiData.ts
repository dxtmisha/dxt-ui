import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'alwaysOpen', type: 'boolean' },
  { name: 'ariaLabel', type: 'string' },
  { name: 'block', type: 'boolean' },
  { name: 'buttonAddAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonDecrementAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonIncrementAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'editable', type: 'boolean' },
  { name: 'formattedNumberAttrs', type: 'ConstrBind<FormattedNumberPropsBasic>' },
  { name: 'iconAdd', type: 'IconValue<IconProps>' },
  { name: 'iconDecrement', type: 'IconValue<IconProps>' },
  { name: 'iconDelete', type: 'IconValue<IconProps>' },
  { name: 'iconIncrement', type: 'IconValue<IconProps>' },
  { name: 'inputAttrs', type: 'ConstrBind' },
  { name: 'inputMode', type: 'string', option: ['none', 'text', 'tel', 'url', 'email', 'numeric', 'decimal', 'search'] },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'labelHide', type: 'boolean' },
  { name: 'language', type: 'string' },
  { name: 'maskAttrs', type: 'ConstrBind<MaskProps>' },
  { name: 'max', type: 'NumberOrString' },
  { name: 'min', type: 'NumberOrString' },
  { name: 'modelValue', type: 'NumberOrString' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<number>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<number>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'prefix', type: 'string' },
  { name: 'readonly', type: 'boolean' },
  { name: 'removable', type: 'boolean' },
  { name: 'roundedFull', type: 'boolean' },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'step', type: 'NumberOrString' },
  { name: 'suffix', type: 'string' },
  { name: 'textAddToCart', type: 'TextValue' },
  { name: 'textDecrement', type: 'TextValue' },
  { name: 'textDelete', type: 'TextValue' },
  { name: 'textIncrement', type: 'TextValue' },
  { name: 'textQuantity', type: 'TextValue' },
  { name: 'unit', type: 'string' },
  { name: 'value', type: 'NumberOrString' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'add', description: `Replaces the collapsed add-to-cart button / Заменяет свёрнутую кнопку добавления в корзину`, properties: [{ name: 'props', type: '(QuantitySlotData) | undefined' }] },
  { name: 'decrement', description: `Replaces the decrement/delete button / Заменяет кнопку уменьшения/удаления`, properties: [{ name: 'props', type: '(QuantitySlotData) | undefined' }] },
  { name: 'default', description: `Additional content appended to the root / Дополнительное содержимое в корневом элементе`, properties: [{ name: 'props', type: '(QuantitySlotData) | undefined' }] },
  { name: 'increment', description: `Replaces the increment button / Заменяет кнопку увеличения`, properties: [{ name: 'props', type: '(QuantitySlotData) | undefined' }] },
  { name: 'prefix', description: `Replaces the prefix element / Заменяет префикс`, properties: [{ name: 'props', type: '(QuantitySlotData) | undefined' }] },
  { name: 'suffix', description: `Replaces the suffix element / Заменяет суффикс`, properties: [{ name: 'props', type: '(QuantitySlotData) | undefined' }] },
  { name: 'value', description: `Replaces the non-editable value display / Заменяет отображение значения в нередактируемом режиме`, properties: [{ name: 'props', type: '(QuantitySlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'add', description: `Emitted when the quantity transitions from zero to positive / Испускается при переходе количества из нуля в положительное`, properties: [{ name: 'value', type: 'number' }, { name: 'data', type: 'QuantityEventData' }] },
  { name: 'change', description: `Emitted on any committed quantity change / Испускается при любом изменении количества`, properties: [{ name: 'value', type: 'number' }, { name: 'data', type: 'QuantityEventData' }] },
  { name: 'decrement', description: `Emitted when the quantity is decremented / Испускается при уменьшении количества`, properties: [{ name: 'value', type: 'number' }, { name: 'data', type: 'QuantityEventData' }] },
  { name: 'increment', description: `Emitted when the quantity is incremented / Испускается при увеличении количества`, properties: [{ name: 'value', type: 'number' }, { name: 'data', type: 'QuantityEventData' }] },
  { name: 'remove', description: `Emitted when the quantity drops to zero / Испускается при сбросе количества в ноль`, properties: [{ name: 'value', type: 'number' }, { name: 'data', type: 'QuantityEventData' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'number' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'number' }] }
  // :eventsList [!] System label / Системная метка
]

export const QuantityWikiData: WikiDataItem = {
  component: 'Quantity',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
