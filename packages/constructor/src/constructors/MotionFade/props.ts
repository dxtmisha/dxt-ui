import type { ModelPropsSelected } from '../../types/modelTypes'
import type { MotionFadeSelectedValue } from './basicTypes'

type MotionFadePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

export type MotionFadePropsBasic
  = ModelPropsSelected<MotionFadeSelectedValue>
    & {
      /** Status / Статус */
      /** Selected slide / Выбранный слайд */
      selected?: MotionFadeSelectedValue

      /** Style / Стили */
      /** Whether to animate the size change / Анимировать ли изменение размера */
      animationSize?: boolean

      /** Options / Опции */
      /** Whether all slides stay in the DOM / Остаются ли все слайды в DOM */
      inDom?: boolean
      /** List of slides that stay in the DOM / Список слайдов, остающихся в DOM */
      inDomSlide?: string[]
    }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MotionFadeProps = MotionFadePropsBasic & MotionFadePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMotionFade = {
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
