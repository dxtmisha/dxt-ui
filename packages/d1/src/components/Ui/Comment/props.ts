import { type CommentPropsBasic, defaultsComment } from '@dxtmisha/constructor/Comment'

import type { AvatarProps } from '../Avatar'
import type { ButtonProps } from '../Button'
import type { IconProps } from '../Icon'
import type { RatingProps } from '../Rating'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  disabled?: boolean
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CommentProps = CommentPropsBasic<
  IconProps,
  ButtonProps,
  AvatarProps,
  RatingProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsComment,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
