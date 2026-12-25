import type { ConstrBind } from '@dxtmisha/functional'
import type { MotionFadePropsBasic } from './props'

/** Component map for including MotionFade / Карта компонентов для подключения MotionFade */
export type MotionFadeComponentInclude = {
  /** Component object / Объект компонента */
  motionFade?: object
}

/** Props interface for components including MotionFade / Интерфейс свойств для компонентов, включающих MotionFade */
export type MotionFadePropsInclude<
  MotionFade extends MotionFadePropsBasic = MotionFadePropsBasic
> = {
  /** Component attributes / Атрибуты компонента */
  motionFadeAttrs?: ConstrBind<MotionFade>
}

/** Type for the selected slide value / Тип значения выбранного слайда */
export type MotionFadeSelectedValue = string | undefined

/** Element size in CSS values / Размер элемента в значениях CSS */
export type MotionFadeSizeValue = {
  /** Width / Ширина */
  width: string
  /** Height / Высота */
  height: string
}
