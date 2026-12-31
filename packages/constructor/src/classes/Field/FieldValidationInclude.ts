import { computed, ref, type Ref } from 'vue'
import { isDomRuntime, isObject } from '@dxtmisha/functional'

import { FieldInputCheckInclude } from './FieldInputCheckInclude'

import type { FieldAttributesInclude } from './FieldAttributesInclude'
import type { FieldChangeInclude } from './FieldChangeInclude'
import type { FieldValueInclude } from './FieldValueInclude'
import type { FieldCodeInclude } from './FieldCodeInclude'
import type { FieldMatchInclude } from './FieldMatchInclude'

import {
  FIELD_GROUP_DEFAULT,
  type FieldAllProps,
  type FieldBasicExpose,
  type FieldValidationItem,
  type FieldValidationGetter
} from '../../types/fieldTypes'

/**
 * Class for coordinating reactive field validation state.
 * Combines explicit `props.validationMessage` overrides, manual/native `set()` updates
 * (including live `minLength` checks), native HTML5 constraint validation via `FieldInputCheckInclude`,
 * cross-field matching via `FieldMatchInclude`, and custom messages via `FieldCodeInclude`,
 * while deferring DOM checks until client mount for hydration-safe SSR.
 *
 * Класс для координации реактивного состояния валидации поля.
 * Объединяет явное переопределение `props.validationMessage`, ручные и нативные обновления через `set()`
 * (включая живую проверку `minLength`), нативную HTML5-валидацию через `FieldInputCheckInclude`,
 * проверку совпадений через `FieldMatchInclude` и пользовательские сообщения через `FieldCodeInclude`,
 * откладывая DOM-проверки до монтирования на клиенте для безопасной гидратации SSR.
 */
export class FieldValidationInclude {
  /** Internal validation state / Внутреннее состояние валидации */
  protected readonly validation = ref<FieldValidationItem>()

  /**
   * Returns the `constructorItems` entry that lazily creates FieldValidationInclude.
   *
   * Возвращает запись `constructorItems` для ленивого создания FieldValidationInclude.
   * @param props input data / входные данные
   * @param get access to field dependencies / доступ к зависимостям поля
   * @param isMounted component mount state / признак монтирования компонента
   * @param match access to the match dependency / доступ к зависимости проверки совпадения
   * @returns dependency description / описание зависимости
   */
  static getConstrItem(
    props: Readonly<FieldAllProps>,
    get: FieldValidationGetter,
    isMounted: Ref<boolean>,
    match?: () => FieldMatchInclude | undefined
  ): {
    item: typeof FieldValidationInclude
    parameters: () => ConstructorParameters<typeof FieldValidationInclude>
  } {
    return {
      item: FieldValidationInclude,
      parameters: () => [
        props,
        () => get('attributes'),
        () => get('value'),
        () => get('change'),
        () => get('code'),
        match,
        isMounted
      ]
    }
  }

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param attributes function returning object for working with input attributes / функция, возвращающая объект для работы с атрибутами ввода
   * @param value function returning object for value work / функция, возвращающая объект для работы со значениями
   * @param change function returning object for change state / функция, возвращающая объект для состояния изменения
   * @param code function returning object for error codes / функция, возвращающая объект для работы с кодами ошибок
   * @param match function returning object for match checking / функция, возвращающая объект для проверки совпадений
   * @param isMounted reactive mount status of the host component / реактивный статус монтирования компонента
   */
  constructor(
    protected readonly props: Readonly<FieldAllProps>,
    protected readonly attributes: () => FieldAttributesInclude,
    protected readonly value: () => FieldValueInclude,
    protected readonly change?: () => FieldChangeInclude | undefined,
    protected readonly code?: () => FieldCodeInclude | undefined,
    protected readonly match?: () => FieldMatchInclude | undefined,
    protected readonly isMounted?: Ref<boolean>
  ) {
  }

  /**
   * Returns error data.
   *
   * Возвращает данные об ошибке.
   */
  readonly item = computed<FieldValidationItem>(() => {
    const global = this.checkGlobal()

    if (global) {
      return global
    }

    const check = this.checkItem()
      ?? (this.isClient() ? this.match?.()?.check() : undefined)

    if (check) {
      return check
    }

    return this.getValidationItemNone()
  })

  /** Hidden input element for native validation / Скрытый input для нативной валидации */
  protected readonly input = computed<FieldInputCheckInclude | undefined>(
    () => {
      if (this.isClient()) {
        return new FieldInputCheckInclude(
          this.attributes().listForCheck,
          undefined,
          this.code
        )
      }

      return undefined
    }
  )

  /**
   * Returns error string.
   *
   * Возвращает строку об ошибке.
   * @returns validation message / текст ошибки
   */
  get message(): string {
    if (this.props.validationMessage) {
      return this.props.validationMessage
    }

    if (this.change?.()?.is() ?? true) {
      const data = this.item.value

      return data.validityMessage
        ?? data.validationMessage
        ?? ''
    }

    return ''
  }

  /**
   * Checks if there is an error.
   *
   * Проверяет, есть ли ошибка.
   * @returns true if has error / true, если есть ошибка
   */
  isError(): boolean {
    return !this.item.value.status
  }

  /**
   * Changes the validity data.
   *
   * Изменяет данные о валидности.
   * @param validation values for validity / значения для валидности
   * @returns current instance / текущий экземпляр
   */
  set(validation: Event | Record<string, unknown> | FieldValidationItem): this {
    if (!isObject(validation)) {
      this.validation.value = undefined
      return this
    }

    if (
      'status' in validation
      && 'validationMessage' in validation
      && 'value' in validation
    ) {
      this.validation.value = validation as FieldValidationItem
    } else if (
      'target' in validation
      && (
        (
          typeof HTMLInputElement !== 'undefined'
          && validation.target instanceof HTMLInputElement
        )
        || (
          typeof HTMLTextAreaElement !== 'undefined'
          && validation.target instanceof HTMLTextAreaElement
        )
      )
      && Number(validation.target.minLength) > -1
    ) {
      const check = this.input.value?.checkByInput(validation.target)

      this.validation.value = check && !check.status
        ? check
        : undefined
    } else {
      this.validation.value = undefined
    }

    return this
  }

  /**
   * Checks whether the element has constraints and satisfies them.
   *
   * Проверяет, имеет ли элемент ограничения и удовлетворяет ли им.
   * @returns true if satisfies constraints / true, если удовлетворяет ограничениям
   */
  readonly checkValidity = (): boolean => {
    return !this.isError()
  }

  /**
   * Returns validation properties for expose.
   *
   * Возвращает свойства валидации для экспонирования.
   * @returns validation expose object / объект экспонирования валидации
   */
  readonly expose = (): Pick<FieldBasicExpose, 'checkValidity' | 'getValidationMessage' | 'isChanged'> => {
    return {
      isChanged: () => this.change?.()?.is() ?? false,
      checkValidity: this.checkValidity,
      getValidationMessage: () => this.message
    }
  }

  /**
   * Checks whether client-side validation is active.
   *
   * Проверяет, активна ли клиентская валидация.
   * @returns true if mounted or running in DOM without explicit mount ref / true, если смонтирован или выполняется в DOM без явной ссылки монтирования
   */
  protected isClient(): boolean {
    return this.isMounted ? this.isMounted.value : isDomRuntime()
  }

  /**
   * Returns an empty validation item.
   *
   * Возвращает пустой элемент валидации.
   * @returns empty validation item / пустой элемент валидации
   */
  protected getValidationItemNone(): FieldValidationItem {
    return {
      group: FIELD_GROUP_DEFAULT,
      status: true,
      value: undefined
    }
  }

  /**
   * Checks the value using hidden input element.
   *
   * Проверяет значение с помощью скрытого input.
   * @param value value to check / значение для проверки
   * @returns validation item or undefined / элемент валидации или undefined
   */
  protected checkByInput(value: unknown): FieldValidationItem | undefined {
    return this.input.value?.check(value)
  }

  /**
   * Check for global data.
   *
   * Проверка для глобальных данных.
   * @returns validation item or undefined / элемент валидации или undefined
   */
  protected checkGlobal(): FieldValidationItem | undefined {
    if (this.props.validationMessage) {
      return {
        group: FIELD_GROUP_DEFAULT,
        status: false,
        validationMessage: this.props.validationMessage,
        value: this.value().item.value
      }
    }

    return this.validation.value
  }

  /**
   * Check for selected data.
   *
   * Проверка для выбранных данных.
   * @returns validation item or undefined / элемент валидации или undefined
   */
  protected checkItem(): FieldValidationItem | undefined {
    const rawValues = this.value().getToArray()
    const values = rawValues.length > 0 ? rawValues : ['']

    for (const value of values) {
      const check = this.checkByInput(value)

      if (
        check
        && !check.status
      ) {
        return check
      }
    }

    return undefined
  }
}
