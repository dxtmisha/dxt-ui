import type { ConstrBind } from '@dxtmisha/functional'

import type {
  CalendarDateString,
  CalendarDayItem,
  CalendarDaySlot,
  CalendarDayState,
  CalendarDayView
} from '../../types/calendarTypes'
import type { CalendarItemProps } from './props'

/** Slot payload provided to CalendarItem default and extra slots / Данные слота, передаваемые в слоты default и extra компонента CalendarItem */
export type CalendarItemSlotProps = {
  /** Canonical ISO date string / Каноническая строка даты ISO */
  value?: CalendarDateString
  /** Display day label / Отображаемая подпись дня */
  label?: string | number
  /** Full day view metadata when rendered inside Calendar / Полные метаданные дня при рендеринге внутри Calendar */
  item?: CalendarDayView
  /** Whether the day is selected / Выбран ли день */
  selected: boolean
  /** Whether the day is today / Является ли день сегодняшним */
  today: boolean
  /** Whether the day is disabled / Отключён ли день */
  disabled: boolean
  /** Whether the day belongs to an adjacent month / Принадлежит ли день соседнему месяцу */
  outside: boolean
}

/** Component inclusion map for CalendarItem / Карта подключения компонента CalendarItem */
export type CalendarItemComponentInclude = {
  /** CalendarItem component configuration / Конфигурация компонента CalendarItem */
  calendarItem?: object
}

/**
 * Shared parent properties forwarded to CalendarItem.
 *
 * Общие свойства родителя, передаваемые в CalendarItem.
 * @template Item CalendarItem props contract / контракт свойств CalendarItem
 */
export type CalendarItemPropsInclude<Item extends CalendarItemProps = CalendarItemProps> = {
  /** Additional attributes forwarded directly to every CalendarItem / Дополнительные атрибуты, передаваемые каждому CalendarItem */
  itemAttrs?: ConstrBind<Item>
  /** Enables skeleton loading placeholders / Включает состояние загрузки скелетона */
  isSkeleton?: boolean
}

export type {
  CalendarDateString,
  CalendarDayItem,
  CalendarDaySlot,
  CalendarDayState,
  CalendarDayView
}
