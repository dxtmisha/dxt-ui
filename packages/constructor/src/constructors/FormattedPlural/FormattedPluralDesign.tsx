import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { FormattedPlural } from './FormattedPlural'

import type {
  FormattedPluralPropsBasic
} from './props'
import type {
  FormattedPluralClasses,
  FormattedPluralComponents,
  FormattedPluralEmits,
  FormattedPluralExpose,
  FormattedPluralSlots
} from './types'

/**
 * Design constructor class for rendering the FormattedPlural component.
 *
 * Класс конструктора дизайна для рендеринга компонента FormattedPlural.
 */
export class FormattedPluralDesign<
  COMP extends FormattedPluralComponents,
  EXPOSE extends FormattedPluralExpose,
  CLASSES extends FormattedPluralClasses,
  P extends FormattedPluralPropsBasic
> extends DesignConstructorAbstract<
    HTMLSpanElement,
    COMP,
    FormattedPluralEmits,
    EXPOSE,
    FormattedPluralSlots,
    CLASSES,
    P
  > {
  /** FormattedPlural logic orchestrator instance / Экземпляр оркестратора логики FormattedPlural */
  protected readonly item: FormattedPlural

  /**
   * Constructor for creating a FormattedPluralDesign instance.
   *
   * Конструктор для создания экземпляра FormattedPluralDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FormattedPluralEmits, P>,
    ItemConstructor: typeof FormattedPlural = FormattedPlural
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
