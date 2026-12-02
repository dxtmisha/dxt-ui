import { mergeProps } from 'vue'
import {
  executeFunctionRef,
  getObjectNoUndefined,
  isFilledOrNumber,
  type RefOrNormalOrFunction
} from '@dxtmisha/functional'

import type { FieldTypeInclude } from './FieldTypeInclude'
import type { FieldPatternInclude } from './FieldPatternInclude'
import type { FieldInputModeInclude } from './FieldInputModeInclude'

import type { FieldAllProps } from '../../types/fieldTypes'

/** Input types eligible for numeric range constraint checking / Типы ввода, для которых применима числовая проверка диапазона */
const NUMERIC_CHECK_TYPES = /* #__PURE__ */ new Set([
  'text',
  'number',
  'number-format',
  'currency'
])

/** Base validation attributes / Базовые атрибуты валидации */
const BASE_ATTRIBUTES: readonly (keyof FieldAllProps)[] = [
  'type',
  'name',
  'required',
  'multiple',

  'step',
  'min',
  'max',

  'minlength',
  'maxlength',

  'accept',
  'pattern'
]

/** Input element attributes / Атрибуты элемента ввода */
const INPUT_ATTRIBUTES: readonly (keyof FieldAllProps)[] = [
  ...BASE_ATTRIBUTES,

  // Input
  'list',
  'capture',

  // Value
  'placeholder',

  // Basic
  'readonly',
  'disabled',
  'autofocus',
  'tabindex',
  'form',

  // UX
  'autocomplete',
  'autocapitalize',
  'inputMode',
  'enterKeyHint',
  'spellcheck',
  'autocorrect'
]

/** Textarea element attributes without `type` / Атрибуты элемента textarea без `type` */
const TEXTAREA_ATTRIBUTES: readonly (keyof FieldAllProps)[] = /* #__PURE__ */ INPUT_ATTRIBUTES.filter(
  attribute => attribute !== 'type'
)

/**
 * Class for assembling HTML attributes for field input, textarea, checkbox, and native validation elements.
 * Coordinates attribute extraction from field props with optional `FieldTypeInclude`,
 * `FieldPatternInclude`, and `FieldInputModeInclude` helpers, and merges custom `inputAttrs`.
 *
 * Класс для формирования HTML-атрибутов элементов input, textarea, checkbox и нативной валидации поля.
 * Координирует извлечение атрибутов из свойств поля с опциональными помощниками `FieldTypeInclude`,
 * `FieldPatternInclude` и `FieldInputModeInclude`, а также объединяет пользовательские `inputAttrs`.
 */
export class FieldAttributesInclude {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input data, ref, or function returning input data / входные данные, ref или функция, возвращающая входные данные
   * @param type function returning object for working with input type / функция, возвращающая объект для работы с типом ввода
   * @param pattern function returning object for working with checks by regular expressions /
   * функция, возвращающая объект для работы с проверкой по регулярным выражениям
   * @param inputMode function returning object for working with the keyboard / функция, возвращающая объект для работы с клавиатурой
   * @param typeDefault default value for type / значение по умолчанию для типа
   */
  constructor(
    protected readonly props: RefOrNormalOrFunction<Readonly<FieldAllProps>>,
    protected readonly type?: () => FieldTypeInclude | undefined,
    protected readonly pattern?: () => FieldPatternInclude | undefined,
    protected readonly inputMode?: () => FieldInputModeInclude | undefined,
    protected readonly typeDefault: string = 'text'
  ) {
  }

  /**
   * Returns base validation attributes for the field.
   *
   * Возвращает базовые атрибуты валидации для поля.
   * @returns data record / объект с данными
   */
  get list(): Record<string, any> {
    return this.getData(this.getAttributes())
  }

  /**
   * Returns attributes prepared for native constraint validation check.
   *
   * Возвращает атрибуты, подготовленные для нативной проверки ограничений валидации.
   * @returns data record / объект с данными
   */
  get listForCheck(): Record<string, any> {
    const props = this.getProps()
    const data = this.getData(this.getAttributes(), props)

    if (
      NUMERIC_CHECK_TYPES.has(String(data.type ?? ''))
      && (
        isFilledOrNumber(props.min)
        || isFilledOrNumber(props.max)
        || isFilledOrNumber(props.step)
      )
    ) {
      return {
        ...data,
        type: 'number'
      }
    }

    return data
  }

  /**
   * Returns data for the input element.
   *
   * Возвращает данные для элемента ввода.
   * @returns data record / объект с данными
   */
  get listForInput(): Record<string, any> {
    return this.getData(this.getInputAttributes())
  }

  /**
   * Returns data for the checkbox element.
   *
   * Возвращает данные для элемента checkbox.
   * @returns data record / объект с данными
   */
  get listForCheckbox(): Record<string, any> {
    const props = this.getProps()
    const data = this.getData(this.getInputAttributes(), props)
    const value = props.valueVariant

    if (value !== undefined) {
      return {
        ...data,
        value
      }
    }

    return data
  }

  /**
   * Returns data for the textarea element without the `type` attribute.
   *
   * Возвращает данные для элемента textarea без атрибута `type`.
   * @returns data record / объект с данными
   */
  get listForTextarea(): Record<string, any> {
    return this.getData(this.getTextareaAttributes())
  }

  /**
   * Returns properties resolving functions or refs if needed.
   *
   * Возвращает свойства, разрешая функции или ссылки при необходимости.
   * @returns properties object / объект свойств
   */
  protected getProps(): Readonly<FieldAllProps> {
    return executeFunctionRef(this.props)
  }

  /**
   * Returns the list of attributes to be set on the input element.
   *
   * Возвращает список атрибутов, которые нужно установить на элемент ввода.
   * @returns array of attribute keys / массив ключей атрибутов
   */
  protected getAttributes(): readonly (keyof FieldAllProps)[] {
    return BASE_ATTRIBUTES
  }

  /**
   * Returns the list of attributes to be set on the input element.
   *
   * Возвращает список атрибутов, которые нужно установить на элемент ввода.
   * @returns array of input attribute keys / массив ключей атрибутов ввода
   */
  protected getInputAttributes(): readonly (keyof FieldAllProps)[] {
    return INPUT_ATTRIBUTES
  }

  /**
   * Returns the list of attributes to be set on the textarea element.
   *
   * Возвращает список атрибутов, которые нужно установить на элемент textarea.
   * @returns array of textarea attribute keys / массив ключей атрибутов textarea
   */
  protected getTextareaAttributes(): readonly (keyof FieldAllProps)[] {
    return TEXTAREA_ATTRIBUTES
  }

  /**
   * Returns data for the specified attributes.
   *
   * Возвращает данные для указанных атрибутов.
   * @param attributes list of attributes / список атрибутов
   * @param props pre-resolved properties object / предварительно разрешённый объект свойств
   * @returns attribute values map / объект значений атрибутов
   */
  protected getData(
    attributes: readonly (keyof FieldAllProps)[],
    props: Readonly<FieldAllProps> = this.getProps()
  ): Record<string, any> {
    const data: Record<string, any> = {}
    const length = attributes.length
    let inputModeResolved = false
    let inputModeInstance: FieldInputModeInclude | undefined

    for (let index = 0; index < length; index++) {
      const attribute = attributes[index]

      if (attribute === undefined) {
        continue
      }

      let value: unknown

      switch (attribute) {
        case 'type': {
          const typeInstance = this.type?.()
          value = typeInstance ? typeInstance.item : (props.type || this.typeDefault)
          break
        }
        case 'pattern': {
          const patternInstance = this.pattern?.()
          value = patternInstance ? patternInstance.item : props.pattern
          break
        }
        case 'inputMode': {
          if (!inputModeResolved) {
            inputModeInstance = this.inputMode?.()
            inputModeResolved = true
          }

          value = inputModeInstance ? inputModeInstance.item : props.inputMode
          break
        }
        case 'autocomplete': {
          if (!inputModeResolved) {
            inputModeInstance = this.inputMode?.()
            inputModeResolved = true
          }

          value = inputModeInstance ? inputModeInstance.autocomplete : props.autocomplete
          break
        }
        default:
          value = props[attribute]
      }

      if (value !== undefined) {
        data[attribute] = value
      }
    }

    if (props.inputAttrs) {
      return mergeProps(data, getObjectNoUndefined(props.inputAttrs))
    }

    return data
  }
}
