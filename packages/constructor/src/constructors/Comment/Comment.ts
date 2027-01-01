import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  isFilledOrNumber
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { TextInclude } from '../../classes/TextInclude'
import { RatingInclude } from '../Rating'

import type { CommentSlotData } from './basicTypes'
import type { CommentProps } from './props'
import type {
  CommentComponents,
  CommentEmits,
  CommentSlots
} from './types'

/** Comment dependency constructors type / Тип конструкторов зависимостей Comment */
export type CommentConstructors = {
  /** Rating include constructor / Конструктор подключения рейтинга */
  rating: typeof RatingInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * Comment orchestrator class for one comment or review with its actions.
 * The component does not change the data itself: the parent updates it after an event.
 *
 * Класс-оркестратор Comment для одного комментария или отзыва с действиями.
 * Компонент сам не меняет данные: родитель обновляет их после события.
 */
export class Comment extends DesignLogicAbstract<
  HTMLElement,
  CommentComponents,
  CommentEmits,
  CommentSlots,
  CommentProps,
  CommentConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CommentConstructors> = {
    rating: {
      item: RatingInclude,
      canCreate: () => RatingInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    text: TextInclude.getConstrItem(this.props)
  }

  /**
   * Returns data passed to the slots.
   *
   * Возвращает данные, передаваемые в слоты.
   * @returns slot data / данные слотов
   */
  get slotData(): CommentSlotData {
    return {
      id: this.props.id,
      authorName: this.props.authorName,
      content: this.props.content,
      likes: this.getLikes(),
      liked: Boolean(this.props.liked)
    }
  }

  /**
   * Returns the number of likes.
   *
   * Возвращает количество отметок «нравится».
   * @returns likes count / количество
   */
  getLikes(): number {
    return isFilledOrNumber(this.props.likes) ? Number(this.props.likes) || 0 : 0
  }

  /**
   * Returns the properties of the like button.
   *
   * Возвращает свойства кнопки «нравится».
   * @returns button properties / свойства кнопки
   */
  getLikeBinds(): ConstrBind {
    const liked = Boolean(this.props.liked)
    const likes = this.getLikes()
    const text = this.i('text').like

    return {
      ...this.getActionBinds(this.props.iconLike, likes > 0 ? String(likes) : text, this.onLike),
      selected: liked,
      ...AriaStaticInclude.pressed(liked),
      ...AriaStaticInclude.label(likes > 0 ? `${text}: ${likes}` : text)
    }
  }

  /**
   * Returns the properties of the reply button.
   *
   * Возвращает свойства кнопки ответа.
   * @returns button properties / свойства кнопки
   */
  getReplyBinds(): ConstrBind {
    return this.getActionBinds(this.props.iconReply, this.i('text').reply, this.onReply)
  }

  /**
   * Returns the properties of the edit button.
   *
   * Возвращает свойства кнопки редактирования.
   * @returns button properties / свойства кнопки
   */
  getEditBinds(): ConstrBind {
    return this.getActionBinds(this.props.iconEdit, this.i('text').edit, this.onEdit)
  }

  /**
   * Returns the properties of the delete button.
   *
   * Возвращает свойства кнопки удаления.
   * @returns button properties / свойства кнопки
   */
  getRemoveBinds(): ConstrBind {
    return this.getActionBinds(this.props.iconRemove, this.i('text').delete, this.onRemove)
  }

  /** Requests to toggle the like / Запрашивает переключение отметки «нравится» */
  readonly onLike = (): void => {
    if (!this.props.disabled) {
      this.emits?.('like', !this.props.liked, this.props.id)
    }
  }

  /** Requests a reply / Запрашивает ответ */
  readonly onReply = (): void => {
    if (!this.props.disabled) {
      this.emits?.('reply', this.props.id)
    }
  }

  /** Requests editing / Запрашивает редактирование */
  readonly onEdit = (): void => {
    if (!this.props.disabled) {
      this.emits?.('edit', this.props.id)
    }
  }

  /** Requests deletion / Запрашивает удаление */
  readonly onRemove = (): void => {
    if (!this.props.disabled) {
      this.emits?.('remove', this.props.id)
    }
  }

  /**
   * Builds the properties shared by the action buttons.
   *
   * Формирует общие свойства кнопок действий.
   * @param icon button icon / иконка кнопки
   * @param label button text / текст кнопки
   * @param onClick click handler / обработчик клика
   * @returns button properties / свойства кнопки
   */
  protected getActionBinds(
    icon: CommentProps['iconLike'],
    label: string | undefined,
    onClick: () => void
  ): ConstrBind {
    return {
      type: 'button',
      icon,
      label,
      disabled: this.props.disabled,
      onClick
    }
  }
}
