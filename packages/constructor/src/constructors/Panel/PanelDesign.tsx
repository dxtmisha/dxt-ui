import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Panel } from './Panel'

import type {
  PanelPropsBasic
} from './props'
import type {
  PanelClasses,
  PanelComponents,
  PanelEmits,
  PanelExpose,
  PanelSlots
} from './types'

/**
 * PanelDesign rendering and composition class.
 * Renders a padded container with the default slot content.
 *
 * Класс рендеринга и композиции PanelDesign.
 * Рендерит контейнер с отступами и содержимым слота по умолчанию.
 */
export class PanelDesign<
  COMP extends PanelComponents,
  EXPOSE extends PanelExpose,
  CLASSES extends PanelClasses,
  P extends PanelPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    PanelEmits,
    EXPOSE,
    PanelSlots,
    CLASSES,
    P
  > {
  /** Panel logic constructor / Логический конструктор Panel */
  protected readonly item: Panel

  /**
   * Constructor for creating a PanelDesign instance.
   *
   * Конструктор для создания экземпляра PanelDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, PanelEmits, P>,
    ItemConstructor: typeof Panel = Panel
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
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      this.initSlot('default')
    )
  }
}
