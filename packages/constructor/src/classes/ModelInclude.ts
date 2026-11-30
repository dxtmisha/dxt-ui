import { isReadonly, isRef, type Ref, watch, type WatchStopHandle } from 'vue'
import {
  type ConstrBind,
  isFunction,
  type RefType,
  toCamelCase,
  toCamelCaseFirst
} from '@dxtmisha/functional'

/**
 * Class for managing model synchronization and event emission.
 * Handles two-way data binding with reactive values and emits update events.
 *
 * Класс для управления синхронизацией модели и испусканием событий.
 * Обрабатывает двустороннюю привязку данных с реактивными значениями и испускает события обновления.
 * @template [Value=string] model value type / тип значения модели
 */
export class ModelInclude<Value = string> {
  /** Normalized camelCase model index name / Нормализованное имя индекса модели в camelCase */
  protected readonly nameCamelCase: string

  /** Model prop name with `model` prefix in camelCase / Имя свойства модели с префиксом `model` в camelCase */
  protected readonly nameModel: string

  /** Stop handle for the reactive syncValue watcher / Функция остановки реактивного наблюдателя syncValue */
  protected stopWatch?: WatchStopHandle

  /**
   * Constructor for initializing model synchronization and event emission.
   *
   * Конструктор для инициализации синхронизации модели и испускания событий.
   * @param index the index key for the model property / ключ индекса для свойства модели
   * @param emits function to emit events / функция для испускания событий
   * @param syncValue reactive value to synchronize / реактивное значение для синхронизации
   */
  constructor(
    protected readonly index: string,
    protected readonly emits?: (...args: never[]) => unknown,
    protected readonly syncValue?: RefType<Value> | Readonly<Ref<Value>>
  ) {
    this.nameCamelCase = toCamelCase(index)
    this.nameModel = `model${toCamelCaseFirst(index)}`

    if (isRef(syncValue)) {
      this.stopWatch = watch(syncValue, (newValue: Value) => {
        this.emit(newValue)
      })
    }
  }

  /**
   * Type guard to check if syncValue is a mutable Ref.
   * Returns true if syncValue is a reference and not readonly.
   *
   * Проверка типа, является ли syncValue изменяемым Ref.
   * Возвращает true, если syncValue является ссылкой и не readonly.
   * @returns type predicate indicating syncValue is a mutable Ref / предикат типа, указывающий, что syncValue — изменяемый Ref
   */
  isValue(): this is { syncValue: Ref<Value> } {
    return isRef(this.syncValue)
      && !isReadonly(this.syncValue)
  }

  /**
   * Generates binding object for v-model integration.
   * Creates properties for two-way data binding with model and update handlers.
   *
   * Генерирует объект привязок для интеграции v-model.
   * Создает свойства для двусторонней привязки данных с обработчиками модели и обновления.
   * @returns object with model value and update handlers / объект со значением модели и обработчиками обновления
   */
  getBinds(): ConstrBind {
    if (this.isValue()) {
      return {
        [this.nameModel]: this.syncValue.value,
        [`onUpdate:${this.nameCamelCase}`]: this.update,
        [`onUpdate:${this.nameModel}`]: this.update
      }
    }

    return {}
  }

  /**
   * Updates the synchronized value.
   * Sets the value of the reactive reference if it's a mutable Ref.
   *
   * Обновляет синхронизированное значение.
   * Устанавливает значение реактивной ссылки, если это изменяемый Ref.
   * @param value the new value to set / новое значение для установки
   */
  readonly update = (value: Value): void => {
    if (this.isValue()) {
      this.syncValue.value = value
    }
  }

  /**
   * Stops the reactive watcher on syncValue and releases resources.
   *
   * Останавливает реактивный наблюдатель за syncValue и освобождает ресурсы.
   */
  destroy(): void {
    this.stopWatch?.()
    this.stopWatch = undefined
  }

  /**
   * Emits an event to update the model value.
   * Triggers the corresponding update event with the new value.
   *
   * Испускает событие для обновления значения модели.
   * Запускает соответствующее событие обновления с новым значением.
   * @param value the new value to set / новое значение для установки
   */
  emit(value: Value): void {
    if (isFunction(this.emits)) {
      const emits = this.emits as (event: string, value: Value) => void

      emits(`update:${this.nameCamelCase}`, value)
      emits(`update:${this.nameModel}`, value)
    }
  }
}
