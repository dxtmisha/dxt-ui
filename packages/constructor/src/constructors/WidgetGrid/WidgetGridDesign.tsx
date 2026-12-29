import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { WidgetGrid } from './WidgetGrid'

import type { WidgetGridRenderItem } from './basicTypes'
import type { WidgetGridPropsBasic } from './props'
import type {
  WidgetGridClasses,
  WidgetGridComponents,
  WidgetGridEmits,
  WidgetGridExpose,
  WidgetGridSlots
} from './types'

/**
 * WidgetGridDesign rendering and composition class.
 *
 * Класс рендеринга и композиции WidgetGridDesign.
 */
export class WidgetGridDesign<
  COMP extends WidgetGridComponents,
  EXPOSE extends WidgetGridExpose,
  CLASSES extends WidgetGridClasses,
  P extends WidgetGridPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    WidgetGridEmits,
    EXPOSE,
    WidgetGridSlots,
    CLASSES,
    P
  > {
  /** WidgetGrid logic constructor / Логический конструктор WidgetGrid */
  protected readonly item: WidgetGrid

  /**
   * Constructor for creating a WidgetGridDesign instance.
   *
   * Конструктор для создания экземпляра WidgetGridDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, WidgetGridEmits, P>,
    ItemConstructor: typeof WidgetGrid = WidgetGrid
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
    return {
      move: (value: string, x: number, y?: number) => this.item.move(value, x, y),
      resize: (value: string, width: number, height: number) => this.item.resize(value, width, height)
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
        body: this.naming.getSubClass('body'),
        widget: this.naming.getSubClass('widget'),
        placeholder: this.naming.getSubClass('placeholder'),
        status: this.naming.getSubClass('status'),
        hint: this.naming.getSubClass('hint')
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
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        this.renderBody(),
        ...this.renderAccessibility()
      ]
    )
  }

  /**
   * Renders the grid with the widgets.
   *
   * Отрисовывает сетку с виджетами.
   * @returns virtual node of the grid / виртуальный узел сетки
   */
  readonly renderBody = (): VNode => {
    const children: VNode[] = []

    if (this.item.isList()) {
      for (const renderItem of this.item.getRenderItems()) {
        children.push(...this.renderWidget(renderItem))
      }
    } else {
      this.initSlot('default', children)
    }

    return h(
      'div',
      mergeProps(
        {
          key: 'body',
          class: this.classes?.value.body,
          style: this.item.styles
        },
        this.item.binds
      ),
      children
    )
  }

  /**
   * Renders one widget of the list, with the placeholder in front of it while it is dragged.
   *
   * Отрисовывает один виджет списка с заполнителем перед ним, пока виджет перетаскивают.
   * @param renderItem widget prepared for rendering / виджет, подготовленный к рендерингу
   * @returns virtual nodes / виртуальные узлы
   */
  readonly renderWidget = (renderItem: WidgetGridRenderItem): VNode[] => {
    const { item, index } = renderItem
    const placeholder = this.item.getPlaceholder(item.value)
    const nodes = this.item.renderWidget(renderItem, {
      default: () => {
        const children: VNode[] = []

        this.initSlot('item', children, { item, index, editable: this.item.isEditable() })

        return children
      }
    })

    return placeholder
      ? [h('div', placeholder), ...nodes]
      : nodes
  }

  /**
   * Renders the keyboard hint and the area announced by screen readers.
   *
   * Отрисовывает подсказку по клавиатуре и область, озвучиваемую программами чтения с экрана.
   * @returns virtual nodes / виртуальные узлы
   */
  readonly renderAccessibility = (): VNode[] => {
    if (!this.item.isEditable()) {
      return []
    }

    return [
      h(
        'div',
        {
          key: 'hint',
          id: this.item.hintId,
          class: this.classes?.value.hint
        },
        this.item.getTextHint()
      ),
      h(
        'div',
        {
          key: 'resize-hint',
          id: this.item.resizeHintId,
          class: this.classes?.value.hint
        },
        this.item.getTextResizeHint()
      ),
      h(
        'div',
        {
          'key': 'status',
          'class': this.classes?.value.status,
          'role': 'status',
          'aria-live': 'polite'
        },
        this.item.getStatus()
      )
    ]
  }
}
