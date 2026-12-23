import { watch } from 'vue'
import type { ConstrEmit } from '@dxtmisha/functional'

import { FieldEventInclude } from '../../classes/Field/FieldEventInclude'

import type { FieldChangeInclude } from '../../classes/Field/FieldChangeInclude'
import type { FieldFormInclude } from '../../classes/Field/FieldFormInclude'
import type { FieldValidationInclude } from '../../classes/Field/FieldValidationInclude'
import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import type { ModelInclude } from '../../classes/ModelInclude'
import type { InputPhoneData } from './InputPhoneData'

import type { FieldAllProps, FieldBasicEmits, FieldValidationItem } from '../../types/fieldTypes'

/**
 * Event manager for the InputPhone component.
 * Extends FieldEventInclude to enrich emitted event payloads with resolved phone metadata (`detail`)
 * and synchronize dedicated `v-model:e164` and `v-model:digits` bindings.
 *
 * Менеджер событий для компонента InputPhone.
 * Расширяет FieldEventInclude, добавляя контекст метаданных телефона (`detail`) в события
 * и синхронизируя отдельные модели `v-model:e164` и `v-model:digits`.
 */
export class InputPhoneEvent extends FieldEventInclude {
  /** Whether the main model value has already been emitted / Было ли уже отправлено основное значение модели */
  protected hasEmittedValue: boolean = false

  /** Whether the E.164 model value has already been emitted / Было ли уже отправлено значение модели E.164 */
  protected hasEmittedE164: boolean = false

  /** Whether the digits model value has already been emitted / Было ли уже отправлено значение модели цифр */
  protected hasEmittedDigits: boolean = false

  /** Last emitted main model value / Последнее отправленное основное значение модели */
  protected lastEmittedValue?: unknown

  /** Last emitted E.164 model value / Последнее отправленное значение модели E.164 */
  protected lastEmittedE164?: string

  /** Last emitted digits model value / Последнее отправленное значение модели цифр */
  protected lastEmittedDigits?: string

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param change function returning object for working with data change label / функция, возвращающая объект для работы с меткой об изменении данных
   * @param value function returning object for working with values / функция, возвращающая объект для работы со значениями
   * @param data function returning phone data manager / функция, возвращающая менеджер данных телефона
   * @param validation function returning object for working with validity / функция, возвращающая объект для работы с валидностью
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param form function returning object for working with the form element context / функция, возвращающая объект для работы с контекстом элемента формы
   * @param modelE164 function returning E.164 model manager / функция, возвращающая менеджер модели E.164
   * @param modelDigits function returning digits model manager / функция, возвращающая менеджер модели цифр номера
   */
  constructor(
    props: Readonly<FieldAllProps>,
    change: () => FieldChangeInclude,
    value: () => FieldValueInclude,
    protected readonly data: () => InputPhoneData,
    validation?: () => FieldValidationInclude,
    emits?: ConstrEmit<FieldBasicEmits>,
    form?: () => FieldFormInclude,
    protected readonly modelE164?: () => ModelInclude<string | undefined>,
    protected readonly modelDigits?: () => ModelInclude<string | undefined>
  ) {
    super(
      props,
      change,
      value,
      validation,
      emits,
      form
    )
  }

  /** Callback after component mounting / Обработчик после монтирования компонента */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        this.value().itemByFull,
        (newValue) => {
          if (
            !this.hasEmittedValue
            || !Object.is(this.lastEmittedValue, newValue)
          ) {
            this.hasEmittedValue = true
            this.lastEmittedValue = newValue
            this.model.emit(newValue)
          }
        }
      ),
      watch(
        this.data().e164,
        (newValue) => {
          if (
            !this.hasEmittedE164
            || !Object.is(this.lastEmittedE164, newValue)
          ) {
            this.hasEmittedE164 = true
            this.lastEmittedE164 = newValue
            this.modelE164?.().emit(newValue)
          }
        }
      ),
      watch(
        this.data().digits,
        (newValue) => {
          if (
            !this.hasEmittedDigits
            || !Object.is(this.lastEmittedDigits, newValue)
          ) {
            this.hasEmittedDigits = true
            this.lastEmittedDigits = newValue
            this.modelDigits?.().emit(newValue)
          }
        }
      )
    )
  }

  /**
   * Returns input data enriched with resolved phone metadata in `detail`.
   *
   * Возвращает данные ввода, обогащённые метаданными телефона в поле `detail`.
   * @returns validation item data / данные элемента валидации
   */
  protected override getData(): FieldValidationItem {
    const data = super.getData()

    return {
      ...data,
      detail: {
        ...this.data().getDetail(),
        ...this.props.detail
      }
    }
  }

  /**
   * Emits updates for main model value as well as `v-model:e164` and `v-model:digits`,
   * recording the emitted values so reactive watchers do not emit duplicates.
   *
   * Испускает обновления основной модели, а также `v-model:e164` и `v-model:digits`,
   * запоминая отправленные значения, чтобы реактивные наблюдатели не дублировали события.
   */
  protected override emitModel(): void {
    const nextValue = this.value().itemByFull.value

    this.hasEmittedValue = true
    this.lastEmittedValue = nextValue
    super.emitModel()

    if (this.modelE164) {
      const nextE164 = this.data().e164.value
      this.hasEmittedE164 = true
      this.lastEmittedE164 = nextE164
      this.modelE164().emit(nextE164)
    }

    if (this.modelDigits) {
      const nextDigits = this.data().digits.value
      this.hasEmittedDigits = true
      this.lastEmittedDigits = nextDigits
      this.modelDigits().emit(nextDigits)
    }
  }
}
