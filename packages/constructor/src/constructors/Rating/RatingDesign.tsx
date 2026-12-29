import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  getBind,
  isFilledOrNumber,
  type NumberOrString
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { Rating } from './Rating'

import type { RatingStar } from './basicTypes'

import {
  type RatingPropsBasic
} from './props'
import {
  type RatingClasses,
  type RatingComponents,
  type RatingEmits,
  type RatingExpose,
  type RatingSlots
} from './types'

/**
 * RatingDesign rendering and composition class.
 *
 * Класс рендеринга и композиции RatingDesign.
 */
export class RatingDesign<
  COMP extends RatingComponents,
  EXPOSE extends RatingExpose,
  CLASSES extends RatingClasses,
  P extends RatingPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    RatingEmits,
    EXPOSE,
    RatingSlots,
    CLASSES,
    P
  > {
  /** Rating logic constructor / Логический конструктор Rating */
  protected readonly item: Rating

  /**
   * Constructor for creating a RatingDesign instance.
   *
   * Конструктор для создания экземпляра RatingDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, RatingEmits, P>,
    ItemConstructor: typeof Rating = Rating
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
   * Renders one star.
   *
   * Рендерит одну звезду.
   * @param star star data / данные звезды
   * @returns star node / узел звезды
   */
  readonly renderStar = (star: RatingStar): VNode => {
    const children = this.slots?.item
      ? [this.slots.item(star)]
      : this.components?.render(
        'icon',
        getBind(this.item.getIcon(star.state), {}, 'icon'),
        undefined,
        'icon'
      ) ?? []

    return h(
      'span',
      {
        key: `star-${star.index}`,
        class: [
          this.classes?.value.item,
          this.naming.getStatusClass(star.state)
        ]
      },
      children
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
    name: 'prefix' | 'value' | 'count',
    content?: NumberOrString
  ): VNode[] => {
    const slot = this.slots?.[name]
    const children = slot
      ? [slot(this.item.slotData)]
      : isFilledOrNumber(content) ? [content] : []

    if (SlotStaticInclude.hasContent(children)) {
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
        list: this.naming.getSubClass('list'),
        item: this.naming.getSubClass('item'),
        value: this.naming.getSubClass('value'),
        count: this.naming.getSubClass('count')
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
      ...this.renderPart('prefix'),
      h(
        'span',
        mergeProps(this.getKeyClass('list'), this.item.aria, { class: this.item.listClasses }),
        this.item.getStars().map(this.renderStar)
      ),
      ...this.renderPart('value', this.props.valueHide ? undefined : this.item.getValueText()),
      ...this.renderPart('count', this.item.getCountText()),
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
