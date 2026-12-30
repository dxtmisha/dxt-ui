import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilledOrNumber,
  isFunction
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { Result } from './Result'

import type { ResultPropsBasic } from './props'
import type {
  ResultClasses,
  ResultComponents,
  ResultEmits,
  ResultExpose,
  ResultSlots
} from './types'

/**
 * ResultDesign rendering class for semantic status and outcome views.
 *
 * Класс рендеринга ResultDesign для семантических экранов результата.
 */
export class ResultDesign<
  COMP extends ResultComponents,
  EXPOSE extends ResultExpose,
  CLASSES extends ResultClasses,
  P extends ResultPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ResultEmits,
    EXPOSE,
    ResultSlots,
    CLASSES,
    P
  > {
  /** Result logic orchestrator / Оркестратор логики Result */
  protected readonly item: Result

  /**
   * Constructor for ResultDesign.
   *
   * Конструктор для ResultDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor result logic class / класс логики Result
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ResultEmits, P>,
    ItemConstructor: typeof Result = Result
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
   * Renders the actions block from slot or ActionsInclude.
   *
   * Рендерит блок действий из слота или ActionsInclude.
   * @returns array of VNodes / массив VNode
   */
  readonly renderActions = (): VNode[] => {
    if (isFunction(this.slots?.actions)) {
      return [
        h('div', this.getKeyClass('actions'), this.initSlot('actions'))
      ]
    }

    return this.item.callInstanceArray('actions', item => item.render())
  }

  /**
   * Renders the extra summary slot rendered below description.
   *
   * Рендерит дополнительный слот под описанием.
   * @returns array of VNodes / массив VNode
   */
  readonly renderExtra = (): VNode[] => {
    if (!isFunction(this.slots?.default)) {
      return []
    }

    return [
      h('div', this.getKeyClass('extra'), this.initSlot('default'))
    ]
  }

  /**
   * Renders the header containing label and optional subtitle.
   *
   * Рендерит заголовок с основной меткой и опциональным подзаголовком.
   * @returns array of VNodes / массив VNode
   */
  readonly renderHeader = (): VNode[] => {
    const children: VNodeArrayChildren = [
      ...this.item.callInstanceArray('label', item => item.render())
    ]

    const hasSubtitleSlot = isFunction(this.slots?.subtitle)

    if (hasSubtitleSlot || isFilledOrNumber(this.props.subtitle)) {
      const subtitleClass = [
        this.classes?.value.subtitle,
        this.item.getSkeletonClass('classTextVariant')
      ]

      children.push(
        h(
          'div',
          { key: 'subtitle', class: subtitleClass },
          hasSubtitleSlot ? this.initSlot('subtitle') : String(this.props.subtitle)
        )
      )
    }

    if (children.length === 0) {
      return []
    }

    return [
      h('div', this.getKeyClass('header'), children)
    ]
  }

  /**
   * Renders the media section (image slot, ImageInclude, icon slot, or status Icon).
   *
   * Рендерит медиа-секцию (слот изображения, ImageInclude, слот иконки или иконку статуса).
   * @returns array of VNodes / массив VNode
   */
  readonly renderMedia = (): VNode[] => {
    const children: VNodeArrayChildren = []

    if (isFunction(this.slots?.image)) {
      children.push(
        h(
          'div',
          {
            key: 'image',
            class: [this.classes?.value.image, this.item.getSkeletonClass('classBackground')]
          },
          this.initSlot('image')
        )
      )
    } else if (this.item.hasImage()) {
      const imageNodes = this.item.callInstanceArray('image', item => item.render())

      if (imageNodes.length > 0) {
        children.push(
          h(
            'div',
            {
              key: 'image',
              class: [this.classes?.value.image, this.item.getSkeletonClass('classBackground')]
            },
            imageNodes
          )
        )
      }
    } else if (isFunction(this.slots?.icon)) {
      children.push(
        h('div', {
          key: 'icon',
          class: [this.classes?.value.icon, this.item.getSkeletonClass('classBackground')],
          ...AriaStaticInclude.hidden()
        }, this.initSlot('icon'))
      )
    } else {
      const iconNodes = this.item.callInstanceArray('icon', item => item.renderIcon())

      if (iconNodes.length > 0) {
        const isDynamic = this.item.callInstanceBoolean('icon', item => Boolean(item.iconBind.dynamic))

        return [
          h('div', {
            ...this.getKeyClass('media'),
            ...(isDynamic ? {} : AriaStaticInclude.hidden())
          }, iconNodes)
        ]
      }
    }

    if (children.length === 0) {
      return []
    }

    return [
      h('div', this.getKeyClass('media'), children)
    ]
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
        media: this.naming.getSubClass('media'),
        icon: this.naming.getSubClass('icon'),
        image: this.naming.getSubClass('image'),
        header: this.naming.getSubClass('header'),
        label: this.naming.getSubClass('label'),
        subtitle: this.naming.getSubClass('subtitle'),
        description: this.naming.getSubClass('description'),
        extra: this.naming.getSubClass('extra'),
        actions: this.naming.getSubClass('actions')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of exposed properties.
   *
   * Инициализация экспортируемых свойств.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered VNode / отрендеренный VNode
   */
  protected initRender(): VNode {
    const children: VNodeArrayChildren = [
      ...this.renderMedia(),
      ...this.renderHeader(),
      ...this.item.callInstanceArray('description', item => item.render()),
      ...this.renderExtra(),
      ...this.renderActions()
    ]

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
