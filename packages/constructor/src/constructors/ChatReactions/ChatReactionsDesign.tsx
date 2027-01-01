import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract,
  getObjectNoUndefined
} from '@dxtmisha/functional'

import { ChatReactions } from './ChatReactions'

import type { ChatReactionsPropsBasic } from './props'
import type {
  ChatReactionsClasses,
  ChatReactionsComponents,
  ChatReactionsEmits,
  ChatReactionsExpose,
  ChatReactionsSlots
} from './types'

/**
 * ChatReactionsDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChatReactionsDesign.
 */
export class ChatReactionsDesign<
  COMP extends ChatReactionsComponents,
  EXPOSE extends ChatReactionsExpose,
  CLASSES extends ChatReactionsClasses,
  P extends ChatReactionsPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChatReactionsEmits,
    EXPOSE,
    ChatReactionsSlots,
    CLASSES,
    P
  > {
  /** ChatReactions logic constructor / Логический конструктор ChatReactions */
  protected readonly item: ChatReactions

  /**
   * Constructor for creating a ChatReactionsDesign instance.
   *
   * Конструктор для создания экземпляра ChatReactionsDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChatReactionsEmits, P>,
    ItemConstructor: typeof ChatReactions = ChatReactions
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the reaction chips.
   *
   * Рендерит чипы реакций.
   * @returns chip VNodes / VNode чипов
   */
  readonly renderList = (): VNode[] => {
    const children: VNode[] = []

    for (const item of this.item.getList()) {
      this.components?.renderAdd(
        children,
        'chip',
        mergeProps(
          getObjectNoUndefined(this.item.getItemBinds(item)),
          getObjectNoUndefined(this.props.chipAttrs ?? {}),
          { class: this.classes?.value.item }
        ),
        undefined,
        `chatReaction-${item.value}`
      )
    }

    return children
  }

  /**
   * Renders the add button when `addable` is set.
   *
   * Рендерит кнопку добавления при включённом `addable`.
   * @returns button VNodes / VNode кнопки
   */
  readonly renderAdd = (): VNode[] => {
    if (!this.props.addable) {
      return []
    }

    return this.components?.render(
      'button',
      mergeProps(
        getObjectNoUndefined(this.item.getAddBinds()),
        getObjectNoUndefined(this.props.buttonAttrs ?? {}),
        { class: this.classes?.value.add }
      )
    ) ?? []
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
        item: this.naming.getSubClass('item'),
        add: this.naming.getSubClass('add')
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
    const children: VNode[] = [
      ...this.renderList(),
      ...this.renderAdd()
    ]

    this.initSlot('default', children)

    return h(
      'div',
      mergeProps(
        this.item.binds,
        this.getAttrs(),
        this.getRootBindings()
      ),
      children
    )
  }
}
