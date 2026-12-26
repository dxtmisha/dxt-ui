import { h, mergeProps, type Ref, type VNode, type VNodeChild } from 'vue'
import {
  type ConstrInstance,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFilled,
  type ListNames
} from '@dxtmisha/functional'

import type { ButtonInclude } from '../Button'
import type { ChipInclude } from '../Chip'
import type { SelectAbstractConstructors } from '../Select/SelectAbstract'
import type { MenuControlItem } from '../Menu'
import type { FieldElementInput } from '../../types/fieldTypes'
import type { MenuButtonPropsBasic } from './props'
import type {
  MenuButtonClasses,
  MenuButtonComponents,
  MenuButtonEmits,
  MenuButtonExpose,
  MenuButtonSlots
} from './types'

/**
 * Renders the menu, its trigger content and the hidden form input.
 *
 * Рендерит меню, содержимое элемента управления и скрытое поле формы.
 */
export abstract class MenuTriggerDesignAbstract<
  COMP extends MenuButtonComponents,
  EXPOSE extends MenuButtonExpose,
  CLASSES extends MenuButtonClasses,
  P extends MenuButtonPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MenuButtonEmits,
    EXPOSE,
    MenuButtonSlots,
    CLASSES,
    P
  > {
  /** Shared lazy dependencies / Общие ленивые зависимости */
  protected abstract readonly item: {
    readonly triggerElement: Ref<FieldElementInput>
    i<K extends keyof SelectAbstractConstructors & string>(name: K): ConstrInstance<SelectAbstractConstructors, K>
  }

  /** Trigger component / Компонент управления меню */
  protected abstract get trigger(): ButtonInclude | ChipInclude

  /**
   * Renders the trigger component using menu control bindings and formatted label content.
   *
   * Рендерит элемент управления меню, используя привязки управления меню и форматированное содержимое метки.
   * @param props menu control item properties / свойства элемента управления меню
   * @returns rendered trigger VNodes / отрендеренные VNode элемента управления
   */
  readonly renderControl = (props: MenuControlItem): VNode[] => {
    const event = this.item.i('event')

    return this.trigger.render(
      {
        default: () => this.slots?.default
          ? this.initSlot('default', undefined, props)
          : this.renderControlLabel(props.selectedNames?.value)
      },
      mergeProps(
        props.binds,
        {
          ref: this.item.triggerElement,
          iconTurn: props.open.value,
          onFocus: event.onFocus,
          onBlur: event.onBlur
        }
      ),
      () => true
    )
  }

  /**
   * Formats and renders the inner contents of the trigger, handling labels, separators, and selected values.
   *
   * Форматирует и рендерит внутреннее содержимое элемента управления, обрабатывая метки, разделители и выбранные значения.
   * @param selectedNames list of selected option labels / список меток выбранных опций
   * @returns array of rendered label nodes / массив отрендеренных узлов метки
   */
  readonly renderControlLabel = (selectedNames?: ListNames): VNodeChild[] => {
    const children: VNodeChild[] = []
    const hasLabel = this.props.label === 0 || isFilled(this.props.label, true)
    const hasValue = Boolean(
      selectedNames
      && selectedNames.length > 0
      && !(this.props.hideValueIcon && isFilled(this.props.icon))
    )

    if (
      hasLabel
      && (
        !hasValue
        || !this.props.hideLabelValue
      )
    ) {
      if (hasValue) {
        children.push(
          h('span', this.getKeyClass('label'), this.props.label)
        )

        if (this.props.labelSeparator !== undefined && this.props.labelSeparator !== '') {
          children.push(
            h('span', this.getKeyClass('separator'), this.props.labelSeparator)
          )
        }
      } else {
        children.push(
          this.props.label
        )
      }
    }

    if (hasValue && selectedNames) {
      children.push(
        h(
          'span',
          this.getKeyClass('selected'),
          selectedNames.join(', ')
        )
      )
    }

    return children
  }

  /**
   * Renders the hidden input element used to carry the form value.
   *
   * Рендерит скрытый элемент ввода, используемый для передачи значения формы.
   * @returns hidden input VNode / VNode скрытого элемента ввода
   */
  readonly renderInput = (): VNode => {
    return h(
      'input',
      {
        ref: this.element,
        disabled: this.props.disabled || undefined,
        form: this.props.form,
        name: this.props.name,
        value: this.item.i('value').get(),
        type: 'hidden'
      }
    )
  }

  /**
   * Renders the dropdown title slot.
   *
   * Рендерит слот заголовка выпадающего меню.
   * @param props menu control item properties / свойства элемента управления меню
   * @returns title VNode or undefined / VNode заголовка или undefined
   */
  readonly renderTitle = (props: MenuControlItem): VNode | undefined => {
    return this.initSlot('title', undefined, props)
  }

  /**
   * Renders the dropdown footer slot.
   *
   * Рендерит слот подвала выпадающего меню.
   * @param props menu control item properties / свойства элемента управления меню
   * @returns footer VNode or undefined / VNode подвала или undefined
   */
  readonly renderFooter = (props: MenuControlItem): VNode | undefined => {
    return this.initSlot('footer', undefined, props)
  }

  /**
   * Renders the top context slot inside the dropdown menu.
   *
   * Рендерит верхний контекстный слот внутри выпадающего меню.
   * @param props menu control item properties / свойства элемента управления меню
   * @returns top context VNode or undefined / VNode верхнего контекста или undefined
   */
  readonly renderContextTop = (props: MenuControlItem): VNode | undefined => {
    return this.initSlot('contextTop', undefined, props)
  }

  /**
   * Renders the bottom context slot inside the dropdown menu.
   *
   * Рендерит нижний контекстный слот внутри выпадающего меню.
   * @param props menu control item properties / свойства элемента управления меню
   * @returns bottom context VNode or undefined / VNode нижнего контекста или undefined
   */
  readonly renderContextBottom = (props: MenuControlItem): VNode | undefined => {
    return this.initSlot('contextBottom', undefined, props)
  }

  /**
   * Core rendering method outputting the Menu wrapper with trigger and hidden input.
   *
   * Основной метод рендеринга, выводящий обертку Menu с элементом управления и скрытым полем ввода.
   * @returns array of VNodes representing the template / массив VNode, представляющих шаблон
   */
  protected initRender(): VNode[] {
    return this.item.i('menu').render(
      {
        control: (props: MenuControlItem) => [
          ...this.renderControl(props),
          this.renderInput()
        ],
        title: this.renderTitle,
        footer: this.renderFooter,
        contextTop: this.renderContextTop,
        contextBottom: this.renderContextBottom
      },
      mergeProps(
        this.getAttrs(),
        {
          class: this.classes?.value.main,
          style: this.styles?.value,
          selected: this.item.i('value').item.value
        }
      )
    )
  }

  /**
   * Initializes dynamic styles for the component.
   *
   * Инициализирует динамические стили для компонента.
   * @returns style mapping object / объект маппинга стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
