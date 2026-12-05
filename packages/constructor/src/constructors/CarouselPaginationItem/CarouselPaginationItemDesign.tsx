import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { CarouselPaginationItem } from './CarouselPaginationItem'

import type {
  CarouselPaginationItemProps
} from './props'
import type {
  CarouselPaginationItemClasses,
  CarouselPaginationItemComponents,
  CarouselPaginationItemEmits,
  CarouselPaginationItemExpose,
  CarouselPaginationItemSlots
} from './types'

/**
 * CarouselPaginationItemDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CarouselPaginationItemDesign.
 */
export class CarouselPaginationItemDesign<
  COMP extends CarouselPaginationItemComponents,
  EXPOSE extends CarouselPaginationItemExpose,
  CLASSES extends CarouselPaginationItemClasses,
  P extends CarouselPaginationItemProps
> extends DesignConstructorAbstract<
    HTMLButtonElement,
    COMP,
    CarouselPaginationItemEmits,
    EXPOSE,
    CarouselPaginationItemSlots,
    CLASSES,
    P
  > {
  /** CarouselPaginationItem logic constructor / Логический конструктор CarouselPaginationItem */
  protected readonly item: CarouselPaginationItem

  /**
   * Constructor for creating a CarouselPaginationItemDesign instance.
   *
   * Конструктор для создания экземпляра CarouselPaginationItemDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CarouselPaginationItemEmits, P>,
    ItemConstructor: typeof CarouselPaginationItem = CarouselPaginationItem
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
   * A method for rendering the pagination indicator element.
   *
   * Метод для рендеринга элемента индикатора пагинации.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const children: VNode[] = []

    this.initSlot('default', children, this.item.slotData)

    return h(
      'button',
      mergeProps(
        this.item.binds,
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
    )
  }
}
