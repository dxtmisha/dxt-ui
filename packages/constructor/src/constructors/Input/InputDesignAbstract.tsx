import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrItem,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import type { FieldControl, FieldPropsBasic } from '../Field'
import type { InputConstructors } from './Input'
import type { InputPropsBasic } from './props'
import type { InputClasses, InputComponents, InputExpose, InputSlots } from './types'

/**
 * Renders a native or masked input inside a field.
 *
 * Рендерит обычное поле ввода или маску внутри Field.
 */
export abstract class InputDesignAbstract<
  COMP extends InputComponents,
  EMITS extends ConstrItem,
  EXPOSE extends InputExpose,
  CLASSES extends InputClasses,
  P extends Pick<InputPropsBasic, 'align'>,
  CONSTRUCTORS extends Pick<InputConstructors, 'attributes' | 'event' | 'field' | 'mask' | 'validation'>
> extends DesignConstructorAbstract<HTMLElement, COMP, EMITS, EXPOSE, InputSlots, CLASSES, P> {
  /** Input bindings and lazy dependencies / Привязки и ленивые зависимости поля ввода */
  protected abstract readonly item: {
    readonly binds: ConstrBind
    i<K extends 'attributes' | 'event' | 'field' | 'mask' | 'validation'>(name: K): InstanceType<CONSTRUCTORS[K]>
  }

  /**
   * Rendering the input element.
   *
   * Рендер элемента ввода.
   * @param input data for the input element / данные для элемента ввода
   * @returns array of VNodes / массив VNode
   */
  readonly renderInput = (input: FieldControl): VNode[] => {
    if (this.item.i('mask').is) {
      return this.renderMask(input)
    }

    return [h(
      'input',
      mergeProps(
        this.item.binds,
        input.binds,
        {
          ref: this.element
        }
      )
    )]
  }

  /**
   * Rendering mask element.
   *
   * Рендеринг элемента маски.
   * @param input data for the input element / данные для элемента ввода
   * @returns array of VNodes / массив VNode
   */
  readonly renderMask = (input: FieldControl): VNode[] => {
    const event = this.item.i('event')

    return this.item.i('mask').render(undefined, {
      ref: this.element,
      class: input.className,
      align: this.props.align,
      inputAttrs: mergeProps(
        this.item.i('attributes').listForInput,
        input.binds
      ),
      onFocus: event.onFocus,
      onBlur: event.onBlur,
      onInput: event.onInput,
      onChange: event.onChange
    })
  }

  /**
   * Supplies additional field attributes.
   *
   * Возвращает дополнительные атрибуты поля.
   * @returns field attributes / атрибуты поля
   */
  protected getFieldExtra(): Partial<ConstrBind<FieldPropsBasic>> {
    return {}
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns array of VNodes / массив VNode
   */
  protected initRender(): VNode[] {
    return this.item.i('field').render(
      {
        ...this.slots,
        default: this.renderInput
      },
      mergeProps(
        this.getAttrs(),
        {
          class: this.classes?.value.main,
          style: this.styles?.value,
          validationMessage: this.item.i('validation').message,
          ...this.getFieldExtra()
        }
      ) as Partial<ConstrBind<FieldPropsBasic>>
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
