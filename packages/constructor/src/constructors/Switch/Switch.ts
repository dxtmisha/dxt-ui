import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { AriaList } from '../../types/ariaTypes'
import { Checkbox } from '../Checkbox'

/**
 * Class representing the Switch component business logic and state management.
 * Inherits checkbox input handling, selection synchronization, validation, labels, icons, and interactions,
 * and exposes switch-specific ARIA attributes via `aria`.
 *
 * Класс, представляющий бизнес-логику и управление состоянием компонента Switch.
 * Наследует обработку ввода флажка, синхронизацию выбора, валидацию, метки, иконки и взаимодействия,
 * а также предоставляет специфичные для переключателя ARIA-атрибуты через `aria`.
 */
export class Switch extends Checkbox {
  /**
   * Returns ARIA attributes for the native switch input element.
   *
   * Возвращает ARIA-атрибуты для нативного элемента ввода переключателя.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('switch'),
      ...AriaStaticInclude.readonly(Boolean(this.props.readonly)),
      ...AriaStaticInclude.invalid(this.i('validation').isError()),
      ...this.callInstance('progress', item => item.aria.value)
    }
  }
}
