import {
  anyToString,
  createElement,
  ErrorCenter,
  executeFunction,
  isFilled,
  isObjectNotArray,
  isString,
  toArray
} from '@dxtmisha/functional'

import { CONSTRUCTOR_ERROR_GROUP } from '../../types/errorTypes'

import type { FieldCodeInclude } from './FieldCodeInclude'

import {
  FIELD_GROUP_DEFAULT,
  type FieldElementDom,
  type FieldPatternElement,
  type FieldPatternItemOrFunction,
  type FieldValidationItem
} from '../../types/fieldTypes'

/**
 * The class creates hidden input and runs native validation for pattern.
 *
 * Класс создаёт скрытый input и выполняет нативную валидацию по паттерну.
 */
export class FieldInputCheckInclude<Value = unknown> {
  /**
   * Returns the default group name.
   *
   * Возвращает название группы по умолчанию.
   * @returns group name / название группы
   */
  static getGroupDefault(): string {
    return FIELD_GROUP_DEFAULT
  }

  /** Hidden input element for native validation / Скрытый input для нативной валидации */
  readonly input: HTMLInputElement | undefined

  /**
   * Constructor
   *
   * Конструктор
   * @param pattern property for verification / свойство для проверки
   * @param group group name / название группы
   * @param code function returning object for error codes / функция, возвращающая объект для работы с кодами ошибок
   */
  constructor(
    readonly pattern: FieldPatternItemOrFunction,
    readonly group: string = FIELD_GROUP_DEFAULT,
    protected readonly code?: () => FieldCodeInclude | undefined
  ) {
    this.input = createElement<HTMLInputElement>(
      undefined,
      'input',
      this.getAttributes()
    )
  }

  /**
   * Runs validation and returns result.
   *
   * Выполняет проверку и возвращает результат.
   * @param value value to check / значение для проверки
   * @returns validation item data / данные элемента валидации
   */
  check(value: Value): FieldValidationItem {
    const input = this.input

    if (input) {
      if (this.isCheckable(input)) {
        input.checked = Boolean(value)
        return this.checkByInput(input, value)
      }

      if (input.type === 'file') {
        return this.checkFile(input, value)
      }

      input.value = anyToString(value)
      return this.checkByInput(input, value)
    }

    return {
      group: this.group,
      status: true,
      value
    }
  }

  /**
   * Runs validation by input and returns result.
   *
   * Выполняет проверку по инпуту и возвращает результат.
   * @param input input element / элемент инпута
   * @param value checked value / проверяемое значение
   * @returns validation item data / данные элемента валидации
   */
  checkByInput(
    input: FieldElementDom,
    value?: Value
  ): FieldValidationItem {
    return {
      group: this.group,
      input,
      status: input.checkValidity(),
      validationMessage: input.validationMessage,
      validity: input.validity,
      validityMessage: this.code?.()?.get(input.validity),
      required: input.required,
      pattern: this.pattern,
      value: value ?? (this.isCheckable(input) ? input.checked : input.value)
    }
  }

  /**
   * Checks whether the input element uses the `checked` property (checkbox or radio).
   *
   * Проверяет, использует ли элемент ввода свойство `checked` (checkbox или radio).
   * @param input input element / элемент инпута
   * @returns true if input is checkbox or radio / true, если элемент — checkbox или radio
   */
  protected isCheckable(input: FieldElementDom): input is HTMLInputElement & { type: 'checkbox' | 'radio' } {
    return 'checked' in input
      && (
        input.type === 'checkbox'
        || input.type === 'radio'
      )
  }

  /**
   * Checks whether the value represents a non-empty file, URL string, or FieldFileValue reference.
   *
   * Проверяет, содержит ли значение непустой файл, URL-строку или объект FieldFileValue.
   * @param value checked value / проверяемое значение
   * @param files extracted File instances / извлечённые экземпляры File
   * @returns true if a file or non-empty reference is present / true, если файл или непустая ссылка присутствует
   */
  protected hasFileValue(
    value: Value,
    files: readonly File[]
  ): boolean {
    if (files.length > 0) {
      return true
    }

    if (!value) {
      return false
    }

    for (const item of toArray(value)) {
      if (
        isString(item)
        && isFilled(item)
      ) {
        return true
      }

      if (
        isObjectNotArray(item)
        && 'value' in item
        && isString(item.value)
        && isFilled(item.value)
      ) {
        return true
      }
    }

    return false
  }

  /**
   * Returns attributes for internal input.
   *
   * Возвращает атрибуты для внутреннего инпута.
   * @returns element attributes / атрибуты элемента
   */
  protected getAttributes(): FieldPatternElement {
    const pattern = this.pattern

    if (isFilled(pattern, true)) {
      const attributes = executeFunction(pattern)

      if (isFilled(attributes, true)) {
        if (isString(attributes)) {
          return { pattern: attributes }
        }

        return attributes
      }
    }

    return {}
  }

  /**
   * Runs validation for file input and returns result.
   *
   * Выполняет проверку для файлового инпута и возвращает результат.
   * @param input file input element / элемент файлового инпута
   * @param value checked value / проверяемое значение
   * @returns validation item data / данные элемента валидации
   */
  protected checkFile(
    input: HTMLInputElement,
    value: Value
  ): FieldValidationItem {
    let hasReference = false

    try {
      if (
        typeof FileList !== 'undefined'
        && value instanceof FileList
      ) {
        input.files = value
      } else {
        const files = this.extractFiles(value)

        if (
          files.length > 0
          && typeof DataTransfer !== 'undefined'
        ) {
          const dataTransfer = new DataTransfer()

          files.forEach((file) => {
            dataTransfer.items.add(file)
          })

          input.files = dataTransfer.files
        } else {
          input.value = ''
          hasReference = this.hasFileValue(value, files)
        }
      }
    } catch {
      ErrorCenter.on({
        group: CONSTRUCTOR_ERROR_GROUP,
        code: 'field-input-check-file'
      })
    }

    const result = this.checkByInput(input, value)

    if (
      hasReference
      && result.validity?.valueMissing
    ) {
      return {
        ...result,
        status: true,
        validationMessage: '',
        validityMessage: undefined
      }
    }

    return result
  }

  /**
   * Extracts native File instances from File, FieldFileValue, or array values.
   *
   * Извлекает нативные экземпляры File из File, FieldFileValue или массивов.
   * @param value checked value / проверяемое значение
   * @returns extracted File instances / извлечённые экземпляры File
   */
  protected extractFiles(value: Value): File[] {
    if (
      !value
      || typeof File === 'undefined'
    ) {
      return []
    }

    const files: File[] = []

    for (const item of toArray(value)) {
      if (item instanceof File) {
        files.push(item)
      } else if (
        isObjectNotArray(item)
        && 'file' in item
        && item.file instanceof File
      ) {
        files.push(item.file)
      }
    }

    return files
  }
}
