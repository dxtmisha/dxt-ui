import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrClass,
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilledOrNumber
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { ProductCard } from './ProductCard'

import {
  type ProductCardPropsBasic
} from './props'
import {
  type ProductCardClasses,
  type ProductCardComponents,
  type ProductCardEmits,
  type ProductCardExpose,
  type ProductCardSlots
} from './types'

/**
 * ProductCardDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ProductCardDesign.
 */
export class ProductCardDesign<
  COMP extends ProductCardComponents,
  EXPOSE extends ProductCardExpose,
  CLASSES extends ProductCardClasses,
  P extends ProductCardPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ProductCardEmits,
    EXPOSE,
    ProductCardSlots,
    CLASSES,
    P
  > {
  /** ProductCard logic constructor / Логический конструктор ProductCard */
  protected readonly item: ProductCard

  /**
   * Constructor for creating a ProductCardDesign instance.
   *
   * Конструктор для создания экземпляра ProductCardDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ProductCardEmits, P>,
    ItemConstructor: typeof ProductCard = ProductCard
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
   * Renders the media area with its slots.
   *
   * Рендерит медиаобласть с её слотами.
   * @returns array of nodes / массив узлов
   */
  readonly renderMedia = (): VNode[] => {
    if (!this.item.isMedia()) {
      return []
    }

    return this.renderPart('media', () => this.item.i('media').render(
      this.getSlots({
        default: 'media',
        badges: 'badges',
        actions: 'mediaActions',
        bottomActions: 'mediaBottomActions',
        overlay: 'overlay'
      }),
      undefined,
      () => true
    ))
  }

  /**
   * Renders the title, with a link when href or to is set.
   *
   * Рендерит название со ссылкой, если задан href или to.
   * @returns array of nodes / массив узлов
   */
  readonly renderTitle = (): VNode[] => {
    const slot = this.slots?.title
    const content = slot
      ? [slot(this.item.slotData)]
      : isFilledOrNumber(this.props.label) ? [this.props.label] : []

    if (!SlotStaticInclude.hasContent(content)) {
      return []
    }

    return [
      h(
        this.props.titleTag ?? 'h3',
        {
          ...this.getKeyClass('title'),
          class: [this.classes?.value.title, this.getSkeletonClasses()],
          id: this.item.titleId,
          ...this.item.i('schema').titleBinds
        },
        this.item.isLink()
          ? [h('a', mergeProps(this.getKeyClass('link'), this.item.i('event').binds), content)]
          : content
      )
    ]
  }

  /**
   * Renders the rating: the whole slot or the Rating component.
   *
   * Рендерит рейтинг: слот целиком или компонент Rating.
   * @returns array of nodes / массив узлов
   */
  readonly renderRating = (): VNode[] => {
    const slot = this.slots?.rating

    if (slot) {
      return this.renderPart('rating', () => [slot(this.item.slotData)])
    }

    // The embedded component already has the class of this sub-element
    return this.item.i('rating').render(this.getSlots({
      item: 'ratingItem',
      value: 'ratingValue',
      count: 'ratingCount'
    }))
  }

  /**
   * Renders the price: the whole slot or the Price component.
   *
   * Рендерит цену: слот целиком или компонент Price.
   * @returns array of nodes / массив узлов
   */
  readonly renderPrice = (): VNode[] => {
    const slot = this.slots?.price

    if (slot) {
      return this.renderPart('price', () => [slot(this.item.slotData)])
    }

    // The embedded component already has the class of this sub-element
    return this.item.i('price').render(this.getSlots({
      prefix: 'pricePrefix',
      value: 'priceValue',
      old: 'priceOld',
      discount: 'priceDiscount',
      suffix: 'priceSuffix'
    }))
  }

  /**
   * Wraps content into a sub-element when it is not empty.
   *
   * Оборачивает содержимое в подэлемент, если оно не пустое.
   * @param name sub-element name / имя подэлемента
   * @param content content / содержимое
   * @param className additional class / дополнительный класс
   * @param inert makes the content inert / делает содержимое неактивным (`inert`)
   * @returns array of nodes / массив узлов
   */
  readonly renderPart = (
    name: Exclude<keyof ProductCardClasses, 'main'>,
    content: () => VNodeArrayChildren,
    className?: ConstrClass,
    inert?: boolean
  ): VNode[] => {
    const children = content()

    if (SlotStaticInclude.hasContent(children)) {
      return [h('div', mergeProps(this.getKeyClass(name), { class: className, inert: inert || undefined }), children)]
    }

    return []
  }

  /**
   * Renders a sub-element filled by a slot or by a text property.
   *
   * Рендерит подэлемент, заполняемый слотом или текстовым свойством.
   * @param name sub-element and slot name / имя подэлемента и слота
   * @param text default text / текст по умолчанию
   * @returns array of nodes / массив узлов
   */
  readonly renderText = (
    name: 'header' | 'brand' | 'stock' | 'footer',
    text?: string
  ): VNode[] => this.renderPart(name, () => {
    const slot = this.slots?.[name]

    if (slot) {
      return [slot(this.item.slotData)]
    }

    return text ? [text] : []
  }, this.getSkeletonClasses())

  /**
   * Renders the hidden text of an unavailable product.
   *
   * Рендерит скрытый текст недоступного товара.
   * @returns array of nodes / массив узлов
   */
  readonly renderUnavailable = (): VNode[] => {
    const label = this.item.getUnavailableLabel()

    return label
      ? [h('span', { key: 'status', class: this.naming.getSubClass('status') }, label)]
      : []
  }

  /**
   * Skeleton classes of the text parts.
   *
   * Классы скелетона для текстовых частей.
   * @returns classes / классы
   */
  protected getSkeletonClasses(): ConstrClass {
    return this.item.callInstance('skeleton', item => item.classes, {})
  }

  /**
   * Passes slots of the card to an embedded component under its own slot names.
   *
   * Передаёт слоты карточки во вложенный компонент под его именами слотов.
   * @param names map of "child slot: card slot" / карта «слот ребёнка: слот карточки»
   * @returns slots of the child / слоты вложенного компонента
   */
  protected getSlots(
    names: Record<string, keyof ProductCardSlots>
  ): Record<string, NonNullable<ProductCardSlots[keyof ProductCardSlots]>> {
    const slots: Record<string, NonNullable<ProductCardSlots[keyof ProductCardSlots]>> = {}

    Object.entries(names).forEach(([child, parent]) => {
      const slot = this.slots?.[parent]

      if (slot) {
        slots[child] = slot
      }
    })

    return slots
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
        media: this.naming.getSubClass('media'),
        body: this.naming.getSubClass('body'),
        header: this.naming.getSubClass('header'),
        brand: this.naming.getSubClass('brand'),
        title: this.naming.getSubClass('title'),
        link: this.naming.getSubClass('link'),
        rating: this.naming.getSubClass('rating'),
        description: this.naming.getSubClass('description'),
        price: this.naming.getSubClass('price'),
        stock: this.naming.getSubClass('stock'),
        actions: this.naming.getSubClass('actions'),
        footer: this.naming.getSubClass('footer')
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
    const body: VNode[] = [
      ...this.renderText('header'),
      ...this.props.brandHide ? [] : this.renderText('brand', this.props.brand),
      ...this.renderTitle(),
      ...this.props.ratingHide ? [] : this.renderRating(),
      ...this.item.callInstanceArray('description', item => item.render()),
      ...this.renderPrice(),
      ...this.props.stockHide ? [] : this.renderText('stock', this.props.stock),
      ...this.renderUnavailable()
    ]

    this.initSlot('default', body, this.item.slotData)

    const actions = this.slots?.actions

    body.push(
      // The embedded Actions already has the class of this sub-element
      ...actions
        ? this.renderPart('actions', () => [actions(this.item.slotData)], undefined, this.item.slotData.unavailable)
        : this.item.callInstanceArray('actions', item => item.render()),
      ...this.renderText('footer')
    )

    return h(
      this.props.tag ?? 'article',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.renderMedia(),
        ...this.item.i('schema').render(),
        h('div', this.getKeyClass('body'), body)
      ]
    )
  }
}
