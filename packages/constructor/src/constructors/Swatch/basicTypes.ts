import type { ConstrBind } from '@dxtmisha/functional'

import type { SwatchPropsBasic } from './props'

/** Single or multiple selected swatch value / Значение одиночного или множественного выбора Swatch */
export type SwatchValue = string | number | (string | number)[] | undefined

/** Configuration of a single swatch option / Конфигурация одного варианта Swatch */
export type SwatchItem = {
  /** Option value / Значение варианта */
  value: string | number
  /** Accessible and display label (e.g., "Forest Green", "500 g", "XL") / Название варианта */
  label: string
  /** Primary CSS color string for color swatches / Основной CSS-цвет образца */
  color?: string
  /** Optional secondary color for two-tone split swatches / Второй CSS-цвет для двухцветного образца */
  colorSecondary?: string
  /** Optional texture or photo URL for image swatches / URL текстуры или фото образца */
  image?: string
  /** Optional secondary caption shown below text swatch / Дополнительная подпись под вариантом */
  caption?: string
  /** Disables this option / Отключает данный вариант */
  disabled?: boolean
  /** Marks this variant as out of stock with a diagonal strike-through / Помечает вариант как отсутствующий */
  outOfStock?: boolean
}

/** Payload emitted on Swatch selection change / Данные события изменения выбора Swatch */
export type SwatchEventData = {
  /** New model value / Новое значение модели */
  value: SwatchValue
  /** Activated swatch item / Нажатый вариант */
  item: SwatchItem
  /** Whether the activated item is now selected / Выбран ли вариант после клика */
  selected: boolean
}

/** Context passed to Swatch item slots / Контекст, передаваемый в слоты Swatch */
export type SwatchSlotData = {
  /** Current swatch item / Текущий вариант */
  item: SwatchItem
  /** Zero-based index / Индекс с нуля */
  index: number
  /** Whether this option is selected / Выбран ли вариант */
  selected: boolean
  /** Whether interaction is disabled / Отключено ли взаимодействие */
  disabled: boolean
  /** Whether this option is out of stock / Отсутствует ли на складе */
  outOfStock: boolean
  /** Selects or toggles this option / Выбирает или переключает вариант */
  select: () => void
}

/** Component map for including the Swatch component / Карта компонентов для подключения компонента Swatch */
export type SwatchComponentInclude = {
  /** Swatch component configuration / Конфигурация компонента Swatch */
  swatch?: object
}

/** Props used to configure an embedded Swatch / Свойства для настройки встроенного Swatch */
export type SwatchPropsInclude<
  Swatch extends SwatchPropsBasic = SwatchPropsBasic
> = {
  /** Additional attributes for Swatch / Дополнительные атрибуты для Swatch */
  swatchAttrs?: ConstrBind<Swatch>
}
