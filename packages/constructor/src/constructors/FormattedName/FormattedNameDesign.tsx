import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { FormattedName } from './FormattedName'

import type {
  FormattedNamePropsBasic
} from './props'
import type {
  FormattedNameClasses,
  FormattedNameComponents,
  FormattedNameEmits,
  FormattedNameExpose,
  FormattedNameSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedName component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedName.
 */
export class FormattedNameDesign<
  COMP extends FormattedNameComponents,
  EXPOSE extends FormattedNameExpose,
  CLASSES extends FormattedNameClasses,
  P extends FormattedNamePropsBasic
> extends DesignConstructorAbstract<
    HTMLSpanElement,
    COMP,
    FormattedNameEmits,
    EXPOSE,
    FormattedNameSlots,
    CLASSES,
    P
  > {
  /** FormattedName logic orchestrator instance / Экземпляр оркестратора логики FormattedName */
  protected readonly item: FormattedName

  /**
   * Constructor for creating a FormattedNameDesign instance.
   *
   * Конструктор для создания экземпляра FormattedNameDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedNameEmits, P>,
    ItemConstructor: typeof FormattedName = FormattedName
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
