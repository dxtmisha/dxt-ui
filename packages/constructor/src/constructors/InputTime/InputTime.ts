import { type Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { FieldAttributesInclude } from '../../classes/Field/FieldAttributesInclude'
import { FieldChangeInclude } from '../../classes/Field/FieldChangeInclude'
import { FieldCodeInclude } from '../../classes/Field/FieldCodeInclude'
import { FieldElementInclude } from '../../classes/Field/FieldElementInclude'
import { FieldEventInclude } from '../../classes/Field/FieldEventInclude'
import { FieldFormInclude } from '../../classes/Field/FieldFormInclude'
import { FieldValidationInclude } from '../../classes/Field/FieldValidationInclude'
import { TextInclude } from '../../classes/TextInclude'
import { FieldInclude } from '../Field'
import type { IconValue } from '../Icon'
import { TimePickerInclude } from '../TimePicker'
import { WindowInclude } from '../Window'
import { InputTimeDisplay } from './InputTimeDisplay'
import { InputTimeValueInclude } from './InputTimeValueInclude'

import type { AriaList } from '../../types/ariaTypes'
import type { InputTimeProps } from './props'
import type {
  InputTimeComponents,
  InputTimeEmits,
  InputTimeSlots
} from './types'

/** InputTime dependency constructors type / Тип конструкторов зависимостей InputTime */
export type InputTimeConstructors = {
  /** Field attributes helper constructor / Конструктор атрибутов поля */
  attributes: typeof FieldAttributesInclude
  /** Field change tracker constructor / Конструктор отслеживания изменений */
  change: typeof FieldChangeInclude
  /** Field validation code helper constructor / Конструктор кодов валидации */
  code: typeof FieldCodeInclude
  /** Display value formatter constructor / Конструктор форматирования отображаемого значения */
  display: typeof InputTimeDisplay
  /** Field element ref helper constructor / Конструктор элемента поля */
  elementItem: typeof FieldElementInclude
  /** Field event coordinator constructor / Конструктор событий поля */
  event: typeof FieldEventInclude
  /** Field include constructor / Конструктор включения Field */
  field: typeof FieldInclude
  /** Form registration helper constructor / Конструктор регистрации в форме */
  form: typeof FieldFormInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
  /** TimePicker include constructor / Конструктор включения TimePicker */
  timePicker: typeof TimePickerInclude
  /** Field validation helper constructor / Конструктор валидации поля */
  validation: typeof FieldValidationInclude
  /** Field value helper constructor / Конструктор значения поля */
  value: typeof InputTimeValueInclude
  /** Window include constructor / Конструктор включения Window */
  window: typeof WindowInclude
}

/**
 * Orchestrator class for InputTime combining Field, Window, and TimePicker
 * with full Form registration, validation, and v-model support.
 *
 * Класс-оркестратор InputTime, объединяющий Field, Window и TimePicker
 * с регистрацией в форме, валидацией и поддержкой v-model.
 */
export class InputTime extends DesignLogicAbstract<
  HTMLInputElement,
  InputTimeComponents,
  InputTimeEmits,
  InputTimeSlots,
  InputTimeProps,
  InputTimeConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<InputTimeConstructors> = {
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [
        // The native `time` type checks min and max, including ranges passing midnight
        () => ({ ...this.props, type: 'time' as const, step: 'any' })
      ]
    },
    change: {
      item: FieldChangeInclude,
      parameters: () => [this.props]
    },
    code: {
      item: FieldCodeInclude,
      parameters: () => [this.props]
    },
    display: {
      item: InputTimeDisplay,
      parameters: () => [
        this.props,
        () => this.i('value')
      ]
    },
    elementItem: {
      item: FieldElementInclude,
      parameters: () => [
        this.props,
        this.element
      ]
    },
    event: {
      item: FieldEventInclude,
      parameters: () => [
        this.props,
        () => this.i('change'),
        () => this.i('value'),
        () => this.i('validation'),
        this.emits,
        () => this.callInstance('form', item => item)
      ]
    },
    field: {
      item: FieldInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          iconTrailing: this.iconTrailing,
          cancel: this.props.cancel ?? 'auto',
          spaceValue: this.i('display').formattedValue.value
        }),
        undefined,
        () => this.i('value'),
        () => this.i('event'),
        undefined,
        undefined,
        () => this.toggleWindow()
      ]
    },
    form: {
      item: FieldFormInclude,
      canCreate: () => FieldFormInclude.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('value'),
        () => this.i('validation'),
        undefined,
        () => this.focus()
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
    timePicker: {
      item: TimePickerInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    validation: {
      item: FieldValidationInclude,
      parameters: () => [
        this.props,
        () => this.i('attributes'),
        () => this.i('value'),
        () => this.i('change'),
        () => this.i('code'),
        undefined,
        this.isMounted
      ]
    },
    value: {
      item: InputTimeValueInclude,
      parameters: () => [
        this.props,
        () => this.i('elementItem'),
        undefined,
        false,
        false,
        false
      ]
    },
    window: {
      item: WindowInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          adaptive: 'menuWindow',
          disabled: Boolean(this.props.disabled || this.props.readonly),
          autoClose: false,
          width: 'auto'
        }),
        undefined,
        this.emits
      ]
    }
  }

  /**
   * Constructor for InputTime.
   *
   * Конструктор для InputTime.
   * @param props component properties / свойства компонента
   * @param element input element ref / ссылка на элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<InputTimeProps>,
    element: Ref<HTMLInputElement | undefined>,
    naming: DesignName,
    components?: DesignComp<InputTimeComponents, InputTimeProps>,
    slots?: InputTimeSlots,
    emits?: ConstrEmit<InputTimeEmits>,
    constructors?: Partial<InputTimeConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )

    this.i('event')
    this.i('validation')
    this.callInstance('form', item => item)
  }

  /**
   * ARIA attributes of the visible input, which opens the picker window.
   *
   * ARIA-атрибуты видимого поля, открывающего окно выбора.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get ariaInput(): AriaList {
    return AriaStaticInclude.haspopup('dialog')
  }

  /**
   * Resolves the trailing clock icon unless disabled or explicitly replaced.
   *
   * Возвращает замыкающую иконку часов, если поле активно.
   * @returns icon value or undefined / значение иконки или undefined
   */
  protected get iconTrailing(): IconValue | undefined {
    if (!this.props.disabled) {
      return this.props.iconTrailing ?? this.props.iconClock
    }

    return undefined
  }

  /**
   * Moves keyboard focus to the field input element.
   *
   * Переводит фокус на элемент ввода поля.
   */
  focus(): void {
    this.i('elementItem').focus()
  }

  /**
   * Toggles the popup Window open state.
   *
   * Переключает состояние открытия всплывающего окна.
   */
  toggleWindow(): void {
    if (!this.props.disabled && !this.props.readonly) {
      this.i('window').getElement()?.toggle()
    }
  }

  /**
   * Commits the confirmed time, emits confirm, and closes the popup window when configured.
   *
   * Подтверждает выбранное время, отправляет confirm и закрывает окно при closeOnConfirm.
   * @param value confirmed time / подтверждённое время
   */
  readonly onConfirm = (value: string | undefined): void => {
    this.i('event').onValue(value)
    this.emits?.('confirm', value)

    if (this.props.closeOnConfirm !== false) {
      this.i('window').getElement()?.toClose()
    }
  }

  /**
   * Closes the popup window and emits cancel when user dismisses the picker.
   *
   * Закрывает окно и отправляет событие cancel при отмене выбора.
   */
  readonly onCancel = (): void => {
    this.emits?.('cancel')
    this.i('window').getElement()?.toClose()
  }
}
