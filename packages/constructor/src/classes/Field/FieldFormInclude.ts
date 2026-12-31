import { getCurrentScope, hasInjectionContext, inject, onScopeDispose } from 'vue'
import {
  DesignLifecycleAbstract,
  executeFunction,
  getElementId,
  type FunctionOr
} from '@dxtmisha/functional'

import type { FieldValidationInclude } from './FieldValidationInclude'
import type { FieldValueInclude } from './FieldValueInclude'

import {
  FORM_NAME_ELEMENT,
  type FormElementItem,
  type FormElementRegistration
} from '../../constructors/Form/basicTypes'
import type {
  FieldAllProps,
  FieldValidationItem,
  FieldFormGetter
} from '../../types/fieldTypes'

/**
 * Class for working with the form element context.
 * Registers the field with an ancestor Form via provide/inject and automatically unregisters it on unmount or scope disposal.
 *
 * Класс для работы с контекстом элемента формы.
 * Регистрирует поле в родительской форме Form через provide/inject и автоматически удаляет регистрацию при размонтировании или завершении области видимости.
 */
export class FieldFormInclude extends DesignLifecycleAbstract {
  /**
   * Checks whether the form integration is active based on the name property.
   *
   * Проверяет, активна ли интеграция с формой на основе свойства name.
   * @param props input data / входные данные
   * @returns true if name is defined / true, если имя задано
   */
  static is(props?: Readonly<FieldAllProps>): boolean {
    return Boolean(props?.name)
  }

  /** Unique element identifier / Уникальный идентификатор элемента */
  readonly id: string = getElementId()

  /** Form element registration context / Контекст регистрации элемента формы */
  protected readonly context: FormElementRegistration | undefined

  /** Flag indicating whether the element is currently registered / Флаг, указывающий, зарегистрирован ли элемент в данный момент */
  protected isRegistered = false

  /**
   * Returns the `constructorItems` entry that creates FieldFormInclude only for a named field.
   *
   * Возвращает запись `constructorItems`, которая создаёт FieldFormInclude только для поля с именем.
   * @param props input data / входные данные
   * @param get access to field dependencies / доступ к зависимостям поля
   * @param elementFocus focuses the field element / переводит фокус на элемент поля
   * @returns dependency description / описание зависимости
   */
  static getConstrItem(
    props: Readonly<FieldAllProps>,
    get: FieldFormGetter,
    elementFocus: () => void
  ): {
    item: typeof FieldFormInclude
    canCreate: () => boolean
    parameters: () => ConstructorParameters<typeof FieldFormInclude>
  } {
    return {
      item: FieldFormInclude,
      canCreate: () => FieldFormInclude.is(props),
      parameters: () => [
        props,
        () => get('value'),
        () => get('validation'),
        undefined,
        elementFocus
      ]
    }
  }

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param value function returning object for working with values / функция, возвращающая объект для работы со значениями
   * @param validation function returning object for working with validity / функция, возвращающая объект для работы с валидностью
   * @param extra additional parameters or function returning parameters / дополнительные параметры или функция, возвращающая параметры
   * @param elementFocus optional callback focusing the field control / необязательный коллбэк фокусировки элемента управления поля
   */
  constructor(
    protected readonly props: Readonly<FieldAllProps>,
    protected readonly value: () => FieldValueInclude,
    protected readonly validation: () => FieldValidationInclude,
    protected readonly extra?: FunctionOr<Record<string, unknown>>,
    protected readonly elementFocus?: () => void
  ) {
    super()

    this.context = hasInjectionContext()
      ? inject<FormElementRegistration | undefined>(FORM_NAME_ELEMENT, undefined)
      : undefined

    if (this.context) {
      const element = this.getElement()

      if (element) {
        this.register(element)

        if (getCurrentScope()) {
          onScopeDispose(this.unregister)
        }
      }
    }
  }

  /**
   * Forms the form element item record.
   *
   * Формирует объект записи элемента формы.
   * @returns form element item or undefined / объект элемента формы или undefined
   */
  getElement(): FormElementItem | undefined {
    if (!this.props.name) {
      return undefined
    }

    return {
      id: this.id,
      name: this.props.name,
      data: this.validation().item.value,
      toFocus: () => this.elementFocus?.(),
      ...this.value().expose(),
      ...this.validation().expose(),
      ...executeFunction(this.extra)
    }
  }

  /**
   * Returns the value of a registered form child element by name.
   *
   * Возвращает значение зарегистрированного дочернего элемента формы по имени.
   * @template Value expected value type / ожидаемый тип значения
   * @param name element name / имя элемента
   * @returns element value or undefined / значение элемента или undefined
   */
  getValue<Value = unknown>(name: string): Value | undefined {
    return this.context?.getValue(name) as Value | undefined
  }

  /**
   * Updates validation data of a registered form child element.
   *
   * Обновляет данные валидации зарегистрированного дочернего элемента формы.
   * @param data element validation and input data / данные валидации и ввода элемента
   * @param event event object / объект события
   */
  updateData(
    data?: FieldValidationItem,
    event?: InputEvent | Event
  ): void {
    this.context?.updateData(this.id, data, event as InputEvent | undefined)
  }

  /**
   * Unregisters the child element from the parent Form component.
   *
   * Удаляет регистрацию дочернего элемента из родительского компонента Form.
   */
  readonly unregister = (): void => {
    if (this.isRegistered) {
      this.isRegistered = false
      this.context?.unregister?.(this.id)
    }
  }

  /**
   * Lifecycle hook executed when the component is unmounted.
   *
   * Хук жизненного цикла, выполняемый при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.unregister()
  }

  /**
   * Registers a child element in the parent Form component.
   *
   * Регистрирует дочерний элемент в родительском компоненте Form.
   * @param element form element item / объект элемента формы
   */
  private register(
    element: FormElementItem
  ): void {
    if (this.context) {
      this.context.register(element)
      this.isRegistered = true
    }
  }
}
