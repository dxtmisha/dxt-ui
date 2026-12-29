import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'buttonFavoriteAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'buttonRemoveAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'cellAttrs', type: 'ConstrBind<CellProps>' },
  { name: 'checkboxAttrs', type: 'ConstrBind<CheckboxProps>' },
  { name: 'compact', type: 'boolean' },
  { name: 'currency', type: 'string' },
  { name: 'description', type: 'string | number' },
  { name: 'descriptionId', type: 'string' },
  { name: 'detail', type: 'Record<string, any>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'divider', type: 'boolean' },
  { name: 'favorite', type: 'boolean' },
  { name: 'favoriteShow', type: 'boolean' },
  { name: 'href', type: 'string' },
  { name: 'iconDelete', type: 'IconValue<IconProps>' },
  { name: 'iconFavorite', type: 'IconValue<IconProps>' },
  { name: 'iconFavoriteActive', type: 'IconValue<IconProps>' },
  { name: 'image', type: 'string | ConstrBind<ImageProps>' },
  { name: 'imageAttrs', type: 'ConstrBind<ImageProps>' },
  { name: 'index', type: 'string | number' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'language', type: 'string' },
  { name: 'meta', type: 'string' },
  { name: 'onUpdate:favorite', type: 'ModelUpdateHandler<boolean>' },
  { name: 'onUpdate:quantity', type: 'ModelUpdateHandler<number>' },
  { name: 'onUpdate:selected', type: 'ModelUpdateHandler<boolean>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'price', type: 'NumberOrString' },
  { name: 'priceAttrs', type: 'ConstrBind<PriceProps>' },
  { name: 'priceOld', type: 'NumberOrString' },
  { name: 'quantity', type: 'NumberOrString' },
  { name: 'quantityAttrs', type: 'ConstrBind<QuantityProps>' },
  { name: 'readonly', type: 'boolean' },
  { name: 'removable', type: 'boolean' },
  { name: 'selectable', type: 'boolean' },
  { name: 'selected', type: 'boolean' },
  { name: 'status', type: 'string' },
  { name: 'tag', type: 'string' },
  { name: 'target', type: 'string', option: ['_blank', '_self', '_parent', '_top'] },
  { name: 'textDelete', type: 'TextValue' },
  { name: 'textFavorite', type: 'TextValue' },
  { name: 'textQuantity', type: 'TextValue' },
  { name: 'textSelectItem', type: 'TextValue' },
  { name: 'textUnavailable', type: 'TextValue' },
  { name: 'to', type: 'string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric' },
  { name: 'unavailable', type: 'boolean' },
  { name: 'unit', type: 'string' },
  { name: 'value', type: 'EventClickValue[\'value\']' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Replaces the favorite and remove action buttons / Заменяет кнопки избранного и удаления`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] },
  { name: 'body', description: `Replaces the bottom body row inside Cell / Заменяет нижнюю строку body внутри Cell`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] },
  { name: 'default', description: `Extra content rendered in the bottom body area / Дополнительное содержимое в нижней области body`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] },
  { name: 'leading', description: `Replaces the leading area (checkbox + media) inside Cell / Заменяет левую область (чекбокс + фото) внутри Cell`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] },
  { name: 'media', description: `Replaces the thumbnail media element / Заменяет миниатюру товара`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] },
  { name: 'meta', description: `Replaces the meta/description line inside Cell / Заменяет строку метаданных и описания внутри Cell`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] },
  { name: 'price', description: `Replaces the Price component / Заменяет компонент Price`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] },
  { name: 'priceDiscount', description: `Replaces the discount badge / Заменяет скидку`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'priceOld', description: `Replaces the old price / Заменяет старую цену`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'pricePrefix', description: `Content before the price / Содержимое перед ценой`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'priceSuffix', description: `Content after the price / Содержимое после цены`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'priceValue', description: `Replaces the current price value / Заменяет текущее значение цены`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'quantity', description: `Replaces the Quantity stepper or static counter / Заменяет счётчик Quantity или статичное количество`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] },
  { name: 'status', description: `Replaces the status/caption badge inside Cell / Заменяет статус/подпись внутри Cell`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] },
  { name: 'title', description: `Replaces the title inside Cell / Заменяет заголовок товара внутри Cell`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] },
  { name: 'trailing', description: `Extra trailing content appended inside Cell trailing slot / Дополнительный контент в правой части Cell`, properties: [{ name: 'props', type: '(CartItemSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'favorite', description: `Emitted when favorite state toggles / Испускается при переключении состояния избранного`, properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'quantityChange', description: `Emitted when quantity changes with full payload / Испускается при изменении количества с полными данными`, properties: [{ name: 'value', type: 'number' }, { name: 'data', type: 'QuantityEventData' }] },
  { name: 'remove', description: `Emitted when the item is requested to be removed / Испускается при запросе удаления позиции` },
  { name: 'select', description: `Emitted when selection state changes / Испускается при изменении состояния выбора`, properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'update:favorite', description: `Emitted for v-model:favorite synchronization / Испускается для синхронизации v-model:favorite`, properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'update:quantity', description: `Emitted for v-model:quantity synchronization / Испускается для синхронизации v-model:quantity`, properties: [{ name: 'value', type: 'number' }] },
  { name: 'update:selected', description: `Emitted for v-model:selected synchronization / Испускается для синхронизации v-model:selected`, properties: [{ name: 'value', type: 'boolean' }] }
  // :eventsList [!] System label / Системная метка
]

export const CartItemWikiData: WikiDataItem = {
  component: 'CartItem',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
