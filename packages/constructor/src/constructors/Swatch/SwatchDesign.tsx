import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  getBind,
  isFilled
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { Swatch } from './Swatch'

import type { SwatchItem } from './basicTypes'
import type { SwatchPropsBasic } from './props'
import type {
  SwatchClasses,
  SwatchComponents,
  SwatchEmits,
  SwatchExpose,
  SwatchSlots
} from './types'

/**
 * SwatchDesign rendering class for product variant swatches and size pills.
 *
 * Класс рендеринга SwatchDesign для выбора цвета, текстур, размеров и фасовки.
 */
export class SwatchDesign<
  COMP extends SwatchComponents,
  EXPOSE extends SwatchExpose,
  CLASSES extends SwatchClasses,
  P extends SwatchPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    SwatchEmits,
    EXPOSE,
    SwatchSlots,
    CLASSES,
    P
  > {
  /** Swatch logic orchestrator / Оркестратор логики Swatch */
  protected readonly item: Swatch

  /**
   * Constructor for SwatchDesign.
   *
   * Конструктор для SwatchDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor swatch logic class / класс логики Swatch
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, SwatchEmits, P>,
    ItemConstructor: typeof Swatch = Swatch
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
   * Renders the optional header with label and currently selected value name.
   *
   * Рендерит опциональный заголовок с названием группы и текущим выбором.
   * @returns array of VNodes / массив VNode
   */
  readonly renderHeader = (): VNode[] => {
    const labelNodes = this.item.callInstanceArray('label', item => item.render())
    const selectedLabel = this.props.selectedLabelShow
      ? this.item.i('state').getSelectedLabel()
      : ''
    const hasSelectedLabel = selectedLabel.trim().length > 0

    if (labelNodes.length === 0 && !hasSelectedLabel) {
      return []
    }

    return [
      h('div', this.getKeyClass('header'), [
        ...labelNodes,
        ...(hasSelectedLabel
          ? [h('span', {
              key: 'selectedLabel',
              class: [this.classes?.value.selectedLabel, this.item.getSkeletonClass('classTextVariant')]
            }, selectedLabel)]
          : [])
      ])
    ]
  }

  /**
   * Renders a single swatch button option.
   *
   * Рендерит одну кнопку варианта выбора.
   * @param entry swatch item / элемент варианта
   * @param index item index / индекс варианта
   * @returns button VNode / VNode кнопки
   */
  readonly renderItem = (entry: SwatchItem, index: number): VNode => {
    const slotData = this.item.getSlotData(entry, index)
    const buttonClasses = [
      this.classes?.value.item,
      this.item.getItemClasses(entry),
      this.item.getSkeletonClass('classBackground')
    ]
    const buttonProps = mergeProps(
      {
        key: entry.value,
        class: buttonClasses,
        style: this.item.getItemStyles(entry)
      },
      this.item.getItemBinds(entry, index)
    )

    if (this.slots?.item) {
      return h('button', buttonProps, [this.slots.item(slotData)])
    }

    const isVisual = this.item.isVisualSwatch(entry)
    const innerChildren: VNodeArrayChildren = []

    if (isVisual) {
      const swatchChildren: VNodeArrayChildren = []

      if (Swatch.sanitizeColor(entry.colorSecondary)) {
        swatchChildren.push(
          h('span', {
            class: this.classes?.value.swatchSecondary,
            ...AriaStaticInclude.hidden()
          })
        )
      }

      if (isFilled(entry.image)) {
        swatchChildren.push(
          ...(this.components?.render(
            'image',
            mergeProps(
              this.props.imageAttrs ?? {},
              {
                value: entry.image,
                class: this.classes?.value.image,
                alt: ''
              }
            )
          ) ?? [])
        )
      }

      if (slotData.selected && isFilled(this.props.iconCheck)) {
        const checkNodes = this.components?.render(
          'icon',
          mergeProps(
            this.props.iconAttrs ?? {},
            getBind(this.props.iconCheck, 'icon')
          )
        ) ?? []

        if (checkNodes.length > 0) {
          swatchChildren.push(
            h(
              'span',
              {
                class: this.classes?.value.check,
                ...AriaStaticInclude.hidden()
              },
              checkNodes
            )
          )
        }
      }

      innerChildren.push(
        h('span', { class: this.classes?.value.swatch }, swatchChildren)
      )
    } else {
      innerChildren.push(
        h('span', { class: this.classes?.value.text }, [
          entry.label,
          ...(entry.caption?.trim()
            ? [h('span', { class: this.classes?.value.caption }, entry.caption)]
            : [])
        ])
      )
    }

    if (entry.outOfStock) {
      innerChildren.push(
        h('span', {
          class: this.classes?.value.strike,
          ...AriaStaticInclude.hidden()
        })
      )
    }

    return h('button', buttonProps, innerChildren)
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
        header: this.naming.getSubClass('header'),
        label: this.naming.getSubClass('label'),
        selectedLabel: this.naming.getSubClass('selectedLabel'),
        list: this.naming.getSubClass('list'),
        item: this.naming.getSubClass('item'),
        swatch: this.naming.getSubClass('swatch'),
        swatchSecondary: this.naming.getSubClass('swatchSecondary'),
        image: this.naming.getSubClass('image'),
        text: this.naming.getSubClass('text'),
        check: this.naming.getSubClass('check'),
        strike: this.naming.getSubClass('strike'),
        caption: this.naming.getSubClass('caption')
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
      getValue: () => this.item.i('state').getValue(),
      select: (value: string | number) => this.item.i('state').select(value),
      clear: () => this.item.i('state').clear()
    } as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered VNode / отрендеренный VNode
   */
  protected initRender(): VNode {
    const items = this.item.i('state').getItems()
    const children: VNode[] = [
      ...this.renderHeader(),
      h(
        'div',
        mergeProps(
          this.getKeyClass('list'),
          this.item.ariaList
        ),
        items.map((entry, index) => this.renderItem(entry, index))
      )
    ]

    this.initSlot('default', children)

    return h(
      'div',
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
