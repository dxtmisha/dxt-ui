import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Skeleton } from './Skeleton'

import type { SkeletonPropsBasic } from './props'
import type {
  SkeletonClasses,
  SkeletonComponents,
  SkeletonEmits,
  SkeletonExpose,
  SkeletonSlots
} from './types'

/**
 * Constructor class for the Skeleton component design.
 * It integrates the abstract design constructor, hooks up components, attributes, ARIA lifecycles, and slot rendering.
 *
 * Класс конструктора дизайна для компонента Skeleton.
 * Интегрирует абстрактный конструктор дизайна, подключает компоненты, атрибуты, жизненные циклы ARIA и рендеринг слотов.
 * @template COMP Connected components map / Карта подключенных компонентов
 * @template EXPOSE Exposed API properties and methods / Экспортируемые свойства и методы API
 * @template CLASSES Generated CSS classes map / Карта сгенерированных CSS-классов
 * @template P Input properties interface / Интерфейс входных свойств
 */
export class SkeletonDesign<
  COMP extends SkeletonComponents,
  EXPOSE extends SkeletonExpose,
  CLASSES extends SkeletonClasses,
  P extends SkeletonPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    SkeletonEmits,
    EXPOSE,
    SkeletonSlots,
    CLASSES,
    P
  > {
  /** Item instance for working with Skeleton logic / Экземпляр элемента для работы с логикой Skeleton */
  protected readonly item: Skeleton

  /**
   * Constructor
   *
   * Конструктор
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor class for working with the item / класс для работы с элементом
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, SkeletonEmits, P>,
    ItemConstructor: typeof Skeleton = Skeleton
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
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns classes object / объект классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns expose object / объект expose
   */
  protected initExpose(): EXPOSE {
    return {
      isActive: this.item.isActive
    } as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered VNode element / отрендеренный VNode-элемент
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
      this.initSlot('default', undefined, this.item.classesSkeleton)
    )
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
