import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFunction
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { Tag } from './Tag'

import type { TagProps } from './props'
import type {
  TagClasses,
  TagComponents,
  TagEmits,
  TagExpose,
  TagSlots
} from './types'

/**
 * TagDesign rendering class for static promo and status tags.
 *
 * Класс рендеринга TagDesign для статусных и промо-меток.
 */
export class TagDesign<
  COMP extends TagComponents,
  EXPOSE extends TagExpose,
  CLASSES extends TagClasses,
  P extends TagProps
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    TagEmits,
    EXPOSE,
    TagSlots,
    CLASSES,
    P
  > {
  /** Tag logic orchestrator / Оркестратор логики Tag */
  protected readonly item: Tag

  /**
   * Constructor for TagDesign.
   *
   * Конструктор для TagDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor tag logic class / класс логики Tag
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, TagEmits, P>,
    ItemConstructor: typeof Tag = Tag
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
   * Renders the optional close button.
   *
   * Рендерит опциональную кнопку закрытия.
   * @returns array of VNodes / массив VNode
   */
  readonly renderClose = (): VNode[] => {
    if (!this.props.closable) {
      return []
    }

    if (isFunction(this.slots?.close)) {
      return [
        h(
          'span',
          this.getKeyClass('close'),
          this.initSlot('close', undefined, { close: this.item.onClose })
        )
      ]
    }

    return [
      h(
        'button',
        mergeProps(
          this.getKeyClass('close'),
          this.item.getCloseBinds()
        ),
        this.item.callInstanceArray('iconClose', item => item.renderIcon())
      )
    ]
  }

  /**
   * Renders the optional icon slot or Icon component.
   *
   * Рендерит опциональный слот иконки или компонент Icon.
   * @returns array of VNodes / массив VNode
   */
  readonly renderIcon = (): VNode[] => {
    if (isFunction(this.slots?.icon)) {
      return [h('span', this.getKeyClass('icon'), this.initSlot('icon'))]
    }

    return this.item.callInstanceArray('icon', item => item.renderIcon())
  }

  /**
   * Renders the decorative dot indicator when `dot` is enabled.
   *
   * Рендерит декоративную точку-индикатор при включённом `dot`.
   * @returns array of VNodes / массив VNode
   */
  readonly renderIndicator = (): VNode[] => {
    if (!this.props.dot) {
      return []
    }

    return [
      h('span', {
        ...this.getKeyClass('indicator'),
        ...AriaStaticInclude.hidden()
      })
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
        indicator: this.naming.getSubClass('indicator'),
        icon: this.naming.getSubClass('icon'),
        label: this.naming.getSubClass('label'),
        close: this.naming.getSubClass('close')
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
    const children: VNode[] = [
      ...this.renderIndicator(),
      ...this.renderIcon(),
      ...this.item.callInstanceArray('label', item => item.render()),
      ...this.renderClose()
    ]

    return h(
      this.item.tag,
      mergeProps(
        this.item.binds,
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
