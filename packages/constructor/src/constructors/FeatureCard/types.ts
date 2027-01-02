import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ActionsComponentInclude, ActionsEmitsInclude } from '../Actions'
import type { IconComponentInclude } from '../Icon'
import type { ImageComponentInclude, ImageEmitsInclude } from '../Image'

import type { DescriptionSlots } from '../../types/descriptionTypes'
import type { EventClickEmits } from '../../types/eventClickTypes'
import type { LabelAlternativeSlots } from '../../types/labelTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type FeatureCardComponents = ActionsComponentInclude
  & IconComponentInclude
  & ImageComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type FeatureCardEmits = EventClickEmits
  & ActionsEmitsInclude
  & ImageEmitsInclude

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface FeatureCardExpose extends ConstrExpose<HTMLElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface FeatureCardSlots extends LabelAlternativeSlots, DescriptionSlots {
  /** Custom action buttons / Пользовательские кнопки действий */
  actions?(): any
  /** Extra content below the description / Доп. содержимое под описанием */
  default?(): any
  /** Custom icon or illustration / Своя иконка или иллюстрация */
  media?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type FeatureCardClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  media: string
  body: string
  label: string
  link: string
  description: string
  extra: string
  actions: string
  // :classes [!] System label / Системная метка
}
