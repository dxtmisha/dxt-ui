import { computed, ref, unref, watch } from 'vue'
import {
  anyToString,
  DesignLifecycleAbstract,
  executeFunctionRef,
  getLength,
  isFilled,
  isFunction,
  type NumberOrStringOrBoolean,
  type RefOrNormal,
  type RefOrNormalOrFunction,
  setValues,
  toArray,
  toNumber
} from '@dxtmisha/functional'

import type { FieldElementInclude } from './FieldElementInclude'

import type { FieldBasicExpose, FieldElementDom, FieldValueProps } from '../../types/fieldTypes'

/**
 * Class for working with input values.
 * It manages the reactive state of the input value, tracks whether the value is full,
 * handles conversions to other types, and coordinates updates between Vue props and internal state.
 *
 * Класс для работы со значениями инпута.
 * Управляет реактивным состоянием значения ввода, отслеживает полноту значения,
 * обрабатывает преобразования в другие типы и координирует обновления между Vue props и внутренним состоянием.
 */
export class FieldValueInclude<Value = any> extends DesignLifecycleAbstract {
  /** Current value / Текущее значение */
  readonly item = ref<Value>()

  /** Indicates if the value is complete / Указывает, полное ли значение */
  readonly isFull = ref<boolean>(true)

  /** Indicates if there are temporary values / Указывает, есть ли временные значения */
  protected readonly hasEdit = ref<boolean>(false)

  /**
   * Constructor for FieldValueInclude.
   *
   * Конструктор для FieldValueInclude.
   * @param props input data / входные данные
   * @param element function returning object for working with the input element / функция, возвращающая объект для работы с элементом ввода
   * @param original original values / оригинальные значения
   * @param isMultiple flag or function enabling multiple selection handling in setValues / флаг или функция включения множественного выбора в setValues
   * @param isValueVariant flag or function enabling valueVariant support / флаг или функция включения поддержки valueVariant
   * @param isZeroTrue flag or function treating numeric 0 and string '0' as filled values / флаг или функция, позволяющая считать числовой 0 и строку '0' заполненными значениями
   */
  constructor(
    protected readonly props: Readonly<FieldValueProps<Value> & { valueVariant?: NumberOrStringOrBoolean }>,
    protected readonly element?: () => FieldElementInclude | undefined,
    protected readonly original?: RefOrNormal<Value>,
    protected readonly isMultiple: RefOrNormalOrFunction<boolean | undefined> = true,
    protected readonly isValueVariant: RefOrNormalOrFunction<boolean | undefined> = false,
    protected readonly isZeroTrue: RefOrNormalOrFunction<boolean | undefined> = false
  ) {
    super()
    this.item.value = this.getOriginal()
  }

  /** Returns the current value if isFull is true / Возвращает текущее значение, если isFull истинно */
  readonly itemByFull = computed<Value | undefined>(() => {
    if (this.isFull.value) {
      if (executeFunctionRef(this.isValueVariant)) {
        return this.item.value ? (this.props.valueVariant as unknown as Value) : undefined
      }

      return this.item.value
    }

    return undefined
  })

  /**
   * Returns the current value of type boolean.
   *
   * Возвращает текущее значение типа boolean.
   * @returns boolean representation of the value / булево представление значения
   */
  get boolean(): boolean {
    if (executeFunctionRef(this.isZeroTrue)) {
      return this.item.value === 0 || isFilled(this.item.value, true)
    }

    return isFilled(this.item.value)
  }

  /**
   * Returns the length of the entered value.
   *
   * Возвращает длину введенного значения.
   * @returns length of the value / длина значения
   */
  get length(): number {
    return getLength(this.item.value)
  }

  /**
   * Returns the current value, converted to a number.
   *
   * Возвращает текущее значение, преобразованное в число.
   * @returns numeric representation of the value / числовое представление значения
   */
  get number(): number {
    if (this.boolean) {
      return toNumber(this.string)
    }

    return 0
  }

  /**
   * Returns the current value of type string.
   *
   * Возвращает текущее значение типа string.
   * @returns string representation of the value / строковое представление значения
   */
  get string(): string {
    return anyToString(this.item.value)
  }

  /**
   * Checks if there are values or temporary values.
   *
   * Проверяет, есть ли значения или временные значения.
   * @returns true if has values or temporary values / true, если есть значения или временные значения
   */
  is(): boolean {
    return this.hasEdit.value
      || this.boolean
      || Boolean(this.props.placeholder)
  }

  /**
   * Checks if there are any values.
   *
   * Проверяет, есть ли значения.
   * @returns true if has values / true, если есть значения
   */
  isValue(): boolean {
    return this.hasEdit.value || this.boolean
  }

  /**
   * Returns the current value.
   *
   * Возвращает текущее значение.
   * @returns current value / текущее значение
   */
  get(): Value | undefined {
    return this.item.value
  }

  /**
   * Returns the current value as an array.
   *
   * Возвращает текущее значение в виде массива.
   * @returns array of values / массив значений
   */
  getToArray(): Value[] {
    return toArray(this.item.value) as Value[]
  }

  /**
   * Changes the value.
   *
   * Изменяет значение.
   * @param value changeable value / изменяемое значение
   * @returns current instance / текущий экземпляр
   */
  set(value: unknown): this {
    return this.applyValue(value, true)
  }

  /**
   * Changes the value by the checked property.
   *
   * Изменяет значение по свойству checked.
   * @param event event object / объект события
   * @returns current instance / текущий экземпляр
   */
  setByChecked(event: Event): this {
    const input = event.target as HTMLInputElement | null

    if (input) {
      return this.set(input.checked)
    }

    return this
  }

  /**
   * Changes the values by the selected element.
   *
   * Изменяет значения по выбранному элементу.
   * @param eventValue event object or values / объект события или значения
   * @returns current instance / текущий экземпляр
   */
  setByEvent(eventValue: unknown): this {
    switch (typeof eventValue) {
      case 'object':
        if (eventValue) {
          const data = eventValue as Record<string, unknown>

          if (
            'value' in data
            && data.value !== undefined
          ) {
            this.applyValue(data.value, false)
          } else if ('target' in data) {
            const target = data.target as FieldElementDom | HTMLSelectElement | null | undefined

            if (target) {
              this.applyValue(
                this.isCheckbox(target)
                  ? target.checked
                  : target.value,
                false
              )
            }
          }

          if (
            'hasEdit' in data
            && data.hasEdit !== undefined
          ) {
            this.setHasEdit(Boolean(data.hasEdit))
          }

          if (
            'isFull' in data
            && data.isFull !== undefined
          ) {
            this.setFull(Boolean(data.isFull))
          }
        }

        break
      default:
        this.applyValue(eventValue, false)
        break
    }

    return this
  }

  /**
   * Changes the value for radio type.
   *
   * Изменяет значение для типа radio.
   * @param event event object / объект события
   * @returns current instance / текущий экземпляр
   */
  setByRadio(event: Event): this {
    const input = event.target as HTMLInputElement | null

    if (input) {
      const value = input.checked ? input.value : ''

      return this.set(value)
    }

    return this
  }

  /**
   * Changes the values by the selected element.
   *
   * Изменяет значения по выбранному элементу.
   * @param target selected element / выбранный элемент
   * @returns current instance / текущий экземпляр
   */
  setByTarget(target?: FieldElementDom | HTMLSelectElement | null): this {
    if (target) {
      return this.set(
        this.isCheckbox(target)
          ? target.checked
          : target.value
      )
    }

    return this
  }

  /**
   * Sets the isFull value.
   *
   * Устанавливает значение isFull.
   * @param isFull isFull value / значение isFull
   */
  setFull(isFull: boolean): void {
    this.isFull.value = isFull
  }

  /**
   * Sets the hasEdit value.
   *
   * Устанавливает значение hasEdit.
   * @param hasEdit hasEdit value / значение hasEdit
   */
  setHasEdit(hasEdit: boolean): void {
    this.hasEdit.value = hasEdit
  }

  /**
   * Sets the value to the original one.
   *
   * Устанавливает значение на оригинальное.
   * @returns current instance / текущий экземпляр
   */
  setToOriginal(): this {
    this.item.value = this.getOriginal()
    return this
  }

  /**
   * Sets the value for radio type.
   *
   * Устанавливает значение для типа radio.
   * @param value external value to compare with props.valueVariant / внешнее значение для сравнения с props.valueVariant
   * @returns current instance / текущий экземпляр
   */
  readonly setValueByRadio = (
    value: unknown
  ): this => {
    return this.set(value === this.props.valueVariant)
  }

  /**
   * Clear all values to the original ones.
   *
   * Очищает все значения до оригинальных.
   * @returns current instance / текущий экземпляр
   */
  clear(): this {
    this.item.value = unref(this.original)
    this.element?.()?.clear()

    this.hasEdit.value = false
    this.isFull.value = true

    return this
  }

  /**
   * Returns value properties for expose.
   *
   * Возвращает свойства значения для экспонирования.
   * @returns value expose object / объект экспонирования значения
   */
  readonly expose = (): Pick<FieldBasicExpose<Value | undefined>, 'value' | 'getValue' | 'setValue' | 'clear'> => {
    return {
      value: this.item,
      getValue: () => {
        return this.itemByFull.value
      },
      setValue: (value: Value | undefined) => {
        if (executeFunctionRef(this.isValueVariant)) {
          this.setValueByRadio(value)
        } else {
          this.set(value)
        }
      },
      clear: () => {
        this.clear()
      }
    }
  }

  /**
   * Lifecycle hook executed after component mounting.
   * Starts watching external value/modelValue props for synchronization.
   *
   * Хук жизненного цикла, выполняемый после монтирования компонента.
   * Запускает наблюдение за внешними пропсами value/modelValue для синхронизации.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch([
        () => this.props.value,
        () => this.props.modelValue
      ], this.update)
    )
  }

  /**
   * Is the selected type a checkbox.
   *
   * Является ли выбранный тип чекбокс.
   * @param target selected element / выбранный элемент
   * @returns true if target is checkbox / true, если элемент чекбокс
   */
  protected isCheckbox(target: FieldElementDom | HTMLSelectElement): target is HTMLInputElement {
    return target.type === 'checkbox'
  }

  /**
   * Checks if the value has actually been changed.
   *
   * Проверяет, было ли значение действительно изменено.
   * @param value value to check / значение для проверки
   * @returns true if there is difference / true, если значения различаются
   */
  protected isDifference(
    value: unknown = this.getOriginal()
  ): boolean {
    return this.toCompareString(this.item.value) !== this.toCompareString(value)
  }

  /**
   * Checks if the value is being edited.
   *
   * Проверяет, редактируется ли значение.
   * @param value value to check / значение для проверки
   * @returns true if value is edited / true, если значение редактируется
   */
  protected isEdit(value?: Value): boolean {
    return value !== undefined && this.isDifference(value)
  }

  /**
   * Checks whether a prop value is explicitly provided (truthy, numeric including 0, or boolean including false).
   *
   * Проверяет, задано ли значение пропса явно (истинное, числовое включая 0 или булево включая false).
   * @param value value to check / проверяемое значение
   * @returns true if value should be used as original / true, если значение следует использовать как исходное
   */
  protected isOriginalValue(value: unknown): boolean {
    return Boolean(value)
      || typeof value === 'number'
      || typeof value === 'boolean'
  }

  /**
   * Returns the original value.
   *
   * Возвращает оригинальное значение.
   * @returns original value / оригинальное значение
   */
  protected getOriginal(): Value | undefined {
    if (this.isOriginalValue(this.props.value)) {
      return this.props.value
    }

    if (this.isOriginalValue(this.props.modelValue)) {
      return this.props.modelValue
    }

    return unref(this.original)
  }

  /**
   * Updates the internal value and optionally forwards it to a wrapped element exposing `setValue`.
   *
   * Обновляет внутреннее значение и при необходимости передаёт его во вложенный элемент с методом `setValue`.
   * @param value changeable value / изменяемое значение
   * @param isSyncElement whether to sync the value back into the wrapped element / нужно ли синхронизировать значение обратно во вложенный элемент
   * @returns current instance / текущий экземпляр
   */
  protected applyValue(
    value: unknown,
    isSyncElement: boolean
  ): this {
    const multiple = Boolean(executeFunctionRef(this.isMultiple) && this.props.multiple)

    if (
      multiple
      || this.isDifference(value)
    ) {
      this.item.value = setValues(
        this.item.value,
        value as Value,
        {
          multiple,
          maxlength: toNumber(this.props.maxlength)
        }
      ) as Value

      if (isSyncElement) {
        const elementValue = this.element?.()?.getElement().value

        if (
          elementValue
          && 'setValue' in elementValue
          && isFunction(elementValue.setValue)
        ) {
          elementValue.setValue(this.item.value)
        }
      }
    }

    return this
  }

  /**
   * Changes the values to the original ones.
   *
   * Изменяет значения на оригинальные.
   */
  protected readonly update = (): void => {
    if (
      this.isEdit(this.props.value)
      || this.isEdit(this.props.modelValue)
    ) {
      this.setToOriginal()
      return
    }

    if (
      this.props.value === undefined
      && this.props.modelValue === undefined
      && this.isFull.value
    ) {
      const original = this.getOriginal()

      if (this.isDifference(original)) {
        this.item.value = original
      }
    }
  }

  /**
   * Converts a value to a lossless comparison string preserving whitespace, arrays, and booleans.
   *
   * Преобразует значение в точную строку сравнения с сохранением пробелов, массивов и булевых значений.
   * @param value value to convert / значение для преобразования
   * @returns comparison string / строка сравнения
   */
  protected toCompareString(value: unknown): string {
    return anyToString(value, {
      isArrayString: false,
      isBooleanString: true,
      trim: false
    })
  }
}
