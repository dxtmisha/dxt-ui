import type { VNode } from 'vue'
import type { ConstrClass, ConstrItem, ConstrExpose } from '@dxtmisha/functional'
import type { DescriptionSlots } from '../../types/descriptionTypes'

/**
 * Interface for describing which components need to be connected for work /
 * Интерфейс для описания, какие компоненты надо подключить для работы
 */
export type BulletItemComponents = {}

/**
 * Type describing available events /
 * Тип, описывающий доступные события
 */
export type BulletItemEmits = {}

/**
 * Type describing available properties /
 * Тип, описывающий доступные свойства
 */
export interface BulletItemExpose extends ConstrExpose<HTMLLIElement, object> {
}

/**
 * Type describing available slots /
 * Тип, описывающий доступные слоты
 */
export interface BulletItemSlots extends DescriptionSlots {
  /** Default slot for custom inline bullet content / Слот по умолчанию для произвольного содержимого пункта списка */
  default?(props: ConstrItem): VNode[]
}

/**
 * Type describing subclasses /
 * Тип, описывающий подклассы
 */
export type BulletItemClasses = {
  /** Main class / Главный класс */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  // :classes [!] System label / Системная метка
}
