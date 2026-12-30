import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { FormattedPercent } from './FormattedPercent'

import type {
  FormattedPercentPropsBasic
} from './props'
import type {
  FormattedPercentClasses,
  FormattedPercentComponents,
  FormattedPercentEmits,
  FormattedPercentExpose,
  FormattedPercentSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedPercent component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedPercent.
 */
export class FormattedPercentDesign<
  COMP extends FormattedPercentComponents,
  EXPOSE extends FormattedPercentExpose,
  CLASSES extends FormattedPercentClasses,
  P extends FormattedPercentPropsBasic
> extends DesignConstructorAbstract<
    HTMLSpanElement,
    COMP,
    FormattedPercentEmits,
    EXPOSE,
    FormattedPercentSlots,
    CLASSES,
    P
  > {
  /** FormattedPercent logic orchestrator instance / Экземпляр оркестратора логики FormattedPercent */
  protected readonly item: FormattedPercent

  /**
   * Constructor for creating a FormattedPercentDesign instance.
   *
   * Конструктор для создания экземпляра FormattedPercentDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedPercentEmits, P>,
    ItemConstructor: typeof FormattedPercent = FormattedPercent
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
   * @returns object with exposed properties / объект с экспортируемыми свойствами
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
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * A method for rendering the formatted value inside a root `<span>` element.
   *
   * Метод для рендеринга отформатированного значения внутри корневого элемента `<span>`.
   * @returns virtual node / виртуальный узел
   */
  protected initRender(): VNode {
    return h(
      'span',
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      this.item.item
    )
  }
}
