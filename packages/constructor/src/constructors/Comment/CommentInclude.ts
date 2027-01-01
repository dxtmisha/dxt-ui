import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { CommentPropsInclude } from './basicTypes'
import type { CommentProps } from './props'
import type { CommentExpose, CommentSlots } from './types'

/**
 * Embeds Comment rows inside a parent list.
 *
 * Подключает комментарии внутри родительского списка.
 */
export class CommentInclude extends ComponentIncludeAbstract<
  CommentPropsInclude,
  CommentProps,
  CommentExpose,
  CommentSlots
> {
  /** Comments do not share one element ref / Комментарии не делят одну ссылку на элемент */
  protected override readonly hasInitElement = false
  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'comment'
  /** Property name with shared comment attributes / Имя свойства с общими атрибутами комментариев */
  protected override readonly propsAttrsName = 'itemAttrs'
}
