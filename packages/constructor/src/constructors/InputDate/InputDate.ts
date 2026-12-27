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
import { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import type { AriaList } from '../../types/ariaTypes'
import type { CalendarValue } from '../Calendar'
import { DatePickerInclude } from '../DatePicker'
import { FieldInclude } from '../Field'
import type { IconValue } from '../Icon'
import { WindowInclude } from '../Window'
import { InputDateDisplay } from './InputDateDisplay'

import type { InputDateProps } from './props'
import type {
  InputDateComponents,
  InputDateEmits,
  InputDateSlots
} from './types'

/** InputDate dependency constructors type / Тип конструкторов зависимостей InputDate */
export type InputDateConstructors = {
  /** Field attributes helper constructor / Конструктор атрибутов поля */
  attributes: typeof FieldAttributesInclude
  /** Field change tracker constructor / Конструктор отслеживания изменений */
  change: typeof FieldChangeInclude
  /** Field validation code helper constructor / Конструктор кодов валидации */
  code: typeof FieldCodeInclude
  /** DatePicker include constructor / Конструктор включения DatePicker */
  datePicker: typeof DatePickerInclude
  /** Display value formatter constructor / Конструктор форматирования отображаемого значения */
  display: typeof InputDateDisplay
  /** Field element ref helper constructor / Конструктор элемента поля */
  elementItem: typeof FieldElementInclude
  /** Field event coordinator constructor / Конструктор событий поля */
  event: typeof FieldEventInclude
  /** Field include constructor / Конструктор включения Field */
  field: typeof FieldInclude
  /** Form registration helper constructor / Конструктор регистрации в форме */
  form: typeof FieldFormInclude
  /** Field validation helper constructor / Конструктор валидации поля */
  validation: typeof FieldValidationInclude
  /** Field value helper constructor / Конструктор значения поля */
  value: typeof FieldValueInclude<CalendarValue>
  /** Window include constructor / Конструктор включения Window */
  window: typeof WindowInclude
}

/**
 * Orchestrator class for InputDate combining Field, Window, and DatePicker
 * with full Form registration, validation, and v-model support.
 *
 * Класс-оркестратор InputDate, объединяющий Field, Window и DatePicker
 * с регистрацией в форме, валидацией и поддержкой v-model.
 */
export class InputDate extends DesignLogicAbstract<
  HTMLInputElement,
  InputDateComponents,
  InputDateEmits,
  InputDateSlots,
  InputDateProps,
  InputDateConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<InputDateConstructors> = {
    attributes: {
      item: FieldAttributesInclude,
      parameters: () => [this.props]
    },
    change: {
      item: FieldChangeInclude,
      parameters: () => [this.props]
    },
    code: {
      item: FieldCodeInclude,
      parameters: () => [this.props]
    },
    datePicker: {
      item: DatePickerInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    display: {
      item: InputDateDisplay,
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
      item: FieldValueInclude<CalendarValue>,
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
        () => ({
          ...this.props,
          disabled: Boolean(this.props.disabled || this.props.readonly),
          autoClose: false
        }),
        this.naming,
        this.components,
        () => ({
          adaptive: 'menuWindow',
          width: 'auto'
        }),
        undefined,
        this.emits
      ]
    }
  }

  /**
   * Constructor for InputDate.
   *
   * Конструктор для InputDate.
   * @param props component properties / свойства компонента
   * @param element input element ref / ссылка на элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<InputDateProps>,
    element: Ref<HTMLInputElement | undefined>,
    naming: DesignName,
    components?: DesignComp<InputDateComponents, InputDateProps>,
    slots?: InputDateSlots,
    emits?: ConstrEmit<InputDateEmits>,
    constructors?: Partial<InputDateConstructors>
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
   * ARIA attributes for the date input trigger.
   *
   * ARIA-атрибуты для поля-триггера выбора даты.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return AriaStaticInclude.haspopup('dialog')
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
   * Closes the popup window and emits cancel when user dismisses the picker.
   *
   * Закрывает окно и отправляет событие cancel при отмене выбора.
   */
  readonly onCancel = (): void => {
    this.emits?.('cancel')
    this.i('window').getElement()?.toClose()
  }

  /**
   * Commits confirmed DatePicker selection, emits confirm, and closes the popup window when configured.
   *
   * Подтверждает выбранную дату, отправляет confirm и закрывает окно при closeOnConfirm.
   * @param value confirmed calendar value / подтверждённое значение календаря
   */
  readonly onConfirm = (value: CalendarValue): void => {
    this.i('event').onValue(value)
    this.emits?.('confirm', value)

    if (this.props.closeOnConfirm !== false) {
      this.i('window').getElement()?.toClose()
    }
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
   * Resolves the trailing calendar icon unless disabled or explicitly replaced.
   *
   * Возвращает замыкающую иконку календаря, если поле активно.
   * @returns icon value or undefined / значение иконки или undefined
   */
  protected get iconTrailing(): IconValue | undefined {
    if (!this.props.disabled) {
      return this.props.iconTrailing ?? this.props.iconCalendar
    }

    return undefined
  }
}
