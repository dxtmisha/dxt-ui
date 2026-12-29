import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'badge', type: 'string | number | ConstrBind<BadgeProps>' },
  { name: 'badgeAttrs', type: 'ConstrBind<BadgeProps>' },
  { name: 'block', type: 'boolean' },
  { name: 'caption', type: 'string' },
  { name: 'compact', type: 'boolean' },
  { name: 'description', type: 'string | number' },
  { name: 'descriptionId', type: 'string' },
  { name: 'disabled', type: 'boolean' },
  { name: 'horizontal', type: 'boolean' },
  { name: 'icon', type: 'IconValue<IconProps>' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconDir', type: 'boolean' },
  { name: 'iconHide', type: 'boolean' },
  { name: 'iconPalette', type: 'boolean' },
  { name: 'iconTurn', type: 'boolean' },
  { name: 'image', type: 'string | ConstrBind<ImageProps>' },
  { name: 'imageAttrs', type: 'ConstrBind<ImageProps>' },
  { name: 'indicatorHide', type: 'boolean' },
  { name: 'indicatorPosition', type: 'string', option: ['start', 'end'] },
  { name: 'invalid', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'meta', type: 'string' },
  { name: 'modelSelected', type: 'SelectionCardValue' },
  { name: 'modelValue', type: 'boolean' },
  { name: 'multiple', type: 'boolean' },
  { name: 'name', type: 'string' },
  { name: 'onUpdate:modelSelected', type: 'ModelUpdateHandler<SelectionCardValue>' },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<boolean>' },
  { name: 'onUpdate:selected', type: 'ModelUpdateHandler<SelectionCardValue>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<boolean>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'readonly', type: 'boolean' },
  { name: 'roundedFull', type: 'boolean' },
  { name: 'selected', type: 'SelectionCardValue' },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'value', type: 'boolean' },
  { name: 'valueVariant', type: 'string | number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'badge', description: `Custom badge content / Пользовательский бейдж`, properties: [{ name: 'props', type: '(SelectionCardSlotData) | undefined' }] },
  { name: 'caption', description: `Custom caption content / Пользовательская подпись`, properties: [{ name: 'props', type: '(SelectionCardSlotData) | undefined' }] },
  { name: 'default', description: `Extra content appended to the card / Дополнительное содержимое карточки`, properties: [{ name: 'props', type: '(SelectionCardSlotData) | undefined' }] },
  { name: 'description', description: `Custom description content / Пользовательское описание`, properties: [{ name: 'props', type: '(SelectionCardSlotData) | undefined' }] },
  { name: 'footer', description: `Custom footer area / Пользовательский подвал карточки`, properties: [{ name: 'props', type: '(SelectionCardSlotData) | undefined' }] },
  { name: 'label', description: `Custom label content / Пользовательский заголовок`, properties: [{ name: 'props', type: '(SelectionCardSlotData) | undefined' }] },
  { name: 'leading', description: `Custom leading icon/image area / Пользовательская левая область`, properties: [{ name: 'props', type: '(SelectionCardSlotData) | undefined' }] },
  { name: 'meta', description: `Custom header metadata (price, ETA) / Пользовательские метаданные (цена, срок)`, properties: [{ name: 'props', type: '(SelectionCardSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'change', description: `Emitted when the card selection state changes / Испускается при изменении состояния выбора`, properties: [{ name: 'selected', type: 'boolean' }, { name: 'data', type: 'SelectionCardEventData' }] },
  { name: 'update:modelSelected', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'SelectionCardValue' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'update:selected', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'SelectionCardValue' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'boolean' }] }
  // :eventsList [!] System label / Системная метка
]

export const SelectionCardWikiData: WikiDataItem = {
  component: 'SelectionCard',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
