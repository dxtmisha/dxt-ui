import { isRef, ref, type Ref, watch, type WatchStopHandle } from 'vue'
import {
  executeFunctionRef,
  type RefOrNormalOrFunction,
  type RefType,
  setValues
} from '@dxtmisha/functional'

import { ModelInclude } from './ModelInclude'

import type { EventClickInclude } from './EventClickInclude'
import type { EventClickValue } from '../types/eventClickTypes'

/**
 * Class for managing the model value with a reactive reference and click handling.
 * It synchronizes the state using ModelInclude and listens for input value updates.
 * Supports single and multiple selection modes and respects the readonly flag.
 *
 * Класс для управления значением модели с реактивной ссылкой и обработкой клика.
 * Синхронизирует состояние с помощью ModelInclude и отслеживает обновления входного значения.
 * Поддерживает режимы одиночного и множественного выбора, а также учитывает флаг readonly.
 * @template [Value=unknown] model value type / тип значения модели
 */
export class ModelValueInclude<Value = unknown> {
  /** Model synchronization helper instance / Экземпляр помощника синхронизации модели */
  protected readonly model: ModelInclude<Value | undefined>

  /** Stop handle for the reactive inputValue watcher / Функция остановки реактивного наблюдателя inputValue */
  protected stopWatch?: WatchStopHandle

  /**
   * Constructor for initializing model value synchronization and click handling.
   *
   * Конструктор для инициализации синхронизации значения модели и обработки клика.
   * @param index unique identifier for the model emit / уникальный идентификатор для эмита модели
   * @param emits emit function for triggering events / функция эмитов для вызова событий
   * @param event click event handling class / класс для обработки событий клика
   * @param inputValue reference to the input value / ссылка на входное значение
   * @param readonly flag or function for readonly state / флаг или функция состояния только для чтения
   * @param multiple flag or function enabling multiple selection / флаг или функция множественного выбора
   */
  constructor(
    protected readonly index: string,
    protected readonly emits?: (...args: never[]) => unknown,
    protected readonly event?: EventClickInclude,
    protected readonly inputValue?: RefType<unknown> | Readonly<Ref<unknown>>,
    protected readonly readonly?: RefOrNormalOrFunction<boolean | undefined>,
    protected readonly multiple?: RefOrNormalOrFunction<boolean | undefined>
  ) {
    if (isRef(this.inputValue)) {
      this.value.value = this.inputValue.value as Value | undefined

      this.stopWatch = watch(
        this.inputValue,
        this.update
      )
    }

    this.model = new ModelInclude<Value | undefined>(this.index, this.emits, this.value)
  }

  /** Reactive reference to the model value / Реактивная ссылка на значение модели */
  readonly value = ref<Value>() as Ref<Value | undefined>

  /**
   * Checks if multiple selection is enabled.
   *
   * Проверяет, включен ли режим множественного выбора.
   * @returns true if multiple selection is enabled / true, если множественный выбор включен
   */
  readonly isMultiple = (): boolean => {
    return Boolean(executeFunctionRef(this.multiple))
  }

  /**
   * Checks if the model is in readonly state.
   *
   * Проверяет, находится ли модель в состоянии только для чтения.
   * @returns true if readonly / true, если только для чтения
   */
  readonly isReadonly = (): boolean => {
    return Boolean(executeFunctionRef(this.readonly))
  }

  /**
   * Returns the current model value.
   *
   * Возвращает текущее значение модели.
   * @returns current model value / текущее значение модели
   */
  readonly get = (): Value | undefined => {
    return this.value.value
  }

  /**
   * Sets the model value.
   *
   * Устанавливает значение модели.
   * @param value new model value / новое значение модели
   */
  readonly set = (value?: Value): void => {
    this.value.value = value
  }

  /**
   * Stops reactive watchers and releases model synchronization resources.
   *
   * Останавливает реактивные наблюдатели и освобождает ресурсы синхронизации модели.
   */
  destroy(): void {
    this.stopWatch?.()
    this.stopWatch = undefined
    this.model.destroy()
  }

  /**
   * Click event handler.
   * Updates the model value if a value option is provided and the component is not in a readonly state.
   *
   * Обработчик события клика.
   * Обновляет значение модели, если передан параметр значения и компонент не находится в состоянии только для чтения.
   * @param event native mouse click event / нативное событие клика мыши
   * @param options event click options / опции клика события
   */
  readonly onClick = (
    event: MouseEvent,
    options?: EventClickValue
  ): void => {
    if (
      options
      && 'value' in options
      && !this.isReadonly()
    ) {
      this.value.value = setValues(
        this.value.value,
        options.value,
        { multiple: this.isMultiple() }
      ) as Value
    }

    this.event?.onClick(event, options)
  }

  /**
   * Directly updates the model value with the given value.
   *
   * Напрямую обновляет значение модели переданным значением.
   * @param value new model value / новое значение модели
   */
  readonly onUpdate = (value: Value): void => {
    this.value.value = value
  }

  /**
   * Updates the internal model value from the input value reference.
   *
   * Обновляет внутреннее значение модели из ссылки на входное значение.
   */
  protected readonly update = (): void => {
    this.value.value = this.inputValue?.value as Value | undefined
  }
}
