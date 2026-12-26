import type { AriaByPropsInclude } from '../../types/ariaTypes'
import type { ModelPropsOpen } from '../../types/modelTypes'
import type { RoleType } from '../../types/roleTypes'
import type { TextClosePropsInclude } from '../../types/textTypes'
import type { MotionTransformHeadingLevel } from './basicTypes'

/**
 * Type describing token properties for MotionTransform.
 *
 * Тип, описывающий свойства токенов для MotionTransform.
 */
type MotionTransformPropsToken = {
  // :type [!] System label / Системная метка
  section?: boolean
  animationHeadPosition?: 'top' | 'toBottom'
  adaptive?: 'planeAlways'
  // :type [!] System label / Системная метка
}

/**
 * Type describing basic properties of the MotionTransform component.
 *
 * Тип, описывающий базовые свойства компонента MotionTransform.
 */
export type MotionTransformPropsBasic
  = AriaByPropsInclude
    & ModelPropsOpen
    & TextClosePropsInclude
    & {
    // Status
      /** Current transformation state (v-model:open) / Текущее состояние трансформации (v-model:open) */
      open?: boolean
      /** If true, ensures the body content is rendered in the DOM regardless of the open state / Если true, гарантирует, что содержимое тела рендерится в DOM независимо от состояния открытия */
      inDom?: boolean

      // Value
      /** Element or identifier to be excluded from the auto-close logic / Элемент или идентификатор, который следует исключить из логики автозакрытия */
      ignore?: HTMLElement | string
      /** CSS selector for elements that should be ignored by the auto-close triggers / CSS-селектор для элементов, которые должны игнорироваться триггерами автозакрытия */
      ignoreSelector?: string

      // Style
      /** Enables toggling the transformation state by clicking on the head element / Включает переключение состояния трансформации при клике по элементу заголовка */
      clickOpen?: boolean
      /** Enables automatic state reset when clicking outside the component; not applied while it is open fullscreen / Включает автоматический сброс состояния при клике вне компонента; не действует, пока он открыт на весь экран */
      autoClose?: boolean
      /** Enables transition animations for smooth transformation state changes / Включает анимацию перехода для плавного изменения состояния трансформации */
      animationShow?: boolean

      /** Shows a close button while the component is open fullscreen / Показывает кнопку закрытия, пока компонент открыт на весь экран */
      closeButton?: boolean
      /** Icon for the close button / Иконка для кнопки закрытия */
      iconClose?: string

      /** The HTML tag for the body element / HTML-тег для элемента тела */
      tagBody?: string
      /** ARIA role for the head element / ARIA-роль для элемента заголовка */
      roleHead?: RoleType
      /** ARIA role for the body element / ARIA-роль для элемента тела */
      roleBody?: RoleType
      /** Exposes the head element as a heading of this level for assistive technologies / Представляет элемент шапки заголовком этого уровня для вспомогательных технологий */
      headingLevel?: MotionTransformHeadingLevel
    }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type MotionTransformProps = MotionTransformPropsBasic & MotionTransformPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsMotionTransform = {
  clickOpen: true,
  autoClose: true,
  animationShow: true,
  tagBody: 'section',
  iconClose: 'close',
  ...{
    // :default [!] System label / Системная метка
    animationHeadPosition: 'top'
    // :default [!] System label / Системная метка
  }
}
