import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { PageMain } from './PageMain'

import type { PageMainPropsBasic } from './props'
import type {
  PageMainClasses,
  PageMainComponents,
  PageMainEmits,
  PageMainExpose,
  PageMainSlots
} from './types'

/**
 * PageMainDesign rendering and composition class for the `<main>` layout container with global paddings and default slot.
 *
 * Класс рендеринга и композиции PageMainDesign для контейнера `<main>` с глобальными отступами и слотом по умолчанию.
 */
export class PageMainDesign<
  COMP extends PageMainComponents,
  EXPOSE extends PageMainExpose,
  CLASSES extends PageMainClasses,
  P extends PageMainPropsBasic
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    PageMainEmits,
    EXPOSE,
    PageMainSlots,
    CLASSES,
    P
  > {
  /** PageMain logic constructor / Логический конструктор PageMain */
  protected readonly item: PageMain

  /**
   * Constructor for creating a PageMainDesign instance.
   *
   * Конструктор для создания экземпляра PageMainDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, PageMainEmits, P>,
    ItemConstructor: typeof PageMain = PageMain
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns partial classes object / частичный объект классов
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
   * Renders the root `<main>` element and default slot content.
   *
   * Рендерит корневой элемент `<main>` и содержимое слота по умолчанию.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const children: VNode[] = []

    this.initSlot('default', children)

    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.getRootBindings()
      ),
      children
    )
  }
}
