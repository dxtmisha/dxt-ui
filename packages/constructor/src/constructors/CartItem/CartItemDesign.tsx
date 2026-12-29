import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrClass,
  type ConstrClassObject,
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilled,
  isFilledOrNumber,
  type RawSlots
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { CartItem } from './CartItem'

import type { CartItemPropsBasic } from './props'
import type {
  CartItemClasses,
  CartItemComponents,
  CartItemEmits,
  CartItemExpose,
  CartItemSlots
} from './types'

/**
 * CartItemDesign rendering and composition class built on Cell with its `#leading` slot.
 *
 * Класс рендеринга и композиции CartItemDesign на базе Cell с использованием слота `#leading`.
 */
export class CartItemDesign<
  COMP extends CartItemComponents,
  EXPOSE extends CartItemExpose,
  CLASSES extends CartItemClasses,
  P extends CartItemPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    CartItemEmits,
    EXPOSE,
    CartItemSlots,
    CLASSES,
    P
  > {
  /** CartItem logic constructor / Логический конструктор CartItem */
  protected readonly item: CartItem

  /**
   * Constructor for creating a CartItemDesign instance.
   *
   * Конструктор для создания экземпляра CartItemDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CartItemEmits, P>,
    ItemConstructor: typeof CartItem = CartItem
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
   * Renders the leading section (checkbox + thumbnail) for Cell's `#leading` slot.
   *
   * Рендерит левую область (чекбокс + миниатюру) для слота `#leading` в Cell.
   * @returns array of VNodes / массив VNode
   */
  readonly renderLeading = (): VNode[] => {
    if (this.slots?.leading) {
      const content = [this.slots.leading(this.item.slotData)]
      return SlotStaticInclude.hasContent(content) ? content as VNode[] : []
    }

    const children: VNode[] = []

    if (this.item.isSelectable()) {
      children.push(...this.renderCheckbox())
    }

    if (this.item.isMedia()) {
      children.push(...this.renderMedia())
    }

    return children
  }

  /**
   * Renders the selection checkbox control.
   *
   * Рендерит чекбокс выбора позиции.
   * @returns array of VNodes / массив VNode
   */
  readonly renderCheckbox = (): VNode[] => {
    return this.components?.render(
      'checkbox',
      mergeProps(
        this.item.getCheckboxBinds(),
        {
          class: this.classes?.value.checkbox
        }
      ),
      undefined,
      'checkbox'
    ) ?? []
  }

  /**
   * Renders the product thumbnail media container (optionally wrapped in a link).
   *
   * Рендерит контейнер миниатюры товара (опционально обёрнутый в ссылку).
   * @returns array of VNodes / массив VNode
   */
  readonly renderMedia = (): VNode[] => {
    const content: VNodeArrayChildren = this.slots?.media
      ? [this.slots.media(this.item.slotData)]
      : this.item.callInstanceArray('image', item => item.render())

    if (!SlotStaticInclude.hasContent(content)) {
      return []
    }

    const className: ConstrClass = [
      this.classes?.value.media,
      this.getSkeletonClasses()
    ]

    if (this.item.isLink()) {
      return [
        h(
          'a',
          mergeProps(
            this.getKeyClass('media'),
            this.item.i('eventClick').binds,
            {
              'class': className,
              'tabindex': -1,
              'aria-hidden': 'true'
            }
          ),
          content
        )
      ]
    }

    return [
      h(
        'div',
        {
          key: 'media',
          class: className
        },
        content
      )
    ]
  }

  /**
   * Renders the product title (with link when href or to is provided).
   *
   * Рендерит название товара (со ссылкой, если задан href или to).
   * @returns array of VNodes / массив VNode
   */
  readonly renderTitle = (): VNode[] => {
    const content: VNodeArrayChildren = this.slots?.title
      ? [this.slots.title(this.item.slotData)]
      : isFilledOrNumber(this.props.label) ? [this.props.label] : []

    if (!SlotStaticInclude.hasContent(content)) {
      return []
    }

    return [
      h(
        'span',
        {
          key: 'title',
          id: this.item.titleId,
          class: [this.classes?.value.title, this.getSkeletonClasses()]
        },
        this.item.isLink()
          ? [h('a', mergeProps(this.getKeyClass('link'), this.item.i('eventClick').binds), content)]
          : content
      )
    ]
  }

  /**
   * Renders the status/availability badge for Cell's `#caption` slot.
   *
   * Рендерит статус или бейдж наличия для слота `#caption` в Cell.
   * @returns array of VNodes / массив VNode
   */
  readonly renderStatus = (): VNode[] => {
    const statusText = this.item.getStatusText()
    const content: VNodeArrayChildren = this.slots?.status
      ? [this.slots.status(this.item.slotData)]
      : isFilled(statusText) ? [statusText] : []

    if (!SlotStaticInclude.hasContent(content)) {
      return []
    }

    return [
      h(
        'span',
        {
          key: 'status',
          class: [this.classes?.value.status, this.getSkeletonClasses()]
        },
        content
      )
    ]
  }

  /**
   * Renders the weight/meta and description line for Cell's `#description` slot.
   *
   * Рендерит метаданные (вес/вариант) и описание для слота `#description` в Cell.
   * @returns array of VNodes / массив VNode
   */
  readonly renderMeta = (): VNode[] => {
    if (this.slots?.meta) {
      const custom = [this.slots.meta(this.item.slotData)]

      return SlotStaticInclude.hasContent(custom)
        ? [h('span', { key: 'meta', class: [this.classes?.value.meta, this.getSkeletonClasses()] }, custom)]
        : []
    }

    const parts: string[] = []

    if (isFilled(this.props.meta)) {
      parts.push(this.props.meta)
    }

    if (isFilledOrNumber(this.props.description)) {
      parts.push(String(this.props.description))
    }

    if (parts.length === 0) {
      return []
    }

    return [
      h(
        'span',
        {
          key: 'meta',
          class: [this.classes?.value.meta, this.getSkeletonClasses()]
        },
        parts.join(' · ')
      )
    ]
  }

  /**
   * Renders the Price component or custom `#price` slot.
   *
   * Рендерит компонент Price или пользовательский слот `#price`.
   * @returns array of VNodes / массив VNode
   */
  readonly renderPrice = (): VNode[] => {
    if (this.slots?.price) {
      const content = [this.slots.price(this.item.slotData)]

      return SlotStaticInclude.hasContent(content)
        ? [h('div', this.getKeyClass('price'), content)]
        : []
    }

    return this.item.callInstanceArray('price', item => item.render(this.getPriceSlots()))
  }

  /**
   * Renders the interactive Quantity stepper or static read-only quantity readout.
   *
   * Рендерит интерактивный счётчик Quantity или статичное значение количества в режиме readonly.
   * @returns array of VNodes / массив VNode
   */
  readonly renderQuantity = (): VNode[] => {
    if (this.slots?.quantity) {
      const content = [this.slots.quantity(this.item.slotData)]

      return SlotStaticInclude.hasContent(content)
        ? [h('div', this.getKeyClass('quantity'), content)]
        : []
    }

    if (this.item.isQuantityInteractive()) {
      return this.components?.render(
        'quantity',
        mergeProps(
          this.item.getQuantityBinds(),
          {
            class: this.classes?.value.quantity
          }
        ),
        undefined,
        'quantity'
      ) ?? []
    }

    if (this.item.isQuantityStatic()) {
      return [
        h(
          'span',
          {
            key: 'quantityStatic',
            class: [this.classes?.value.quantityStatic, this.getSkeletonClasses()]
          },
          this.item.getQuantityStaticText()
        )
      ]
    }

    return []
  }

  /**
   * Renders the favorite and remove action buttons or custom `#actions` slot.
   *
   * Рендерит кнопки избранного и удаления либо пользовательский слот `#actions`.
   * @returns array of VNodes / массив VNode
   */
  readonly renderActions = (): VNode[] => {
    if (this.slots?.actions) {
      const content = [this.slots.actions(this.item.slotData)]

      return SlotStaticInclude.hasContent(content)
        ? [h('div', this.getKeyClass('actions'), content)]
        : []
    }

    const buttons: VNode[] = []

    if (this.item.isFavoriteShown()) {
      buttons.push(
        ...(this.components?.render(
          'button',
          mergeProps(
            this.item.getButtonFavoriteBinds(),
            this.props.buttonFavoriteAttrs ?? {},
            {
              class: this.classes?.value.favorite
            }
          ),
          undefined,
          'favorite'
        ) ?? [])
      )
    }

    if (this.item.isRemovable()) {
      buttons.push(
        ...(this.components?.render(
          'button',
          mergeProps(
            this.item.getButtonRemoveBinds(),
            this.props.buttonRemoveAttrs ?? {},
            {
              class: this.classes?.value.remove
            }
          ),
          undefined,
          'remove'
        ) ?? [])
      )
    }

    if (buttons.length === 0) {
      return []
    }

    return [
      h('div', this.getKeyClass('actions'), buttons)
    ]
  }

  /**
   * Renders the trailing section (price, quantity, actions, extra trailing slot) for Cell's `#trailing` slot.
   *
   * Рендерит правую область (цена, количество, действия, слот trailing) для слота `#trailing` в Cell.
   * @returns array of VNodes / массив VNode
   */
  readonly renderTrailing = (): VNode[] => {
    const children: VNode[] = [
      ...this.renderPrice(),
      ...this.renderQuantity(),
      ...this.renderActions()
    ]

    if (this.slots?.trailing) {
      const extra = [this.slots.trailing(this.item.slotData)]

      if (SlotStaticInclude.hasContent(extra)) {
        children.push(...(extra as VNode[]))
      }
    }

    return children
  }

  /**
   * Renders the bottom body content from `#body` and `#default` slots.
   *
   * Рендерит нижнюю область из слотов `#body` и `#default`.
   * @returns array of VNodes / массив VNode
   */
  readonly renderBody = (): VNode[] => {
    const children: VNodeArrayChildren = []

    if (this.slots?.body) {
      children.push(this.slots.body(this.item.slotData))
    }

    if (this.slots?.default) {
      children.push(this.slots.default(this.item.slotData))
    }

    if (!SlotStaticInclude.hasContent(children)) {
      return []
    }

    return [
      h('div', this.getKeyClass('body'), children)
    ]
  }

  /**
   * Collects price sub-slots forwarded to the embedded Price component.
   *
   * Собирает подслоты цены для передачи во встроенный компонент Price.
   * @returns slot map for Price / карта слотов для Price
   */
  protected getPriceSlots(): Record<string, NonNullable<CartItemSlots[keyof CartItemSlots]>> {
    const mapping: Record<string, keyof CartItemSlots> = {
      prefix: 'pricePrefix',
      value: 'priceValue',
      old: 'priceOld',
      discount: 'priceDiscount',
      suffix: 'priceSuffix'
    }
    const result: Record<string, NonNullable<CartItemSlots[keyof CartItemSlots]>> = {}

    Object.entries(mapping).forEach(([child, parent]) => {
      const slot = this.slots?.[parent]

      if (slot) {
        result[child] = slot
      }
    })

    return result
  }

  /**
   * Skeleton classes applied to text elements when loading.
   *
   * Классы скелетона для текстовых элементов при загрузке.
   * @returns skeleton class object / объект классов скелетона
   */
  protected getSkeletonClasses(): ConstrClassObject {
    return this.item.callInstance('skeleton', item => item.classes, {})
  }

  /**
   * Builds the slots passed into the embedded Cell component.
   *
   * Формирует слоты, передаваемые во встроенный компонент Cell.
   * @returns Cell slots object / объект слотов Cell
   */
  protected buildCellSlots(): RawSlots {
    const cellSlots: RawSlots = {}

    if (this.item.isLeading()) {
      cellSlots.leading = () => this.renderLeading()
    }

    const title = this.renderTitle()
    if (title.length > 0) {
      cellSlots.default = () => title
    }

    const status = this.renderStatus()
    if (status.length > 0) {
      cellSlots.caption = () => status
    }

    const meta = this.renderMeta()
    if (meta.length > 0) {
      cellSlots.description = () => meta
    }

    if (this.item.isTrailing()) {
      cellSlots.trailing = () => this.renderTrailing()
    }

    const body = this.renderBody()
    if (body.length > 0) {
      cellSlots.body = () => body
    }

    return cellSlots
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    const event = this.item.i('event')

    return {
      focusQuantity: () => event.focusQuantity(),
      remove: () => event.onRemove(),
      toggleFavorite: () => event.onFavorite(),
      toggleSelected: () => event.toggleSelected()
    } as EXPOSE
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
        cell: this.naming.getSubClass('cell'),
        checkbox: this.naming.getSubClass('checkbox'),
        media: this.naming.getSubClass('media'),
        image: this.naming.getSubClass('image'),
        title: this.naming.getSubClass('title'),
        link: this.naming.getSubClass('link'),
        meta: this.naming.getSubClass('meta'),
        status: this.naming.getSubClass('status'),
        price: this.naming.getSubClass('price'),
        quantity: this.naming.getSubClass('quantity'),
        quantityStatic: this.naming.getSubClass('quantityStatic'),
        actions: this.naming.getSubClass('actions'),
        favorite: this.naming.getSubClass('favorite'),
        remove: this.naming.getSubClass('remove'),
        body: this.naming.getSubClass('body')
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
    const children: VNode[] = this.components?.is('cell')
      ? (this.components.render(
          'cell',
          mergeProps(
            this.item.getCellBinds(),
            {
              class: this.classes?.value.cell
            }
          ),
          this.buildCellSlots(),
          'cell'
        ) ?? [])
      : [
          ...this.renderLeading(),
          ...this.renderTitle(),
          ...this.renderStatus(),
          ...this.renderMeta(),
          ...this.renderTrailing(),
          ...this.renderBody()
        ]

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
      children
    )
  }
}
