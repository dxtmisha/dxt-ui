import type { VNode } from 'vue'

/**
 * Emitted events for `CmsApp` /
 * События, генерируемые `CmsApp`
 */
export type CmsAppEmits = {}

/**
 * Slots supported by `CmsApp` /
 * Слоты, поддерживаемые `CmsApp`
 */
export interface CmsAppSlots {
  /** Custom authenticated workspace content overriding `CmsMainPage` / Пользовательский контент для авторизованного состояния вместо `CmsMainPage` */
  default?(props: Record<string, never>): VNode[]
}

/**
 * Input props for `CmsApp` /
 * Входные свойства `CmsApp`
 */
export interface CmsAppProps {}

/** Default prop values for `CmsApp` / Значения свойств по умолчанию для `CmsApp` */
export const CmsAppDefaults: CmsAppProps = {}
