import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFunction
} from '@dxtmisha/functional'

import type { FieldControl, FieldPropsBasic } from '../Field'
import type { WindowControlItem } from '../Window'
import { InputTime } from './InputTime'

import type { InputTimeProps } from './props'
import type {
  InputTimeClasses,
  InputTimeComponents,
  InputTimeEmits,
  InputTimeExpose,
  InputTimeSlots
} from './types'

/**
 * InputTimeDesign rendering and composition class.
 * Connects Field, Window, and TimePicker sub-components.
 *
 * Класс рендеринга и композиции InputTimeDesign.
 * Связывает субкомпоненты Field, Window и TimePicker.
 */
export class InputTimeDesign<
  COMP extends InputTimeComponents,
  EXPOSE extends InputTimeExpose,
  CLASSES extends InputTimeClasses,
  P extends InputTimeProps
> extends DesignConstructorAbstract<
    HTMLInputElement,
    COMP,
    InputTimeEmits,
    EXPOSE,
    InputTimeSlots,
    CLASSES,
    P
  > {
  /** InputTime logic orchestrator / Логический оркестратор InputTime */
  protected readonly item: InputTime

  /**
   * Constructor for InputTimeDesign.
   *
   * Конструктор для InputTimeDesign.
   * @param name class name / название класса
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс логического конструктора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, InputTimeEmits, P>,
    ItemConstructor: typeof InputTime = InputTime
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
   * Renders the Window popup inside the Field slot.
   *
   * Рендерит всплывающее окно Window внутри слота Field.
   * @param input field control bindings / привязки элемента управления поля
   * @returns array of Window VNodes / массив VNode окна
   */
  readonly renderWindow = (input: FieldControl): VNode[] => {
    return this.item.i('window').render(
      {
        control: (controlProps: WindowControlItem) => this.renderControl(input, controlProps),
        default: this.renderTimePicker
      }
    )
  }

  /**
   * Renders the readonly display input and optional hidden form input inside Window control slot.
   *
   * Рендерит поле отображения времени и опциональное скрытое поле формы внутри слота control окна.
   * @param input field control bindings / привязки элемента управления поля
   * @param controlProps window control item / данные элемента управления окна
   * @returns array of control VNodes / массив VNode контрола
   */
  readonly renderControl = (
    input: FieldControl,
    controlProps: WindowControlItem
  ): VNode[] => {
    const display = this.item.i('display')
    const nodes: VNode[] = [
      h(
        'input',
        mergeProps(
          input.binds ?? {},
          controlProps.binds,
          {
            'ref': this.element,
            'id': input.id,
            'type': 'text',
            'readonly': true,
            'value': display.formattedValue.value,
            'placeholder': this.props.placeholder,
            'class': [input.className, this.classes?.value.input],
            'aria-haspopup': 'dialog'
          }
        )
      )
    ]

    if (this.props.name) {
      nodes.push(
        h('input', {
          type: 'hidden',
          name: this.props.name,
          value: display.serializedValue.value
        })
      )
    }

    return nodes
  }

  /**
   * Renders the embedded TimePicker inside the Window content slot.
   *
   * Рендерит встроенный TimePicker внутри содержимого окна Window.
   * @returns array of TimePicker VNodes / массив VNode компонента TimePicker
   */
  readonly renderTimePicker = (): VNode[] => {
    const slots = {
      ...(this.slots?.header ? { header: this.slots.header } : {}),
      ...(this.slots?.footer ? { footer: this.slots.footer } : {})
    }

    return this.item.i('timePicker').render(
      slots,
      {
        class: this.classes?.value.picker,
        modelValue: this.item.i('value').item.value,
        min: this.props.min,
        max: this.props.max,
        locale: this.props.locale,
        hourFormat: this.props.hourFormat,
        showSeconds: this.props.showSeconds,
        minuteStep: this.props.minuteStep,
        disabled: this.props.disabled,
        readonly: this.props.readonly,
        allowInput: this.props.allowInput,
        autoConfirm: this.props.autoConfirm,
        onConfirm: this.item.onConfirm,
        onCancel: this.item.onCancel
      }
    )
  }

  /**
   * Initializes exposed properties and methods combining Window, Field value, and validation APIs.
   *
   * Инициализирует открытые свойства и методы Window, FieldValue и валидации.
   * @returns exposed API / экспортируемое API
   */
  protected initExpose(): EXPOSE {
    return {
      ...this.item.i('window').expose,
      ...this.item.i('value').expose(),
      ...this.item.i('validation').expose(),
      toFocus: () => this.item.focus()
    } as EXPOSE
  }

  /**
   * Initializes class names for the component.
   *
   * Инициализирует имена классов для компонента.
   * @returns class map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        input: this.naming.getSubClass('input'),
        picker: this.naming.getSubClass('picker')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for the component.
   *
   * Инициализирует стили для компонента.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the Field wrapper with the embedded Window and TimePicker.
   *
   * Рендерит обёртку Field со встроенным Window и TimePicker.
   * @returns array of root VNodes / массив корневых VNode
   */
  protected initRender(): VNode[] {
    const windowElement = this.item.i('window').getElement()
    const open = Boolean(windowElement && isFunction(windowElement.getOpen) && windowElement.getOpen())

    return this.item.i('field').render(
      {
        ...this.slots,
        default: this.renderWindow
      },
      mergeProps(
        this.getAttrs(),
        {
          focus: open,
          class: this.classes?.value.main,
          style: this.styles?.value,
          validationMessage: this.item.i('validation').message
        }
      ) as Partial<ConstrBind<FieldPropsBasic>>
    )
  }
}
