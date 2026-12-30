import type { VNode } from 'vue'
import type { ConstrItem } from '../../types/constructorTypes'

/**
 * Emitted events for `ComponentStorageOutlet` /
 * События, генерируемые `ComponentStorageOutlet`
 */
export type ComponentStorageOutletEmits = {}

/**
 * Slots forwarded by `ComponentStorageOutlet` /
 * Слоты, пробрасываемые компонентом `ComponentStorageOutlet`
 */
export interface ComponentStorageOutletSlots {
  /** Default slot forwarded to the resolved component or rendered as fallback / Слот по умолчанию, передаваемый в разрешённый компонент или рендерящийся как fallback */
  default?(props: ConstrItem): VNode[]
  /** Named slots forwarded to the resolved component / Именованные слоты, передаваемые в разрешённый компонент */
  [key: string]: ((props: ConstrItem) => VNode[]) | undefined
}

/**
 * Input props for `ComponentStorageOutlet` /
 * Входные свойства компонента `ComponentStorageOutlet`
 */
export interface ComponentStorageOutletProps {
  /** Registered component name in `ComponentStorage` / Название зарегистрированного компонента в `ComponentStorage` */
  name?: string
  /** Additional properties passed to the resolved component / Дополнительные свойства, передаваемые в разрешённый компонент */
  props?: ConstrItem
}

/**
 * Exposed API of `ComponentStorageOutlet` /
 * Открытый API компонента `ComponentStorageOutlet`
 */
export interface ComponentStorageOutletExpose<
  ElementType = Element
> {
  /** Returns the resolved component instance or DOM element / Возвращает экземпляр разрешённого компонента или DOM-элемент */
  getElement<T = ElementType>(): T | undefined
}

/** Default prop values for `ComponentStorageOutlet` / Значения свойств по умолчанию для `ComponentStorageOutlet` */
export const ComponentStorageOutletDefaults = {} as const
