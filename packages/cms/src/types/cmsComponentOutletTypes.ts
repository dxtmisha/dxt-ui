import type { VNode } from 'vue'
import type { ConstrItem } from '@dxtmisha/functional'

/**
 * Props for the `CmsComponentOutlet` component /
 * Свойства компонента `CmsComponentOutlet`
 */
export interface CmsComponentOutletProps {
  /** Registered component name in `ComponentStorage` / Название зарегистрированного компонента в `ComponentStorage` */
  name?: string
  /** Additional properties passed to the resolved component / Дополнительные свойства, передаваемые в разрешённый компонент */
  props?: ConstrItem
}

/**
 * Slots forwarded by `CmsComponentOutlet` /
 * Слоты, пробрасываемые компонентом `CmsComponentOutlet`
 */
export interface CmsComponentOutletSlots {
  /** Default slot forwarded to the resolved component or rendered as fallback / Слот по умолчанию, передаваемый в разрешённый компонент или рендерящийся как fallback */
  default?(props: ConstrItem): VNode[]
  /** Named slots forwarded to the resolved component / Именованные слоты, передаваемые в разрешённый компонент */
  [key: string]: ((props: ConstrItem) => VNode[]) | undefined
}

/**
 * Exposed API of `CmsComponentOutlet` /
 * Открытый API компонента `CmsComponentOutlet`
 */
export interface CmsComponentOutletExpose<
  ElementType = Element
> {
  /** Returns the resolved component instance or DOM element / Возвращает экземпляр разрешённого компонента или DOM-элемент */
  getElement<T = ElementType>(): T | undefined
}
