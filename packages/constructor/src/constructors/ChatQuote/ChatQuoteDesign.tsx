import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChatQuote } from './ChatQuote'

import type { ChatQuoteProps } from './props'
import type {
  ChatQuoteClasses,
  ChatQuoteComponents,
  ChatQuoteEmits,
  ChatQuoteExpose,
  ChatQuoteSlots
} from './types'

/**
 * ChatQuoteDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChatQuoteDesign.
 */
export class ChatQuoteDesign<
  COMP extends ChatQuoteComponents,
  EXPOSE extends ChatQuoteExpose,
  CLASSES extends ChatQuoteClasses,
  P extends ChatQuoteProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChatQuoteEmits,
    EXPOSE,
    ChatQuoteSlots,
    CLASSES,
    P
  > {
  /** ChatQuote logic constructor / Логический конструктор ChatQuote */
  protected readonly item: ChatQuote

  /**
   * Constructor for creating a ChatQuoteDesign instance.
   *
   * Конструктор для создания экземпляра ChatQuoteDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChatQuoteEmits, P>,
    ItemConstructor: typeof ChatQuote = ChatQuote
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders the author sub-element when present.
   *
   * Рендерит подэлемент автора при его наличии.
   * @returns rendered author VNodes / отрендеренные VNode автора
   */
  readonly renderAuthor = (): VNode[] => {
    const slot = this.slots?.author

    if (slot) {
      return [h('span', { key: 'author', class: this.classes?.value.author }, [slot(this.item.slotData)])]
    }

    if (!this.item.i('quoteText').hasAuthor()) {
      return []
    }

    return [
      h('span', { key: 'author', class: this.classes?.value.author }, this.props.author)
    ]
  }

  /**
   * Renders the text content sub-element.
   *
   * Рендерит подэлемент текстового содержимого.
   * @returns rendered text VNodes / отрендеренные VNode текста
   */
  readonly renderText = (): VNode[] => {
    const slot = this.slots?.default

    if (slot) {
      return [h('span', { key: 'text', class: this.classes?.value.text }, [slot(this.item.slotData)])]
    }

    if (!this.item.i('quoteText').hasText()) {
      return []
    }

    return [
      h('span', { key: 'text', class: this.classes?.value.text }, this.item.i('quoteText').getDisplayText())
    ]
  }

  /**
   * Renders the main quote body (native button when clickable, static div otherwise).
   *
   * Рендерит основное тело цитаты (нативная кнопка при clickable, иначе div).
   * @returns body VNode / VNode тела цитаты
   */
  readonly renderBody = (): VNode => {
    const tag = this.props.clickable ? 'button' : 'div'

    return h(
      tag,
      mergeProps(
        this.item.getBodyBinds(),
        {
          key: 'body',
          class: this.classes?.value.body
        }
      ),
      [
        ...this.item.callInstance('icon', item => item.renderIcon(), []),
        ...this.renderAuthor(),
        ...this.renderText()
      ]
    )
  }

  /**
   * Renders the remove button via ButtonInclude or a native button fallback.
   *
   * Рендерит кнопку удаления через ButtonInclude или запасную нативную кнопку.
   * @returns remove button VNodes / VNode кнопки удаления
   */
  readonly renderRemove = (): VNode[] => {
    if (!this.props.removable) {
      return []
    }

    const buttonNodes = this.item.callInstance('button', item => item.render(), [])

    if (buttonNodes.length > 0) {
      return buttonNodes
    }

    return [
      h(
        'button',
        {
          'key': 'remove',
          'type': 'button',
          'class': this.classes?.value.remove,
          'disabled': this.props.disabled || undefined,
          'aria-label': this.item.i('text').removeQuote,
          'onClick': this.item.i('event').onRemove
        },
        '×'
      )
    ]
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      getItem: () => this.item.i('quoteText').getItem()
    } as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        icon: this.naming.getSubClass('icon'),
        body: this.naming.getSubClass('body'),
        author: this.naming.getSubClass('author'),
        text: this.naming.getSubClass('text'),
        remove: this.naming.getSubClass('remove')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        this.renderBody(),
        ...this.renderRemove()
      ]
    )
  }
}
