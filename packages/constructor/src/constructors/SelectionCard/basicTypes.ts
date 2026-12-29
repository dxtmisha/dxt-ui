import type { ConstrBind } from '@dxtmisha/functional'

import type { SelectionCardPropsBasic } from './props'

/** Group selection value for SelectionCard (single radio or multiple checkbox array) / Значение группового выбора SelectionCard */
export type SelectionCardValue = string | number | (string | number)[] | undefined

/** Event payload emitted on SelectionCard change / Данные события изменения SelectionCard */
export type SelectionCardEventData = {
  /** Whether the card is selected after the action / Выбрана ли карточка после действия */
  selected: boolean
  /** Resulting standalone or group model value / Итоговое значение модели */
  value: SelectionCardValue | boolean
  /** Variant value configured on this card / Значение варианта этой карточки */
  valueVariant?: string | number
}

/** Context passed to SelectionCard slots / Контекст, передаваемый в слоты SelectionCard */
export type SelectionCardSlotData = {
  /** Whether the card is selected / Выбрана ли карточка */
  selected: boolean
  /** Whether the card is disabled / Отключена ли карточка */
  disabled: boolean
  /** Whether the card is read-only / Доступна ли карточка только для чтения */
  readonly: boolean
  /** Whether multi-select checkbox mode is active / Включён ли режим множественного выбора */
  multiple: boolean
  /** Toggles selection state / Переключает состояние выбора */
  toggle: () => boolean
}

/** Component map for including the SelectionCard component / Карта компонентов для подключения компонента SelectionCard */
export type SelectionCardComponentInclude = {
  /** SelectionCard component configuration / Конфигурация компонента SelectionCard */
  selectionCard?: object
}

/** Props used to configure an embedded SelectionCard / Свойства для настройки встроенного SelectionCard */
export type SelectionCardPropsInclude<
  SelectionCard extends SelectionCardPropsBasic = SelectionCardPropsBasic
> = {
  /** Additional attributes for SelectionCard / Дополнительные атрибуты для SelectionCard */
  selectionCardAttrs?: ConstrBind<SelectionCard>
}
