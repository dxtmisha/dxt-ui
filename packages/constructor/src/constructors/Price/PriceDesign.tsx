import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilled
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { Price } from './Price'

import {
  type PricePropsBasic
} from './props'
import {
  type PriceClasses,
  type PriceComponents,
  type PriceEmits,
  type PriceExpose,
  type PriceSlots
} from './types'

/**
 * PriceDesign rendering and composition class.
 *
 * Класс рендеринга и композиции PriceDesign.
 */
export class PriceDesign<
  COMP extends PriceComponents,
  EXPOSE extends PriceExpose,
  CLASSES extends PriceClasses,
  P extends PricePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    PriceEmits,
    EXPOSE,
    PriceSlots,
    CLASSES,
    P
  > {
  /** Price logic constructor / Логический конструктор Price */
  protected readonly item: Price

  /**
   * Constructor for creating a PriceDesign instance.
   *
   * Конструктор для создания экземпляра PriceDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, PriceEmits, P>,
    ItemConstructor: typeof Price = Price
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
   * Wraps content into a sub-element. The slot replaces the default content.
   *
   * Оборачивает содержимое в подэлемент. Слот заменяет содержимое по умолчанию.
   * @param name sub-element and slot name / имя подэлемента и слота
   * @param content default content / содержимое по умолчанию
   * @returns array of nodes / массив узлов
   */
  readonly renderPart = (
    name: 'prefix' | 'value' | 'old' | 'discount' | 'suffix',
    content: () => VNodeArrayChildren
  ): VNode[] => {
    const slot = this.slots?.[name]
    const children = slot ? [slot(this.item.slotData)] : content()

    if (SlotStaticInclude.hasContent(children)) {
      // Strikethrough is not announced by screen readers
      // An own slot may stay empty without an old price
      if (
        name === 'old'
        && this.item.hasOld()
      ) {
        children.unshift(h('span', { class: this.naming.getSubClass('label') }, `${this.item.getOldLabel()} `))
      }

      return [h('span', this.getKeyClass(name), children)]
    }

    return []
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
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        prefix: this.naming.getSubClass('prefix'),
        value: this.naming.getSubClass('value'),
        old: this.naming.getSubClass('old'),
        discount: this.naming.getSubClass('discount'),
        suffix: this.naming.getSubClass('suffix')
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
    const children: VNode[] = [
      ...this.renderPart('prefix', () => isFilled(this.props.prefix) ? [this.props.prefix] : []),
      ...this.renderPart('value', () => this.item.i('value').render()),
      ...this.renderPart('old', () => this.item.hasOld() ? this.item.i('valueOld').render() : []),
      ...this.renderPart('discount', () => {
        const discount = this.props.discountHide ? undefined : this.item.getDiscountText()

        return discount ? [discount] : []
      }),
      ...this.renderPart('suffix', () => isFilled(this.props.suffix) ? [this.props.suffix] : []),
      ...this.item.callInstanceArray('schema', item => item.render())
    ]

    this.initSlot('default', children, this.item.slotData)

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
      children
    )
  }
}
