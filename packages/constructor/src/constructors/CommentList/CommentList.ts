import { computed } from 'vue'
import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { ListFocusInclude } from '../../classes/ListFocusInclude'
import { TextInclude } from '../../classes/TextInclude'
import { CommentInclude } from '../Comment'

import type { CommentListData, CommentListNode } from './basicTypes'
import type { CommentListProps } from './props'
import type {
  CommentListComponents,
  CommentListEmits,
  CommentListSlots
} from './types'

/** CommentList dependency constructors type / Тип конструкторов зависимостей CommentList */
export type CommentListConstructors = {
  /** Comment include constructor / Конструктор подключения комментариев */
  list: typeof CommentInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * CommentList orchestrator class for a tree of comments with replies.
 *
 * Класс-оркестратор CommentList для дерева комментариев с ответами.
 */
export class CommentList extends DesignLogicAbstract<
  HTMLDivElement,
  CommentListComponents,
  CommentListEmits,
  CommentListSlots,
  CommentListProps,
  CommentListConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CommentListConstructors> = {
    list: {
      item: CommentInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    text: TextInclude.getConstrItem(this.props)
  }

  /** Keeps the focus inside the list / Сохраняет фокус внутри списка */
  protected readonly focus = new ListFocusInclude(
    this.element,
    () => this.naming.getSubClass('item'),
    () => [this.naming.getSubClass('empty'), this.naming.getSubClass('list')]
  )

  /** Comment tree limited by `maxDepth` / Дерево комментариев, ограниченное `maxDepth` */
  readonly tree = computed<CommentListNode[]>(() => this.toNodes(this.props.list ?? [], 0))

  /**
   * Returns the text of the empty state.
   *
   * Возвращает текст пустого состояния.
   * @returns empty text / текст пустого списка
   */
  getEmptyText(): string | undefined {
    return this.i('text').commentEmpty
  }

  /**
   * Returns the properties of one comment.
   *
   * Возвращает свойства одного комментария.
   * @param item comment data / данные комментария
   * @returns comment properties / свойства комментария
   */
  getItemBinds(item: CommentListData): ConstrBind {
    const { replies: _replies, ...binds } = item

    return {
      ...binds,
      onLike: (liked: boolean) => this.emits?.('like', liked, item.id, item),
      onReply: () => this.emits?.('reply', item.id, item),
      onEdit: () => this.emits?.('edit', item.id, item),
      onRemove: () => this.onRemove(item)
    }
  }

  /**
   * Forwards the removal and keeps the focus in the list if the parent removes the comment at once.
   *
   * Передаёт удаление и сохраняет фокус в списке, если родитель сразу удаляет комментарий.
   * @param item comment data / данные комментария
   */
  readonly onRemove = (item: CommentListData): void => {
    const restore = this.focus.capture()

    this.emits?.('remove', item.id, item)
    restore()
  }

  /**
   * Builds nodes of one level. At the deepest level replies are flattened next to their parent.
   *
   * Формирует узлы одного уровня. На самом глубоком уровне ответы выстраиваются рядом с родителем.
   * @param list comments of the level / комментарии уровня
   * @param depth level of nesting / уровень вложенности
   * @returns nodes of the level / узлы уровня
   */
  protected toNodes(list: readonly CommentListData[], depth: number): CommentListNode[] {
    const nodes: CommentListNode[] = []
    const isDeepest = depth >= (this.props.maxDepth ?? Infinity)

    for (const item of list) {
      const replies = item.replies ?? []

      nodes.push({
        item,
        replies: isDeepest ? [] : this.toNodes(replies, depth + 1)
      })

      if (isDeepest) {
        nodes.push(...this.toNodes(replies, depth))
      }
    }

    return nodes
  }
}
