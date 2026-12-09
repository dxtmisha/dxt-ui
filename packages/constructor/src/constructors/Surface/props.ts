import type { CellPropsBasic, CellPropsInclude } from '../Cell'
import type { IconPropsBasic } from '../Icon'

/** Surface design token properties / Свойства дизайн-токенов Surface */
export type SurfacePropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Basic properties of the Surface component /
 * Базовые свойства компонента Surface
 */
export type SurfacePropsBasic<
  Icon extends IconPropsBasic = IconPropsBasic,
  Cell extends CellPropsBasic = CellPropsBasic
> = CellPropsInclude<Icon, Cell>
  & {
    /** HTML tag for the surface container / HTML-тег для контейнера панели */
    tag?: string
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type SurfaceProps = SurfacePropsBasic & SurfacePropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsSurface = {
  tag: 'div',
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
