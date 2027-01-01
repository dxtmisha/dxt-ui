import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { CommentList } from './CommentList'

import type { CommentSlotData, CommentSlots } from '../Comment'
import type { CommentListNode } from './basicTypes'
import type { CommentListPropsBasic } from './props'
import type {
  CommentListClasses,
  CommentListComponents,
  CommentListEmits,
  CommentListExpose,
  CommentListSlots
} from './types'

/**
 * CommentListDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CommentListDesign.
 */
export class CommentListDesign<
  COMP extends CommentListComponents,
  EXPOSE extends CommentListExpose,
  CLASSES extends CommentListClasses,
  P extends CommentListPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CommentListEmits,
    EXPOSE,
    CommentListSlots,
    CLASSES,
    P
  > {
  /** CommentList logic constructor / Логический конструктор CommentList */
  protected readonly item: CommentList

  /**
   * Constructor for creating a CommentListDesign instance.
   *
   * Конструктор для создания экземпляра CommentListDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CommentListEmits, P>,
    ItemConstructor: typeof CommentList = CommentList
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Passes the row slots of the list to one comment.
   *
   * Передаёт слоты строк списка в один комментарий.
   * @param node comment node / узел комментария
   * @returns comment slots / слоты комментария
   */
  getItemSlots(node: CommentListNode): CommentSlots {
    const slots: CommentSlots = {}

    if (this.slots?.avatar) {
      slots.avatar = this.slots.avatar
    }

    if (this.slots?.content) {
      slots.default = this.slots.content
    }

    if (this.slots?.actions) {
      slots.actions = this.slots.actions
    }

    if (this.slots?.reply || node.replies.length > 0) {
      slots.replies = (data: CommentSlotData) => [
        this.slots?.reply?.(data),
        ...this.renderReplies(node)
      ]
    }

    return slots
  }

  /**
   * Renders one comment with its replies.
   *
   * Рендерит один комментарий с ответами.
   * @param node comment node / узел комментария
   * @returns row VNode / VNode строки
   */
  readonly renderItem = (node: CommentListNode): VNode => {
    return h(
      'li',
      { key: node.item.id, class: this.classes?.value.item },
      this.item.i('list').render(
        this.getItemSlots(node),
        this.item.getItemBinds(node.item),
        () => true,
        `comment-${node.item.id}`
      )
    )
  }

  /**
   * Renders the nested list of replies.
   *
   * Рендерит вложенный список ответов.
   * @param node comment node / узел комментария
   * @returns replies VNodes / VNode ответов
   */
  readonly renderReplies = (node: CommentListNode): VNode[] => {
    if (node.replies.length === 0) {
      return []
    }

    return [h('ul', { key: 'replies', class: this.classes?.value.replies }, node.replies.map(this.renderItem))]
  }

  /**
   * Renders the tree or the empty state.
   *
   * Рендерит дерево или пустое состояние.
   * @returns content VNodes / VNode содержимого
   */
  readonly renderList = (): VNode[] => {
    const tree = this.item.tree.value

    if (tree.length === 0) {
      return [
        h(
          'div',
          // Focusable from code: it takes the focus after the last comment is removed
          { key: 'empty', class: this.classes?.value.empty, tabindex: '-1' },
          this.slots?.empty ? [this.slots.empty()] : this.item.getEmptyText()
        )
      ]
    }

    return [
      h(
        'ul',
        mergeProps(
          AriaStaticInclude.label(this.props.ariaLabel),
          // Focusable from code: the last resort when no comment control is left to take the focus
          { key: 'list', class: this.classes?.value.list, tabindex: '-1' }
        ),
        tree.map(this.renderItem)
      )
    ]
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        list: this.naming.getSubClass('list'),
        item: this.naming.getSubClass('item'),
        replies: this.naming.getSubClass('replies'),
        empty: this.naming.getSubClass('empty')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const children: VNode[] = this.renderList()

    this.initSlot('default', children)

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.getRootBindings()
      ),
      children
    )
  }
}
