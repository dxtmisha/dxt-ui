// ai-none

import { shallowRef, watch, type Ref } from 'vue'
import { DesignLifecycleAbstract } from '@dxtmisha/functional'
import { inArray, isNull, setElementValue } from '@dxtmisha/functional-basic'

import type { FormElementsData, FormElementsValues } from './basicTypes'

/** Input control types ignored during value collection and assignment / Типы элементов ввода, игнорируемые при сборе и присвоении значений */
const IGNORED_INPUT_TYPES = ['button', 'submit', 'reset', 'image'] as const

/** Native form control element union / Объединение нативных элементов управления формы */
type NativeFormControl = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement

/**
 * Class for working with native HTML form elements and their values.
 * Caches form element data reactively and synchronizes with the bound form DOM reference via component lifecycle.
 *
 * Класс для работы с нативными HTML-элементами формы и их значениями.
 * Кеширует данные элементов формы реактивно и синхронизируется с привязанной DOM-ссылкой формы через жизненный цикл компонента.
 */
export class FormElementsNative extends DesignLifecycleAbstract {
  /**
   * Constructor for FormElementsNative.
   *
   * Конструктор для FormElementsNative.
   * @param element reactive reference to HTML form element / реактивная ссылка на HTML-элемент формы
   */
  constructor(
    protected readonly element: Ref<HTMLFormElement | undefined>
  ) {
    super()
  }

  /** Reactive record of form elements validation data / Реактивный объект данных валидации элементов формы */
  readonly item = shallowRef<FormElementsData>({})

  /**
   * Checks if any native form element has a validation error.
   *
   * Проверяет, есть ли ошибка валидации в каком-либо нативном элементе формы.
   * @returns true if any element has an error / true, если есть ошибка в элементе
   */
  isError(): boolean {
    if (this.element.value) {
      return !this.element.value.checkValidity()
    }

    return Object.values(this.item.value).some(element => element.status === false)
  }

  /**
   * Returns current object of form element validation data.
   *
   * Возвращает текущий объект с данными валидации элементов формы.
   * @returns object with name to validation data mapping / объект сопоставления имени и данных валидации
   */
  get(): FormElementsData {
    return this.item.value
  }

  /**
   * Returns the value of a native form element by name.
   *
   * Возвращает значение нативного элемента формы по имени.
   * @param name element name / имя элемента
   * @returns element value or undefined / значение элемента или undefined
   */
  getValue(name: string): unknown {
    return Object.hasOwn(this.item.value, name)
      ? this.item.value[name]?.value
      : undefined
  }

  /**
   * Returns current object of form element values keyed by element name.
   *
   * Возвращает текущий объект со значениями элементов формы, где ключами являются имена элементов.
   * @returns object with name to value mapping / объект сопоставления имени и значения
   */
  getValues(): FormElementsValues {
    const values: FormElementsValues = {}

    for (const [name, item] of Object.entries(this.item.value)) {
      if (!isNull(item.value)) {
        this.setRecordValue(values, name, item.value)
      }
    }

    return values
  }

  /**
   * Sets the value of a native form element by name.
   *
   * Устанавливает значение нативного элемента формы по имени.
   * @param name element name / имя элемента
   * @param value new value / новое значение
   * @returns current instance / текущий экземпляр
   */
  set(name: string, value: unknown): this {
    const form = this.element.value

    if (form?.elements) {
      const element = form.elements.namedItem(name)

      if (setElementValue(element, value)) {
        this.update()
      }
    }

    return this
  }

  /**
   * Sets values for native form elements by name without altering omitted fields.
   *
   * Устанавливает значения для нативных элементов формы по имени без изменения неуказанных полей.
   * @param values object of element values keyed by name / объект значений элементов по имени
   * @returns current instance / текущий экземпляр
   */
  setValues(values: FormElementsValues): this {
    const form = this.element.value

    if (form?.elements) {
      let changed = false

      for (const [name, value] of Object.entries(values)) {
        const element = form.elements.namedItem(name)

        if (setElementValue(element, value)) {
          changed = true
        }
      }

      if (changed) {
        this.update()
      }
    }

    return this
  }

  /**
   * Sets values for all native form elements.
   * If a value is not provided for an element, clears it.
   *
   * Устанавливает значения для всех нативных элементов формы.
   * Если значение для элемента не передано, очищает его.
   * @param values object of element values keyed by name / объект значений элементов по имени
   * @returns current instance / текущий экземпляр
   */
  setValuesAll(values: FormElementsValues): this {
    const form = this.element.value

    if (form?.elements) {
      for (const control of Array.from(form.elements)) {
        if ('name' in control && control.name) {
          const name = String(control.name)
          const value = Object.hasOwn(values, name)
            ? values[name]
            : undefined

          setElementValue(control, value)
        }
      }
    }

    this.update()
    return this
  }

  /**
   * Updates cached reactive form elements data from the bound form DOM controls.
   *
   * Обновляет кешированные реактивные данные элементов формы из привязанных DOM-элементов управления.
   * @returns current instance / текущий экземпляр
   */
  readonly update = (): this => {
    const data: FormElementsData = {}
    const form = this.element.value

    if (form?.elements) {
      for (const control of Array.from(form.elements)) {
        if (this.isInput(control)) {
          this.setRecordValue(data, control.name, {
            value: this.getElementValue(control),
            validationMessage: control.validationMessage,
            validity: control.validity,
            status: control.checkValidity?.() ?? true
          })
        } else if (
          this.isInvalidUncheckedRadio(control)
          && !Object.hasOwn(data, control.name)
        ) {
          this.setRecordValue(data, control.name, {
            value: undefined,
            validationMessage: control.validationMessage,
            validity: control.validity,
            status: false
          })
        }
      }
    }

    this.item.value = data
    return this
  }

  /**
   * Resets native form elements.
   * Restores initial cached values if provided, or clears all elements.
   *
   * Сбрасывает нативные элементы формы.
   * Восстанавливает исходные закешированные значения, если они переданы, или очищает все элементы.
   * @param initialValues optional initial values to restore / опциональные исходные значения для восстановления
   * @returns current instance / текущий экземпляр
   */
  readonly reset = (initialValues?: FormElementsValues): this => {
    return this.setValuesAll(initialValues ?? {})
  }

  /**
   * Synchronizes initial native element state and starts watching the form DOM reference on mount.
   *
   * Синхронизирует начальное состояние нативных элементов и запускает наблюдение за DOM-ссылкой формы при монтировании.
   */
  override readonly onMounted = (): void => {
    this.update()

    this.stopWatch()
    this.registerWatch(
      watch(this.element, () => {
        this.update()
      })
    )
  }

  /**
   * Checks if the element is a supported input control for data collection.
   *
   * Проверяет, является ли элемент поддерживаемым элементом ввода для сбора данных.
   * @param input element to check / элемент для проверки
   * @returns true if the element is a collectible input control / true, если элемент является собираемым элементом ввода
   */
  protected isInput(input: Element): input is NativeFormControl {
    if (
      !(
        input instanceof HTMLInputElement
        || input instanceof HTMLTextAreaElement
        || input instanceof HTMLSelectElement
      )
      || !input.name
    ) {
      return false
    }

    if (
      input instanceof HTMLInputElement
      && (
        (input.type === 'radio' && !input.checked)
        || inArray<string>(IGNORED_INPUT_TYPES, input.type)
      )
    ) {
      return false
    }

    return true
  }

  /**
   * Checks if the element is an unchecked radio input with a validation error.
   *
   * Проверяет, является ли элемент невыбранной радиокнопкой с ошибкой валидации.
   * @param control element to check / элемент для проверки
   * @returns true if the element is an invalid unchecked radio input / true, если элемент является невалидной невыбранной радиокнопкой
   */
  protected isInvalidUncheckedRadio(control: Element): control is HTMLInputElement {
    return control instanceof HTMLInputElement
      && control.type === 'radio'
      && Boolean(control.name)
      && !control.checked
      && control.checkValidity?.() === false
  }

  /**
   * Returns the native value of a form control element.
   *
   * Возвращает нативное значение элемента управления формы.
   * @param input form control element / элемент управления формы
   * @returns element value / значение элемента
   */
  protected getElementValue(input: NativeFormControl): unknown {
    return input instanceof HTMLInputElement && input.type === 'checkbox'
      ? input.checked
      : input.value
  }

  /**
   * Assigns a key-value pair onto a plain result object while guarding against `'__proto__'` prototype mutation.
   *
   * Записывает пару ключ-значение в результирующий объект с защитой от мутации прототипа при ключе `'__proto__'`.
   * @param record target plain object / целевой объект
   * @param name property name / имя свойства
   * @param value value to assign / записываемое значение
   */
  protected setRecordValue<T extends Record<string, unknown>>(
    record: T,
    name: string,
    value: T[string]
  ): void {
    if (name === '__proto__') {
      Object.defineProperty(record, name, {
        value,
        enumerable: true,
        writable: true,
        configurable: true
      })
    } else {
      (record as Record<string, unknown>)[name] = value
    }
  }
}
