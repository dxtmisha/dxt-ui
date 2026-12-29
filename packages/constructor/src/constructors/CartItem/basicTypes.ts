import type { ConstrBind, NumberOrString } from '@dxtmisha/functional'

import type { CartItemPropsBasic } from './props'

/** Data passed to CartItem slots / Данные, передаваемые в слоты CartItem */
export type CartItemSlotData = {
  /** Item identifier value / Идентификатор позиции */
  value?: unknown
  /** Product title / Название товара */
  label?: NumberOrString
  /** Secondary description or variant text / Дополнительное описание или вариант */
  description?: NumberOrString
  /** Compact weight or metadata text / Краткий вес или метаданные */
  meta?: string
  /** Availability or status text / Текст статуса или наличия */
  status?: string
  /** Current line or unit price / Текущая цена позиции или единицы */
  price?: NumberOrString
  /** Previous price before discount / Старая цена до скидки */
  priceOld?: NumberOrString
  /** Currency code / Код валюты */
  currency?: string
  /** Current quantity value / Текущее количество */
  quantity?: NumberOrString
  /** Whether the item is selected / Выбрана ли позиция */
  selected: boolean
  /** Whether the item is marked as favorite / Добавлена ли позиция в избранное */
  favorite: boolean
  /** Whether the item is unavailable / Недоступна ли позиция */
  unavailable: boolean
  /** Whether the item is read-only / Открыта ли позиция только для чтения */
  readonly: boolean
  /** Whether the item is disabled / Отключена ли позиция */
  disabled: boolean
  /** Whether compact layout is active / Включён ли компактный режим */
  compact: boolean
  /** Triggers the remove action / Вызывает действие удаления */
  remove: () => void
  /** Toggles the favorite state / Переключает состояние избранного */
  toggleFavorite: () => void
  /** Toggles the selection state / Переключает состояние выбора */
  toggleSelected: () => void
}

/** Component map for including CartItem / Карта компонентов для подключения CartItem */
export type CartItemComponentInclude = {
  /** CartItem component configuration / Конфигурация компонента CartItem */
  cartItem?: object
}

/** Props used to include and configure CartItem / Свойства для подключения CartItem */
export type CartItemPropsInclude<
  CartItem extends CartItemPropsBasic = CartItemPropsBasic
> = {
  /** Additional attributes for CartItem / Дополнительные атрибуты для CartItem */
  cartItemAttrs?: ConstrBind<CartItem>
}
