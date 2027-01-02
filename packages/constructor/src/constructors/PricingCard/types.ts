import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ActionsComponentInclude, ActionsEmitsInclude } from '../Actions'
import type { BadgeComponentInclude } from '../Badge'
import type { IconComponentInclude } from '../Icon'
import type { PriceComponentInclude } from '../Price'

import type { DescriptionSlots } from '../../types/descriptionTypes'
import type { LabelAlternativeSlots } from '../../types/labelTypes'
import type { PricingCardFeatureItem } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type PricingCardComponents = ActionsComponentInclude
  & BadgeComponentInclude
  & IconComponentInclude
  & PriceComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type PricingCardEmits = ActionsEmitsInclude

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface PricingCardExpose extends ConstrExpose<HTMLElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface PricingCardSlots extends LabelAlternativeSlots, DescriptionSlots {
  /** Custom action buttons / Пользовательские кнопки действий */
  actions?(): any
  /** Extra content below the features / Доп. содержимое под возможностями */
  default?(): any
  /** Text of one feature / Текст одной возможности */
  feature?(props: PricingCardFeatureItem): any
  /** Replaces the price / Заменяет цену */
  price?(): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type PricingCardClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  header: string
  label: string
  description: string
  price: string
  features: string
  item: string
  text: string
  status: string
  extra: string
  actions: string
  // :classes [!] System label / Системная метка
}
