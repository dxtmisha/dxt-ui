import type { ConstrBind, NumberOrString } from '@dxtmisha/functional'

import type { QuantityPropsBasic } from './props'

/** Action source that changed the quantity / Источник действия, изменивший количество */
export type QuantitySource = 'add' | 'increment' | 'decrement' | 'remove' | 'input' | 'api'

/** Virtual keyboard mode for the editable input / Режим виртуальной клавиатуры для поля ручного ввода */
export type QuantityInputMode = 'none' | 'text' | 'tel' | 'url' | 'email' | 'numeric' | 'decimal' | 'search'

/** Payload passed to quantity change events / Данные, передаваемые в события изменения количества */
export type QuantityEventData = {
  /** New quantity value / Новое значение количества */
  value: number
  /** Previous quantity value / Предыдущее значение количества */
  previous: number
  /** Source of the change / Источник изменения */
  source: QuantitySource
}

/** Data passed to Quantity slots / Данные, передаваемые в слоты Quantity */
export type QuantitySlotData = {
  /** Current numeric value / Текущее числовое значение */
  value: number
  /** Minimum positive quantity / Минимальное положительное количество */
  min: number
  /** Maximum quantity / Максимальное количество */
  max?: number
  /** Step increment / Шаг изменения */
  step: number
  /** Whether the quantity is greater than zero / Больше ли количество нуля */
  active: boolean
  /** Whether the collapsed add button is displayed / Отображается ли свёрнутая кнопка добавления */
  collapsed: boolean
  /** Whether removing to zero is allowed / Разрешено ли удаление до нуля */
  removable: boolean
  /** Whether the next decrement removes the item / Приведёт ли следующее уменьшение к удалению */
  atRemoveThreshold: boolean
  /** Whether manual keyboard editing is enabled / Включён ли ручной ввод с клавиатуры */
  editable: boolean
  /** Whether the control is disabled / Отключён ли компонент */
  disabled: boolean
  /** Whether the control is read-only / Доступен ли компонент только для чтения */
  readonly: boolean
  /** Adds the initial quantity / Добавляет начальное количество */
  add: () => number
  /** Increments the quantity by one step / Увеличивает количество на один шаг */
  increment: () => number
  /** Decrements the quantity or removes it at threshold / Уменьшает количество или удаляет на границе */
  decrement: () => number
  /** Resets the quantity to zero when removable / Сбрасывает количество в ноль при разрешённом удалении */
  remove: () => number
  /** Sets the quantity to a specific number / Устанавливает указанное количество */
  setValue: (value: number) => number
}

/** Component map for including the Quantity component / Карта компонентов для подключения компонента Quantity */
export type QuantityComponentInclude = {
  /** Quantity component configuration / Конфигурация компонента Quantity */
  quantity?: object
}

/** Props used to include and configure the Quantity component / Свойства для подключения компонента Quantity */
export type QuantityPropsInclude<
  Quantity extends QuantityPropsBasic = QuantityPropsBasic
> = {
  /** Current quantity value / Текущее значение количества */
  quantity?: NumberOrString
  /** Additional attributes for Quantity / Дополнительные атрибуты для Quantity */
  quantityAttrs?: ConstrBind<Quantity>
}
