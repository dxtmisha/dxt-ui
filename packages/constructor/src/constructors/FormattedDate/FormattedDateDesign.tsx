import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { FormattedDate } from './FormattedDate'

import type {
  FormattedDatePropsBasic
} from './props'
import type {
  FormattedDateClasses,
  FormattedDateComponents,
  FormattedDateEmits,
  FormattedDateExpose,
  FormattedDateSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedDate component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedDate.
 */
export class FormattedDateDesign<
  COMP extends FormattedDateComponents,
  EXPOSE extends FormattedDateExpose,
  CLASSES extends FormattedDateClasses,
  P extends FormattedDatePropsBasic
> extends DesignConstructorAbstract<
    HTMLTimeElement,
    COMP,
    FormattedDateEmits,
    EXPOSE,
    FormattedDateSlots,
    CLASSES,
    P
  > {
  /** FormattedDate logic orchestrator instance / Экземпляр оркестратора логики FormattedDate */
  protected readonly item: FormattedDate

  /**
   * Constructor for creating a FormattedDateDesign instance.
   *
   * Конструктор для создания экземпляра FormattedDateDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedDateEmits, P>,
    ItemConstructor: typeof FormattedDate = FormattedDate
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
      main: this.item.classes,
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
   * A method for rendering the formatted value inside a root `<time>` element.
   *
   * Метод для рендеринга отформатированного значения внутри корневого элемента `<time>`.
   * @returns virtual node / виртуальный узел
   */
  protected initRender(): VNode {
    return h(
      'time',
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value,
          datetime: this.item.datetime
        }
      ),
      this.item.item
    )
  }
}
