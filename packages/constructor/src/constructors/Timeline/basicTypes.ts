import type { ConstrBind } from '@dxtmisha/functional'

import type { IconValue } from '../Icon'
import type { TimelinePropsBasic } from './props'

/** Semantic status variant of a Timeline entry / Семантический статус записи Timeline */
export type TimelineStatus = 'default' | 'active' | 'success' | 'warning' | 'error' | 'muted'

/** Single item in the Timeline list / Одна запись в списке Timeline */
export type TimelineItem = {
  /** Optional stable identifier / Необязательный стабильный идентификатор */
  id?: string | number
  /** Main title text / Основной заголовок события */
  label: string
  /** Optional detailed description / Необязательное подробное описание */
  description?: string
  /** Optional timestamp string / Необязательная строка времени/даты */
  timestamp?: string
  /** Optional short caption / Необязательная краткая подпись */
  caption?: string
  /** Optional custom icon inside the timeline node / Необязательная пользовательская иконка в узле */
  icon?: IconValue
  /** Semantic status of the node / Семантический статус узла */
  status?: TimelineStatus
  /** Marks this entry as the current active step / Отмечает запись как текущий активный шаг */
  active?: boolean
}

/** Data passed to Timeline slots / Данные, передаваемые в слоты Timeline */
export type TimelineSlotData = {
  /** Zero-based index in the rendered order / Индекс в отображаемом порядке */
  index: number
  /** Current timeline item / Текущая запись таймлайна */
  item: TimelineItem
  /** Effective status / Итоговый статус */
  status: TimelineStatus
  /** Whether the item is active / Активна ли запись */
  active: boolean
  /** Whether the item is the final visible entry / Является ли запись последней */
  isLast: boolean
}

/** Component map for including the Timeline component / Карта компонентов для подключения компонента Timeline */
export type TimelineComponentInclude = {
  /** Timeline component configuration / Конфигурация компонента Timeline */
  timeline?: object
}

/** Props used to configure an embedded Timeline / Свойства для настройки встроенного Timeline */
export type TimelinePropsInclude<
  Timeline extends TimelinePropsBasic = TimelinePropsBasic
> = {
  /** Additional attributes for Timeline / Дополнительные атрибуты для Timeline */
  timelineAttrs?: ConstrBind<Timeline>
}
