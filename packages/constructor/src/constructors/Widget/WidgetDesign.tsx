import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Widget } from './Widget'

import type { WidgetPropsBasic } from './props'
import type {
  WidgetClasses,
  WidgetComponents,
  WidgetEmits,
  WidgetExpose,
  WidgetSlots
} from './types'

/**
 * WidgetDesign rendering and composition class.
 *
 * Класс рендеринга и композиции WidgetDesign.
 */
export class WidgetDesign<
  COMP extends WidgetComponents,
  EXPOSE extends WidgetExpose,
  CLASSES extends WidgetClasses,
  P extends WidgetPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    WidgetEmits,
    EXPOSE,
    WidgetSlots,
    CLASSES,
    P
  > {
  /** Widget logic constructor / Логический конструктор Widget */
  protected readonly item: Widget

  /**
   * Constructor for creating a WidgetDesign instance.
   *
   * Конструктор для создания экземпляра WidgetDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, WidgetEmits, P>,
    ItemConstructor: typeof Widget = Widget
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
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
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
        body: this.naming.getSubClass('body'),
        handle: this.naming.getSubClass('handle')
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
    return this.item.styles
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const children: VNode[] = []

    this.initSlot('default', children)

    return h(
      this.item.tag,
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
        h(
          'div',
          {
            key: 'body',
            class: this.classes?.value.body,
            inert: this.item.isContentInert() || undefined
          },
          children
        ),
        ...this.renderHandle()
      ]
    )
  }

  /**
   * Renders the resize handle of an editable widget.
   *
   * Рендерит маркер изменения размера редактируемого виджета.
   * @returns list with the handle or an empty list / список с маркером или пустой список
   */
  readonly renderHandle = (): VNode[] => {
    if (!this.item.isHandle()) {
      return []
    }

    return [
      h('button', {
        'key': 'handle',
        'type': 'button',
        'class': this.classes?.value.handle,
        'data-handle': 'resize',
        'aria-label': this.item.getTextResize(),
        'aria-describedby': this.props.handleDescribedby
      })
    ]
  }
}
