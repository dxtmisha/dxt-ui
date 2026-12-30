import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilled
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { Quantity } from './Quantity'

import type { QuantityPropsBasic } from './props'
import type {
  QuantityClasses,
  QuantityComponents,
  QuantityEmits,
  QuantityExpose,
  QuantitySlots
} from './types'

/**
 * QuantityDesign rendering and composition class.
 *
 * Класс рендеринга и композиции QuantityDesign.
 */
export class QuantityDesign<
  COMP extends QuantityComponents,
  EXPOSE extends QuantityExpose,
  CLASSES extends QuantityClasses,
  P extends QuantityPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    QuantityEmits,
    EXPOSE,
    QuantitySlots,
    CLASSES,
    P
  > {
  /** Quantity logic constructor / Логический конструктор Quantity */
  protected readonly item: Quantity

  /**
   * Constructor for creating a QuantityDesign instance.
   *
   * Конструктор для создания экземпляра QuantityDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, QuantityEmits, P>,
    ItemConstructor: typeof Quantity = Quantity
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
   * Renders the collapsed add-to-cart button or custom `add` slot.
   *
   * Рендерит свёрнутую кнопку добавления в корзину или пользовательский слот `add`.
   * @returns array of VNodes / массив VNode
   */
  readonly renderAdd = (): VNode[] => {
    if (this.slots?.add) {
      return [
        h('div', this.getKeyClass('add'), [this.slots.add(this.item.slotData)])
      ]
    }

    return this.components?.render(
      'button',
      mergeProps(
        this.item.getButtonAddBinds(),
        this.props.buttonAddAttrs ?? {},
        {
          class: this.classes?.value.add
        }
      ),
      undefined,
      'add'
    ) ?? []
  }

  /**
   * Renders a prefix or suffix sub-element when content or slot is present.
   *
   * Рендерит подэлемент префикса или суффикса при наличии текста или слота.
   * @param name sub-element and slot name / имя подэлемента и слота
   * @param content default text content / текст по умолчанию
   * @returns array of VNodes / массив VNode
   */
  readonly renderAffix = (
    name: 'prefix' | 'suffix',
    content?: string
  ): VNode[] => {
    const slot = this.slots?.[name]
    const children: VNodeArrayChildren = slot
      ? [slot(this.item.slotData)]
      : isFilled(content) ? [content] : []

    if (SlotStaticInclude.hasContent(children)) {
      return [h('span', this.getKeyClass(name), children)]
    }

    return []
  }

  /**
   * Renders the decrement or remove button (or custom `decrement` slot).
   *
   * Рендерит кнопку уменьшения или удаления (либо пользовательский слот `decrement`).
   * @returns array of VNodes / массив VNode
   */
  readonly renderDecrement = (): VNode[] => {
    const isRemove = this.item.i('state').isAtRemoveThreshold()
    const classes = [
      this.classes?.value.decrement,
      { [this.naming.getStatusClass('remove')]: isRemove }
    ]

    if (this.slots?.decrement) {
      return [
        h('div', { key: 'decrement', class: classes }, [this.slots.decrement(this.item.slotData)])
      ]
    }

    return this.components?.render(
      'button',
      mergeProps(
        this.item.getButtonDecrementBinds(),
        this.props.buttonDecrementAttrs ?? {},
        {
          class: classes
        }
      ),
      undefined,
      'decrement'
    ) ?? []
  }

  /**
   * Renders the increment button or custom `increment` slot.
   *
   * Рендерит кнопку увеличения или пользовательский слот `increment`.
   * @returns array of VNodes / массив VNode
   */
  readonly renderIncrement = (): VNode[] => {
    if (this.slots?.increment) {
      return [
        h('div', this.getKeyClass('increment'), [this.slots.increment(this.item.slotData)])
      ]
    }

    return this.components?.render(
      'button',
      mergeProps(
        this.item.getButtonIncrementBinds(),
        this.props.buttonIncrementAttrs ?? {},
        {
          class: this.classes?.value.increment
        }
      ),
      undefined,
      'increment'
    ) ?? []
  }

  /**
   * Renders the embedded Mask component for editable mode.
   *
   * Рендерит встроенный компонент Mask для редактируемого режима.
   * @returns array of VNodes / массив VNode
   */
  readonly renderMask = (): VNode[] => {
    const maskBinds = this.item.getMaskBinds()
    const mergedBinds = mergeProps(
      maskBinds,
      this.props.maskAttrs ?? {},
      {
        class: this.classes?.value.mask
      }
    )

    if (this.props.maskAttrs?.inputAttrs) {
      mergedBinds.inputAttrs = mergeProps(
        maskBinds.inputAttrs ?? {},
        this.props.maskAttrs.inputAttrs
      )
    }

    return this.components?.render(
      'mask',
      mergedBinds,
      undefined,
      'mask'
    ) ?? []
  }

  /**
   * Renders the central value container (formatted text or editable mask/input).
   *
   * Рендерит центральную область значения (отформатированный текст или поле ручного ввода).
   * @returns value container VNode / VNode контейнера значения
   */
  readonly renderValue = (): VNode => {
    const children: VNodeArrayChildren = [
      ...this.renderAffix('prefix', this.props.prefix)
    ]

    if (this.props.editable) {
      if (this.components?.is('mask')) {
        children.push(...this.renderMask())
      } else {
        children.push(
          h(
            'input',
            mergeProps(
              this.item.getInputBinds(),
              this.props.inputAttrs ?? {},
              {
                key: 'input',
                class: this.classes?.value.input
              }
            )
          )
        )
      }
    } else if (this.slots?.value) {
      children.push(this.slots.value(this.item.slotData))
    } else {
      const formatted = this.item.callInstance('formattedNumber', item => item.render(), [])

      if (formatted && formatted.length > 0) {
        children.push(...formatted)
      } else {
        children.push(String(this.item.i('state').getValue()))
      }
    }

    children.push(...this.renderAffix('suffix', this.props.suffix))

    return h(
      this.props.editable ? 'label' : 'span',
      mergeProps(
        this.getKeyClass('value'),
        {
          class: this.item.valueClasses
        },
        this.props.editable ? {} : this.item.ariaValue
      ),
      children
    )
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return {
      getValue: () => this.item.i('state').getValue(),
      setValue: (value: number) => this.item.i('state').setValue(value),
      add: () => this.item.i('state').add(),
      increment: () => this.item.i('state').increment(),
      decrement: () => this.item.i('state').decrement(),
      remove: () => this.item.i('state').remove(),
      focus: () => this.item.i('event').focus()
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
        add: this.naming.getSubClass('add'),
        decrement: this.naming.getSubClass('decrement'),
        value: this.naming.getSubClass('value'),
        prefix: this.naming.getSubClass('prefix'),
        input: this.naming.getSubClass('input'),
        mask: this.naming.getSubClass('mask'),
        suffix: this.naming.getSubClass('suffix'),
        increment: this.naming.getSubClass('increment')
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
    const children: VNode[] = this.item.i('state').isCollapsed()
      ? this.renderAdd()
      : [
          ...this.renderDecrement(),
          this.renderValue(),
          ...this.renderIncrement()
        ]

    this.initSlot('default', children, this.item.slotData)

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.aria,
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
