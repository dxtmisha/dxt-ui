import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChatDivider } from './ChatDivider'

import type { ChatDividerPropsBasic } from './props'
import type {
  ChatDividerClasses,
  ChatDividerComponents,
  ChatDividerEmits,
  ChatDividerExpose,
  ChatDividerSlots
} from './types'

/**
 * ChatDividerDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChatDividerDesign.
 */
export class ChatDividerDesign<
  COMP extends ChatDividerComponents,
  EXPOSE extends ChatDividerExpose,
  CLASSES extends ChatDividerClasses,
  P extends ChatDividerPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChatDividerEmits,
    EXPOSE,
    ChatDividerSlots,
    CLASSES,
    P
  > {
  /** ChatDivider logic constructor / Логический конструктор ChatDivider */
  protected readonly item: ChatDivider

  /**
   * Constructor for creating a ChatDividerDesign instance.
   *
   * Конструктор для создания экземпляра ChatDividerDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChatDividerEmits, P>,
    ItemConstructor: typeof ChatDivider = ChatDivider
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the label between the lines.
   *
   * Рендерит подпись между линиями.
   * @returns label VNodes / VNode подписи
   */
  readonly renderLabel = (): VNode[] => {
    const slot = this.slots?.default
    const content = slot ? slot(this.item.slotData) : this.item.getLabel()

    if (!content) {
      return []
    }

    return [h('span', { key: 'label', class: this.classes?.value.label }, content)]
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
        label: this.naming.getSubClass('label')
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
    return h(
      'div',
      mergeProps(
        this.item.binds,
        this.getAttrs(),
        this.getRootBindings()
      ),
      this.renderLabel()
    )
  }
}
