import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ActionsComponentInclude, ActionsEmitsInclude } from '../Actions'
import type { ImageComponentInclude, ImageEmitsInclude } from '../Image'

import type { DescriptionSlots } from '../../types/descriptionTypes'
import type { LabelAlternativeSlots } from '../../types/labelTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type HeroComponents = ActionsComponentInclude
  & ImageComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type HeroEmits = ActionsEmitsInclude & ImageEmitsInclude

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface HeroExpose extends ConstrExpose<HTMLElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface HeroSlots extends LabelAlternativeSlots, DescriptionSlots {
  /** Custom action buttons / Пользовательские кнопки действий */
  actions?(): any
  /** Extra content between the description and the buttons / Доп. содержимое между описанием и кнопками */
  default?(): any
  /** Short text above the title / Короткий текст над заголовком */
  headline?(): any
  /** Custom media: video, carousel or illustration / Своё медиа: видео, карусель или иллюстрация */
  media?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type HeroClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  body: string
  headline: string
  label: string
  description: string
  extra: string
  actions: string
  media: string
  // :classes [!] System label / Системная метка
}
