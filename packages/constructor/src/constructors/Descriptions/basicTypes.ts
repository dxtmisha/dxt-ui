import type { ConstrBind } from '@dxtmisha/functional'

import type { DescriptionsPropsBasic } from './props'

/** Single key-value entry in Descriptions / Одна запись «ключ — значение» в Descriptions */
export type DescriptionsItem = {
  /** Optional stable identifier / Необязательный стабильный идентификатор */
  key?: string | number
  /** Label / term text / Текст названия характеристики */
  label: string
  /** Value / detail text / Текст значения характеристики */
  value?: string | number
  /** Number of grid columns spanned by this item / Количество колонок сетки, занимаемых записью */
  span?: number
  /** Enables a copy-to-clipboard button for this value / Включает кнопку копирования значения */
  copyable?: boolean
  /** Hides the item when true / Скрывает запись при true */
  hide?: boolean
}

/** Data passed to Descriptions item slots / Данные, передаваемые в слоты записей Descriptions */
export type DescriptionsSlotData = {
  /** Current entry data / Данные текущей записи */
  item: DescriptionsItem
  /** Index of the entry in the visible list / Индекс записи в отображаемом списке */
  index: number
  /** Whether this item was just copied / Скопирована ли только что эта запись */
  copied: boolean
  /** Copies the entry value to clipboard / Копирует значение записи в буфер обмена */
  copy: () => Promise<void>
}

/** Component map for including the Descriptions component / Карта компонентов для подключения компонента Descriptions */
export type DescriptionsComponentInclude = {
  /** Descriptions component configuration / Конфигурация компонента Descriptions */
  descriptions?: object
}

/** Props used to configure an embedded Descriptions / Свойства для настройки встроенного Descriptions */
export type DescriptionsPropsInclude<
  Descriptions extends DescriptionsPropsBasic = DescriptionsPropsBasic
> = {
  /** Additional attributes for Descriptions / Дополнительные атрибуты для Descriptions */
  descriptionsAttrs?: ConstrBind<Descriptions>
}
