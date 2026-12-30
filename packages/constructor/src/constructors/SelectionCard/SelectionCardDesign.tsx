import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilledOrNumber,
  isObjectNotArray
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { SelectionCard } from './SelectionCard'

import type { SelectionCardPropsBasic } from './props'
import type {
  SelectionCardClasses,
  SelectionCardComponents,
  SelectionCardEmits,
  SelectionCardExpose,
  SelectionCardSlots
} from './types'

/**
 * SelectionCardDesign rendering class for interactive radio/checkbox selection cards.
 *
 * Класс рендеринга SelectionCardDesign для интерактивных карточек выбора.
 */
export class SelectionCardDesign<
  COMP extends SelectionCardComponents,
  EXPOSE extends SelectionCardExpose,
  CLASSES extends SelectionCardClasses,
  P extends SelectionCardPropsBasic
> extends DesignConstructorAbstract<
    HTMLLabelElement,
    COMP,
    SelectionCardEmits,
    EXPOSE,
    SelectionCardSlots,
    CLASSES,
    P
  > {
  /** SelectionCard logic orchestrator / Оркестратор логики SelectionCard */
  protected readonly item: SelectionCard

  /**
   * Constructor for SelectionCardDesign.
   *
   * Конструктор для SelectionCardDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor selection card logic class / класс логики SelectionCard
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, SelectionCardEmits, P>,
    ItemConstructor: typeof SelectionCard = SelectionCard
  ) {
    super(name, props, options)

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
   * Renders the optional header badge.
   *
   * Рендерит опциональный бейдж в заголовке.
   * @returns array of VNodes / массив VNode
   */
  readonly renderBadge = (): VNode[] => {
    if (this.slots?.badge) {
      return [
        h('span', this.getKeyClass('badge'), [this.slots.badge(this.item.slotData)])
      ]
    }

    const badge = this.props.badge

    if (!isFilledOrNumber(badge)) {
      return []
    }

    if (this.components?.is('badge')) {
      const badgeProps = isObjectNotArray(badge)
        ? badge
        : { label: badge }

      return this.components.render(
        'badge',
        mergeProps(
          this.props.isSkeleton !== undefined ? { isSkeleton: this.props.isSkeleton } : {},
          badgeProps,
          this.props.badgeAttrs ?? {},
          {
            class: this.classes?.value.badge
          }
        ),
        undefined,
        'badge'
      )
    }

    const badgeClasses = [
      this.classes?.value.badge,
      this.item.getSkeletonClass('classBackground')
    ]

    if (isObjectNotArray(badge)) {
      const badgeLabel = badge.label

      if (!isFilledOrNumber(badgeLabel)) {
        return []
      }

      return [
        h('span', { key: 'badge', class: badgeClasses }, String(badgeLabel))
      ]
    }

    return [
      h('span', { key: 'badge', class: badgeClasses }, String(badge))
    ]
  }

  /**
   * Renders the main card content area.
   *
   * Рендерит основную область содержимого карточки.
   * @returns array of VNodes / массив VNode
   */
  readonly renderContent = (): VNode[] => {
    const slotData = this.item.slotData
    const headerChildren: VNodeArrayChildren = []
    const skeletonText = this.item.getSkeletonClass('classText')
    const skeletonTextVariant = this.item.getSkeletonClass('classTextVariant')

    const labelId = this.props.labelId?.trim()
    const labelProps = {
      key: 'label',
      class: [this.classes?.value.label, skeletonText],
      ...(labelId ? { id: labelId } : {})
    }

    if (this.slots?.label) {
      headerChildren.push(h('span', labelProps, [this.slots.label(slotData)]))
    } else if (isFilledOrNumber(this.props.label)) {
      headerChildren.push(h('span', labelProps, String(this.props.label)))
    }

    headerChildren.push(...this.renderBadge())

    const metaProps = {
      key: 'meta',
      class: [this.classes?.value.meta, skeletonText]
    }

    if (this.slots?.meta) {
      headerChildren.push(h('span', metaProps, [this.slots.meta(slotData)]))
    } else if (isFilledOrNumber(this.props.meta)) {
      headerChildren.push(h('span', metaProps, String(this.props.meta)))
    }

    const contentChildren: VNodeArrayChildren = []

    if (headerChildren.length > 0) {
      contentChildren.push(h('span', this.getKeyClass('header'), headerChildren))
    }

    const descriptionId = this.props.descriptionId?.trim()
    const descriptionProps = {
      key: 'description',
      class: [this.classes?.value.description, skeletonTextVariant],
      ...(descriptionId ? { id: descriptionId } : {})
    }

    if (this.slots?.description) {
      contentChildren.push(h('span', descriptionProps, [this.slots.description(slotData)]))
    } else if (isFilledOrNumber(this.props.description)) {
      contentChildren.push(h('span', descriptionProps, String(this.props.description)))
    }

    const captionProps = {
      key: 'caption',
      class: [this.classes?.value.caption, skeletonTextVariant]
    }

    if (this.slots?.caption) {
      contentChildren.push(h('span', captionProps, [this.slots.caption(slotData)]))
    } else if (isFilledOrNumber(this.props.caption)) {
      contentChildren.push(h('span', captionProps, String(this.props.caption)))
    }

    if (this.slots?.footer) {
      contentChildren.push(h('span', this.getKeyClass('footer'), [this.slots.footer(slotData)]))
    }

    if (this.slots?.default) {
      contentChildren.push(this.slots.default(slotData))
    }

    if (contentChildren.length === 0) {
      return []
    }

    return [
      h('span', this.getKeyClass('content'), contentChildren)
    ]
  }

  /**
   * Renders the visual radio/checkbox indicator when visible.
   *
   * Рендерит визуальный индикатор радио/чекбокса.
   * @returns array of VNodes / массив VNode
   */
  readonly renderIndicator = (): VNode[] => {
    if (this.props.indicatorHide) {
      return []
    }

    return [
      h('span', {
        key: 'indicator',
        class: [this.classes?.value.indicator, this.item.getSkeletonClass('classBackground')],
        ...AriaStaticInclude.hidden()
      })
    ]
  }

  /**
   * Renders optional leading icon, image, or slot content.
   *
   * Рендерит опциональную левую иконку, изображение или слот.
   * @returns array of VNodes / массив VNode
   */
  readonly renderLeading = (): VNode[] => {
    if (this.slots?.leading) {
      return [
        h('span', this.getKeyClass('leading'), [this.slots.leading(this.item.slotData)])
      ]
    }

    const imageNodes = this.item.callInstanceArray('image', item => item.render())

    if (imageNodes.length > 0) {
      return [
        h('span', this.getKeyClass('leading'), [
          h('span', {
            key: 'image',
            class: [this.classes?.value.image, this.item.getSkeletonClass('classBackground')]
          }, imageNodes)
        ])
      ]
    }

    const iconNodes = this.item.callInstanceArray('icon', item => item.renderIcon())

    if (iconNodes.length > 0) {
      return [
        h('span', this.getKeyClass('leading'), [
          h('span', {
            key: 'icon',
            class: [this.classes?.value.icon, this.item.getSkeletonClass('classBackground')],
            ...AriaStaticInclude.hidden()
          }, iconNodes)
        ])
      ]
    }

    return []
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns class object / объект классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        input: this.naming.getSubClass('input'),
        indicator: this.naming.getSubClass('indicator'),
        leading: this.naming.getSubClass('leading'),
        image: this.naming.getSubClass('image'),
        icon: this.naming.getSubClass('icon'),
        content: this.naming.getSubClass('content'),
        header: this.naming.getSubClass('header'),
        label: this.naming.getSubClass('label'),
        badge: this.naming.getSubClass('badge'),
        meta: this.naming.getSubClass('meta'),
        description: this.naming.getSubClass('description'),
        caption: this.naming.getSubClass('caption'),
        footer: this.naming.getSubClass('footer')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of exposed properties and methods.
   *
   * Инициализация экспортируемых свойств и методов.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {
      isSelected: () => this.item.i('state').isSelected(),
      toggle: () => this.item.i('state').toggle(),
      focus: () => this.item.focus()
    } as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered VNode / отрендеренный VNode
   */
  protected initRender(): VNode {
    const children: VNodeArrayChildren = [
      h('input', mergeProps(this.getKeyClass('input'), this.item.getInputBinds())),
      ...this.renderIndicator(),
      ...this.renderLeading(),
      ...this.renderContent()
    ]

    return h(
      'label',
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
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
