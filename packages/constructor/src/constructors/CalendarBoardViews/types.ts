import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ModelEmits } from '../../types/modelTypes'
import type { SegmentControlComponentInclude } from '../SegmentControl'
import type { CalendarBoardView } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CalendarBoardViewsComponents = SegmentControlComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CalendarBoardViewsEmits = ModelEmits<CalendarBoardView> & {
  /** Emitted when a user selects a view / Генерируется при выборе режима пользователем */
  select: [view: CalendarBoardView]
  /** Emitted when the active view changes / Генерируется при изменении активного режима */
  change: [view: CalendarBoardView]
}

/**
 * Type describing available exposed properties and methods.
 *
 * Тип, описывающий доступные свойства и методы экспорта.
 */
export interface CalendarBoardViewsExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the currently selected view / Возвращает текущий выбранный режим */
  getValue(): CalendarBoardView | undefined
  /** Programmatically selects a view / Программно устанавливает режим */
  setValue(view: CalendarBoardView): void
  /** Returns the resolved list of visible views / Возвращает итоговый список отображаемых режимов */
  getViews(): readonly CalendarBoardView[]
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CalendarBoardViewsSlots {
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CalendarBoardViewsClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
