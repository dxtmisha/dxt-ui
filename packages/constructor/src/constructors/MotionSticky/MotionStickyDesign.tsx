import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { MotionSticky } from './MotionSticky'

import type { MotionStickyPropsBasic } from './props'
import type {
  MotionStickyClasses,
  MotionStickyComponents,
  MotionStickyEmits,
  MotionStickyExpose,
  MotionStickySlots
} from './types'

/**
 * Design constructor class for the MotionSticky component.
 * Integrates the sticky positioning orchestrator (`MotionSticky`) with Vue rendering, dynamic host tags, classes, styles, and exposed element references.
 *
 * Конструктор дизайна для компонента MotionSticky.
 * Интегрирует оркестратор липкого позиционирования (`MotionSticky`) с рендерингом Vue, динамическим корневым тегом, классами, стилями и экспортируемой ссылкой на элемент.
 * @template COMP Connected components map / Карта подключенных компонентов
 * @template EXPOSE Exposed API properties and methods / Экспортируемые свойства и методы API
 * @template CLASSES Generated CSS classes map / Карта сгенерированных CSS-классов
 * @template P Input properties interface / Интерфейс входных свойств
 */
export class MotionStickyDesign<
  COMP extends MotionStickyComponents,
  EXPOSE extends MotionStickyExpose,
  CLASSES extends MotionStickyClasses,
  P extends MotionStickyPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MotionStickyEmits,
    EXPOSE,
    MotionStickySlots,
    CLASSES,
    P
  > {
  /** Constructor logic instance / Экземпляр логики конструктора */
  protected readonly item: MotionSticky

  /**
   * Constructor.
   *
   * Конструктор.
   * @param name component name / название компонента
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MotionStickyEmits, P>,
    ItemConstructor: typeof MotionSticky = MotionSticky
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
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns object with exposed properties / объект с открытыми свойствами
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node / виртуальный узел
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

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
