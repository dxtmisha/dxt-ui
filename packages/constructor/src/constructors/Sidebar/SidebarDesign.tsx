import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Sidebar } from './Sidebar'

import {
  type SidebarPropsBasic
} from './props'
import {
  type SidebarClasses,
  type SidebarComponents,
  type SidebarEmits,
  type SidebarExpose,
  type SidebarSlots
} from './types'

/**
 * SidebarDesign rendering and composition class.
 *
 * Класс рендеринга и композиции SidebarDesign.
 */
export class SidebarDesign<
  COMP extends SidebarComponents,
  EXPOSE extends SidebarExpose,
  CLASSES extends SidebarClasses,
  P extends SidebarPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    SidebarEmits,
    EXPOSE,
    SidebarSlots,
    CLASSES,
    P
  > {
  /** Sidebar logic constructor / Логический конструктор Sidebar */
  protected readonly item: Sidebar

  /**
   * Constructor for creating a SidebarDesign instance.
   *
   * Конструктор для создания экземпляра SidebarDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, SidebarEmits, P>,
    ItemConstructor: typeof Sidebar = Sidebar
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
    return this.item.expose as EXPOSE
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
        backdrop: this.naming.getSubClass('backdrop'),
        panel: this.naming.getSubClass('panel')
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
        this.renderBackdrop(),
        this.renderPanel()
      ]
    )
  }

  /**
   * Renders the backdrop of the page, a click on it closes the panel.
   *
   * Рендерит подложку страницы, клик по ней закрывает панель.
   * @returns virtual node of the backdrop / виртуальный узел подложки
   */
  readonly renderBackdrop = (): VNode => {
    return h('div', {
      'key': 'backdrop',
      'class': this.classes?.value.backdrop,
      'aria-hidden': 'true',
      'onClick': this.item.i('state').close
    })
  }

  /**
   * Renders the panel with the content of the slot.
   *
   * Рендерит панель с содержимым слота.
   * @returns virtual node of the panel / виртуальный узел панели
   */
  readonly renderPanel = (): VNode => {
    const children: VNode[] = []

    this.initSlot('default', children, this.item.i('state').getSlotProps())

    return h(
      this.item.tag,
      {
        key: 'panel',
        class: this.classes?.value.panel,
        ...this.item.ariaPanel
      },
      children
    )
  }
}
