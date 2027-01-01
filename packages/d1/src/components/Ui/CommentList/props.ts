import { type CommentListPropsBasic, defaultsCommentList } from '@dxtmisha/constructor/CommentList'

import type { CommentProps } from '../Comment'

export const propsValues = {
  // :values [!] System label / Системная метка
  // :values [!] System label / Системная метка
}

type PropsToken = {
  // :type [!] System label / Системная метка
  // :type [!] System label / Системная метка
}

/**
 * Type describing incoming properties/ Тип, описывающий входящие свойства
 */
export type CommentListProps = CommentListPropsBasic<
  CommentProps
> & PropsToken

/**
 * Default value for property/ Значение по умолчанию для свойства
 */
export const defaults: Record<never, never> = {
  ...defaultsCommentList,
  ...{
    // :default [!] System label / Системная метка
    // :default [!] System label / Системная метка
  }
}
