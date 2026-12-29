import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { CellComponentInclude } from '../Cell'
import type { ImageComponentInclude } from '../Image'
import type { PriceComponentInclude, PriceSlotData } from '../Price'
import type { QuantityComponentInclude, QuantityEventData } from '../Quantity'

import type { EventClickEmits } from '../../types/eventClickTypes'
import type { CartItemSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CartItemComponents = ButtonComponentInclude
  & CellComponentInclude
  & ImageComponentInclude
  & PriceComponentInclude
  & QuantityComponentInclude
  & {
    /** Checkbox component configuration / Конфигурация компонента Checkbox */
    checkbox?: object
  }

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CartItemEmits = EventClickEmits & {
  /** Emitted for v-model:quantity synchronization / Испускается для синхронизации v-model:quantity */
  'update:quantity': [value: number]
  /** Emitted for v-model:selected synchronization / Испускается для синхронизации v-model:selected */
  'update:selected': [value: boolean]
  /** Emitted for v-model:favorite synchronization / Испускается для синхронизации v-model:favorite */
  'update:favorite': [value: boolean]
  /** Emitted when quantity changes with full payload / Испускается при изменении количества с полными данными */
  'quantityChange': [value: number, data: QuantityEventData]
  /** Emitted when selection state changes / Испускается при изменении состояния выбора */
  'select': [value: boolean]
  /** Emitted when favorite state toggles / Испускается при переключении состояния избранного */
  'favorite': [value: boolean]
  /** Emitted when the item is requested to be removed / Испускается при запросе удаления позиции */
  'remove': []
}

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CartItemExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Moves focus to the embedded Quantity control when active / Переводит фокус на встроенный Quantity, если он активен */
  focusQuantity: () => void
  /** Emits remove event when item removal is permitted / Испускает событие удаления, если удаление разрешено */
  remove: () => void
  /** Toggles the favorite state / Переключает состояние избранного */
  toggleFavorite: () => void
  /** Toggles the selection state / Переключает состояние выбора */
  toggleSelected: () => void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CartItemSlots {
  /** Extra content rendered in the bottom body area / Дополнительное содержимое в нижней области body */
  default?(props: CartItemSlotData): any
  /** Replaces the leading area (checkbox + media) inside Cell / Заменяет левую область (чекбокс + фото) внутри Cell */
  leading?(props: CartItemSlotData): any
  /** Replaces the thumbnail media element / Заменяет миниатюру товара */
  media?(props: CartItemSlotData): any
  /** Replaces the title inside Cell / Заменяет заголовок товара внутри Cell */
  title?(props: CartItemSlotData): any
  /** Replaces the meta/description line inside Cell / Заменяет строку метаданных и описания внутри Cell */
  meta?(props: CartItemSlotData): any
  /** Replaces the status/caption badge inside Cell / Заменяет статус/подпись внутри Cell */
  status?(props: CartItemSlotData): any
  /** Replaces the Price component / Заменяет компонент Price */
  price?(props: CartItemSlotData): any
  /** Content before the price / Содержимое перед ценой */
  pricePrefix?(props: PriceSlotData): any
  /** Replaces the current price value / Заменяет текущее значение цены */
  priceValue?(props: PriceSlotData): any
  /** Replaces the old price / Заменяет старую цену */
  priceOld?(props: PriceSlotData): any
  /** Replaces the discount badge / Заменяет скидку */
  priceDiscount?(props: PriceSlotData): any
  /** Content after the price / Содержимое после цены */
  priceSuffix?(props: PriceSlotData): any
  /** Replaces the Quantity stepper or static counter / Заменяет счётчик Quantity или статичное количество */
  quantity?(props: CartItemSlotData): any
  /** Replaces the favorite and remove action buttons / Заменяет кнопки избранного и удаления */
  actions?(props: CartItemSlotData): any
  /** Extra trailing content appended inside Cell trailing slot / Дополнительный контент в правой части Cell */
  trailing?(props: CartItemSlotData): any
  /** Replaces the bottom body row inside Cell / Заменяет нижнюю строку body внутри Cell */
  body?(props: CartItemSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CartItemClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  cell: string
  checkbox: string
  media: string
  image: string
  title: string
  link: string
  meta: string
  status: string
  price: string
  quantity: string
  quantityStatic: string
  actions: string
  favorite: string
  remove: string
  body: string
  // :classes [!] System label / Системная метка
}
