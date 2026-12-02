import { ref } from 'vue'

/**
 * Class for managing password input visibility state.
 * Holds a reactive boolean flag toggled between hidden (`false`) and revealed (`true`) states.
 *
 * Класс для управления состоянием видимости поля пароля.
 * Хранит реактивный булев флаг, переключаемый между скрытым (`false`) и видимым (`true`) состояниями.
 */
export class FieldVisibilityInclude {
  /** Visibility state flag / Флаг состояния видимости */
  readonly item = ref<boolean>(false)

  /**
   * Toggles the visibility state flag.
   *
   * Переключает флаг состояния видимости.
   * @returns current instance / текущий экземпляр
   */
  toggle(): this {
    this.item.value = !this.item.value

    return this
  }
}
