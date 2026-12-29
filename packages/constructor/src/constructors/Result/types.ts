import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ActionsComponentInclude, ActionsEmitsInclude } from '../Actions'
import type { IconComponentInclude } from '../Icon'
import type { ImageComponentInclude, ImageEmitsInclude } from '../Image'

import type { DescriptionSlots } from '../../types/descriptionTypes'
import type { LabelAlternativeSlots } from '../../types/labelTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ResultComponents = ActionsComponentInclude
  & IconComponentInclude
  & ImageComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ResultEmits = ActionsEmitsInclude & ImageEmitsInclude

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ResultExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ResultSlots extends LabelAlternativeSlots, DescriptionSlots {
  /** Extra summary content slot rendered below description / Слот дополнительного содержимого под описанием */
  default?(): any
  /** Custom icon slot / Пользовательский слот иконки */
  icon?(): any
  /** Custom image slot / Пользовательский слот изображения */
  image?(): any
  /** Custom subtitle slot / Пользовательский слот подзаголовка */
  subtitle?(): any
  /** Custom actions slot / Пользовательский слот кнопок действий */
  actions?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ResultClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  media: string
  icon: string
  image: string
  header: string
  label: string
  subtitle: string
  description: string
  extra: string
  actions: string
  // :classes [!] System label / Системная метка
}
