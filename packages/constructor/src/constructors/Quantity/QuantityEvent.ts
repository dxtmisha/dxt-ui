import { ref, type Ref } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional'

import type { EnabledInclude } from '../../classes/EnabledInclude'
import type { FieldValidationItem } from '../../types/fieldTypes'
import type { MaskExpose } from '../Mask'
import type { QuantityState } from './QuantityState'

/**
 * Handles pointer, mask, input, and keyboard interactions for Quantity.
 *
 * Обрабатывает клики, маску, ввод текста и клавиатурное управление для Quantity.
 */
export class QuantityEvent {
  /** Exposed instance reference of the embedded Mask component / Ссылка на экземпляр встроенного компонента Mask */
  readonly maskElement = ref<MaskExpose | undefined>(undefined)

  /**
   * Constructor.
   *
   * Конструктор.
   * @param element root element ref / ссылка на корневой элемент
   * @param enabled enabled state getter / геттер состояния активности
   * @param state quantity state getter / геттер состояния количества
   */
  constructor(
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly enabled: () => EnabledInclude,
    protected readonly state: () => QuantityState
  ) {
  }

  /**
   * Moves focus to the primary interactive element inside the root container.
   *
   * Переводит фокус на основной интерактивный элемент внутри корневого контейнера.
   */
  focus(): void {
    if (!isDomRuntime()) {
      return
    }

    if (this.maskElement.value) {
      this.maskElement.value.toFocus()
      return
    }

    if (!this.element.value) {
      return
    }

    const target = this.element.value.querySelector<HTMLElement>(
      'input:not(:disabled), button:not(:disabled)'
    )

    target?.focus()
  }

  /**
   * Handles add-to-cart button click.
   *
   * Обрабатывает клик по кнопке добавления в корзину.
   */
  readonly onAdd = (): void => {
    if (!this.enabled().isEnabled) {
      return
    }

    this.state().add()
  }

  /**
   * Prevents negative sign characters on mobile and desktop beforeinput events.
   *
   * Блокирует ввод знака минуса в событии beforeinput на мобильных и десктопных клавиатурах.
   * @param event native beforeinput event / нативное событие beforeinput
   */
  readonly onBeforeinput = (event: InputEvent): void => {
    if (!this.enabled().isEnabled) {
      event.preventDefault()
      return
    }

    if (
      event.data
      && (event.data.includes('-') || event.data.includes('\u2212'))
    ) {
      event.preventDefault()
    }
  }

  /**
   * Commits the typed value when the editable input loses focus.
   *
   * Фиксирует введённое значение при потере фокуса полем ввода.
   */
  readonly onBlur = (): void => {
    this.state().commitDraft()
    this.syncMask()
  }

  /**
   * Handles decrement/delete button click.
   *
   * Обрабатывает клик по кнопке уменьшения/удаления.
   */
  readonly onDecrement = (): void => {
    if (!this.enabled().isEnabled) {
      return
    }

    this.state().decrement()
  }

  /**
   * Selects the input content on focus for quick replacement.
   *
   * Выделяет содержимое поля при получении фокуса для быстрого перезаписывания.
   * @param event native focus event / нативное событие фокуса
   */
  readonly onFocus = (event: FocusEvent): void => {
    const target = event.target

    if (target instanceof HTMLInputElement) {
      target.select()
    }
  }

  /**
   * Handles increment button click.
   *
   * Обрабатывает клик по кнопке увеличения.
   */
  readonly onIncrement = (): void => {
    if (!this.enabled().isEnabled) {
      return
    }

    this.state().increment()
  }

  /**
   * Tracks raw user typing inside the native fallback editable input.
   *
   * Отслеживает ввод пользователя в нативном запасном поле ввода.
   * @param event native input event / нативное событие ввода
   */
  readonly onInput = (event: Event): void => {
    const target = event.target

    if (target instanceof HTMLInputElement) {
      this.state().setDraft(target.value)
    }
  }

  /**
   * Handles spinbutton keyboard navigation and draft commit/cancel keys.
   *
   * Обрабатывает клавиатурную навигацию spinbutton и клавиши подтверждения/отмены ввода.
   * @param event native keyboard event / нативное событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      !this.enabled().isEnabled
      || event.isComposing
      || event.key === 'Process'
    ) {
      return
    }

    if (event.key === '-' || event.key === '\u2212' || event.key === '+') {
      event.preventDefault()
      return
    }

    const state = this.state()

    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault()
        state.increment()
        this.syncMask()
        break
      case 'ArrowDown':
        event.preventDefault()
        state.decrement()
        this.syncMask()
        break
      case 'Home': {
        event.preventDefault()
        const lowerValue = state.isRemovable() ? 0 : state.getMin()
        state.setValue(lowerValue, 'input')
        this.syncMask()
        break
      }
      case 'End': {
        const max = state.getMax()

        if (max !== undefined) {
          event.preventDefault()
          state.setValue(max, 'input')
          this.syncMask()
        }
        break
      }
      case 'Enter':
        event.preventDefault()
        state.commitDraft()
        this.syncMask()
        break
      case 'Escape':
        event.preventDefault()
        state.cancelDraft()
        this.syncMask()
        break
    }
  }

  /**
   * Commits and synchronizes the masked value on Mask blur.
   *
   * Фиксирует и синхронизирует значение маски при потере фокуса.
   */
  readonly onMaskBlur = (): void => {
    this.state().commitDraft()
    this.syncMask()
  }

  /**
   * Tracks sanitized value updates emitted by the embedded Mask component.
   *
   * Отслеживает очищенные обновления значения от встроенного компонента Mask.
   * @param _event native input event / нативное событие ввода
   * @param item mask validation payload / объект валидации маски
   */
  readonly onMaskInput = (_event: InputEvent, item: FieldValidationItem): void => {
    const raw = item.value !== undefined && item.value !== null
      ? String(item.value)
      : ''
    const cleaned = raw.replace(/[-\u2212]+/g, '')
    const basicValue = this.maskElement.value?.getValueBasic() ?? ''

    if (
      cleaned !== raw
      || basicValue.includes('-')
      || basicValue.includes('\u2212')
    ) {
      this.syncMaskValue(cleaned)
    }

    this.state().setDraft(cleaned)
  }

  /**
   * Synchronizes the embedded Mask display with the current committed state value.
   *
   * Синхронизирует отображение встроенной Mask с текущим зафиксированным значением.
   */
  syncMask(): void {
    this.syncMaskValue(String(this.state().getValue()))
  }

  /**
   * Pushes a string value directly into the embedded Mask instance when mounted.
   *
   * Передаёт строковое значение напрямую в экземпляр встроенной Mask, если он смонтирован.
   * @param value text value to display / строковое значение для отображения
   */
  protected syncMaskValue(value: string): void {
    this.maskElement.value?.setValue(value)
  }
}
