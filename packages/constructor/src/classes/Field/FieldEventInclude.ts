import { watch } from 'vue'
import { type ConstrEmit, DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { FieldChangeInclude } from './FieldChangeInclude'
import type { FieldFormInclude } from './FieldFormInclude'
import type { FieldValidationInclude } from './FieldValidationInclude'
import type { FieldValueInclude } from './FieldValueInclude'
import { ModelInclude } from '../ModelInclude'

import {
  FIELD_GROUP_DEFAULT,
  type FieldAllProps,
  type FieldBasicEmits,
  type FieldValidationItem,
  type FieldEventGetter
} from '../../types/fieldTypes'

/**
 * Class for working with field events.
 * Coordinates focus, blur, input, change, selection, clear, value, model synchronization, and form updates.
 *
 * Класс для работы с событиями поля.
 * Координирует обработку фокуса, потери фокуса, ввода, изменения, выбора, очистки, установки значения, синхронизации модели и обновления формы.
 */
export class FieldEventInclude extends DesignLifecycleAbstract {
  /** Model inclusion instance / Экземпляр включения модели */
  protected readonly model: ModelInclude<unknown>

  /**
   * Returns the `constructorItems` entry that lazily creates FieldEventInclude.
   *
   * Возвращает запись `constructorItems` для ленивого создания FieldEventInclude.
   * @param props input data / входные данные
   * @param get access to field dependencies / доступ к зависимостям поля
   * @param emits event emitter function / функция отправки событий
   * @param form access to the form dependency / доступ к зависимости формы
   * @returns dependency description / описание зависимости
   */
  static getConstrItem(
    props: Readonly<FieldAllProps>,
    get: FieldEventGetter,
    emits: ConstrEmit<FieldBasicEmits> | undefined,
    form: () => FieldFormInclude | undefined
  ): {
    item: typeof FieldEventInclude
    parameters: () => ConstructorParameters<typeof FieldEventInclude>
  } {
    return {
      item: FieldEventInclude,
      parameters: () => [
        props,
        () => get('change'),
        () => get('value'),
        () => get('validation'),
        emits,
        form
      ]
    }
  }

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param change function returning object for working with data change label / функция, возвращающая объект для работы с меткой об изменении данных
   * @param value function returning object for working with values / функция, возвращающая объект для работы со значениями
   * @param validation function returning object for working with validity / функция, возвращающая объект для работы с валидностью
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param form function returning object for working with the form element context / функция, возвращающая объект для работы с контекстом элемента формы
   */
  constructor(
    protected readonly props: Readonly<FieldAllProps>,
    protected readonly change: () => FieldChangeInclude,
    protected readonly value: () => FieldValueInclude,
    protected readonly validation?: () => FieldValidationInclude | undefined,
    protected readonly emits?: ConstrEmit<FieldBasicEmits>,
    protected readonly form?: () => FieldFormInclude | undefined
  ) {
    super()

    this.model = new ModelInclude<unknown>(
      'value',
      this.emits
    )
  }

  /**
   * Checks if it is possible to change the value.
   *
   * Проверяет, возможно ли изменение значения.
   * @returns true if possible / true, если возможно
   */
  isEnabled(): boolean {
    return this.props.disabled !== true
      && this.props.readonly !== true
  }

  /**
   * Events for focus.
   *
   * События для фокуса.
   * @param event focus event / событие фокуса
   */
  readonly onFocus = (event?: FocusEvent): void => {
    if (this.props.disabled !== true) {
      this.emits?.('focus', event as FocusEvent)
    }
  }

  /**
   * Events for losing focus.
   *
   * События для потери фокуса.
   * @param event blur event / событие потери фокуса
   */
  readonly onBlur = (event?: FocusEvent): void => {
    if (this.isEnabled()) {
      this.change().to()
    }

    if (this.props.disabled !== true) {
      this.emits?.('blur', event as FocusEvent)
    }
  }

  /**
   * Call of data change event.
   *
   * Вызов события изменения данных.
   * @param event event object / объект события
   * @param data object with data / объект с данными
   */
  readonly onInput = (
    event: InputEvent | Event,
    data?: Record<string, unknown>
  ): void => {
    if (this.isEnabled()) {
      const newData = data ?? event

      if (
        this.change().is()
        || data
      ) {
        this.validation?.()?.set(newData)
      }

      this.value().setByEvent(newData)
      this.on(event)
    }
  }

  /**
   * Triggering the change event after losing focus.
   *
   * Вызов события изменения после потери фокуса.
   * @param event event object / объект события
   */
  readonly onChange = (event?: InputEvent | Event): void => {
    if (this.isEnabled()) {
      if (event) {
        this.validation?.()?.set(event)
      }

      this.change().to()
      this.on(event, 'change')
    }
  }

  /**
   * Triggering the event for select change.
   *
   * Вызов события изменения выбора (select).
   * @param event event object / объект события
   * @param data object with data / объект с данными
   */
  readonly onSelect = (
    event: Event,
    data?: Record<string, unknown>
  ): void => {
    if (this.isEnabled()) {
      this.value().setByEvent(data ?? event)
      this.onAndChange(event)
    }
  }

  /**
   * Triggering the event for changes in the checkbox.
   *
   * Вызов события для изменения в checkbox.
   * @param event event object / объект события
   */
  readonly onChecked = (event: Event): void => {
    if (this.isEnabled()) {
      this.value().setByChecked(event)
      this.onAndChange(event)
    }
  }

  /**
   * Triggering the event for changes in the radio.
   *
   * Вызов события для изменения в radio.
   * @param event event object / объект события
   */
  readonly onRadio = (event: Event): void => {
    if (this.isEnabled()) {
      this.value().setByRadio(event)
      this.onAndChange(event)
    }
  }

  /**
   * Triggering the event to delete all values.
   *
   * Вызов события для удаления всех значений.
   * @param event event object / объект события
   */
  readonly onClear = (event?: MouseEvent | KeyboardEvent): void => {
    if (this.isEnabled()) {
      this.value().clear()
      this.onAndChange(event)
    }
  }

  /**
   * Triggering the event to set a specific value.
   *
   * Вызов события для установки конкретного значения.
   * @param value new value / новое значение
   * @param event event object / объект события
   */
  readonly onValue = (
    value?: unknown,
    event?: InputEvent | Event
  ): void => {
    if (this.isEnabled()) {
      if (value !== undefined) {
        this.value().set(value)
      }

      this.onAndChange(event)
    }
  }

  /**
   * Triggering the event.
   *
   * Вызов события.
   * @template E event object type / тип объекта события
   * @param event event object / объект события
   * @param type event type / тип события
   * @returns current instance / текущий экземпляр
   */
  readonly on = <E>(
    event?: E,
    type: string & keyof FieldBasicEmits = 'input'
  ): this => {
    if (type === 'input') {
      this.emitModel()
    }

    const data = {
      ...this.getValidation(type),
      ...this.getData()
    }

    this.emits?.(type as 'input', event as Event, data)
    this.emits?.(`${type}Lite` as 'inputLite', data)

    if (this.props.name) {
      this.form?.()?.updateData(data, event as InputEvent | Event | undefined)
    }

    return this
  }

  /**
   * Triggering the event and change event.
   *
   * Вызов события и события изменения.
   * @param event event object / объект события
   * @returns current instance / текущий экземпляр
   */
  readonly onAndChange = (event?: InputEvent | Event): this => {
    if (this.isEnabled()) {
      this.on(event)
        .onChange(event)
    }

    return this
  }

  /** Whether emitModel() just emitted a value waiting for watcher deduplication / Флаг, что emitModel() только что отправил значение */
  protected hasLastEmitted = false

  /** Last value sent by emitModel() / Последнее значение, отправленное emitModel() */
  protected lastEmitted: unknown

  /**
   * Lifecycle hook executed after component mounting.
   * Starts watching the full value to synchronize model updates.
   *
   * Хук жизненного цикла, выполняемый после монтирования компонента.
   * Запускает наблюдение за полным значением для синхронизации обновлений модели.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(this.value().itemByFull, (newValue) => {
        if (this.hasLastEmitted && Object.is(newValue, this.lastEmitted)) {
          this.hasLastEmitted = false
          this.lastEmitted = undefined
          return
        }

        this.hasLastEmitted = false
        this.lastEmitted = undefined
        this.model.emit(newValue)
      })
    )
  }

  /**
   * Checks whether additional data needs to be generated for the current event.
   *
   * Проверяет, надо ли генерировать дополнительные данные для текущего события.
   * @param type event type / тип события
   * @returns true if value is required / true, если значение требуется
   */
  protected isValue(
    type: string & keyof FieldBasicEmits
  ): boolean {
    return type === 'input' || type === 'change'
  }

  /**
   * Returns input data.
   *
   * Возвращает данные ввода.
   * @returns validation item data / данные элемента валидации
   */
  protected getData(): FieldValidationItem {
    const value = this.value()

    return {
      value: value.itemByFull.value,
      valueInput: value.item.value,
      detail: this.props.detail
    }
  }

  /**
   * Returns validity data.
   *
   * Возвращает данные валидности.
   * @param type event type / тип события
   * @returns validation item data / данные элемента валидации
   */
  protected getValidation(
    type: string & keyof FieldBasicEmits
  ): FieldValidationItem {
    if (this.isValue(type)) {
      const validation = this.validation?.()

      if (validation) {
        return validation.item.value
      }

      return {
        group: FIELD_GROUP_DEFAULT,
        value: this.value().item.value
      }
    }

    return {} as FieldValidationItem
  }

  /**
   * Emits model update value on input events.
   *
   * Испускает обновление значения модели при событиях ввода.
   */
  protected emitModel(): void {
    const nextValue = this.value().itemByFull.value

    this.hasLastEmitted = true
    this.lastEmitted = nextValue
    this.model.emit(nextValue)
  }
}
