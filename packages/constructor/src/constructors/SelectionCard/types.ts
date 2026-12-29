import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { BadgeComponentInclude } from '../Badge'
import type { IconComponentInclude } from '../Icon'
import type { ImageComponentInclude } from '../Image'

import type { ModelEmits, ModelEmitsSelected } from '../../types/modelTypes'
import type {
  SelectionCardEventData,
  SelectionCardSlotData,
  SelectionCardValue
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type SelectionCardComponents = IconComponentInclude
  & ImageComponentInclude
  & BadgeComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type SelectionCardEmits = ModelEmits<boolean>
  & ModelEmitsSelected<SelectionCardValue>
  & {
    /** Emitted when the card selection state changes / Испускается при изменении состояния выбора */
    change: [selected: boolean, data: SelectionCardEventData]
  }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface SelectionCardExpose extends ConstrExpose<HTMLLabelElement, object> {
  /** Whether the card is currently selected / Выбрана ли карточка */
  isSelected: () => boolean
  /** Toggles selection state when enabled / Переключает состояние выбора */
  toggle: () => boolean
  /** Moves focus to the hidden native input / Переводит фокус на нативный input */
  focus: () => void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface SelectionCardSlots {
  /** Extra content appended to the card / Дополнительное содержимое карточки */
  default?(props: SelectionCardSlotData): any
  /** Custom leading icon/image area / Пользовательская левая область */
  leading?(props: SelectionCardSlotData): any
  /** Custom label content / Пользовательский заголовок */
  label?(props: SelectionCardSlotData): any
  /** Custom description content / Пользовательское описание */
  description?(props: SelectionCardSlotData): any
  /** Custom caption content / Пользовательская подпись */
  caption?(props: SelectionCardSlotData): any
  /** Custom header metadata (price, ETA) / Пользовательские метаданные (цена, срок) */
  meta?(props: SelectionCardSlotData): any
  /** Custom badge content / Пользовательский бейдж */
  badge?(props: SelectionCardSlotData): any
  /** Custom footer area / Пользовательский подвал карточки */
  footer?(props: SelectionCardSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type SelectionCardClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  input: string
  indicator: string
  leading: string
  image: string
  icon: string
  content: string
  header: string
  label: string
  badge: string
  meta: string
  description: string
  caption: string
  footer: string
  // :classes [!] System label / Системная метка
}
