// ai-none

import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  ErrorCenter,
  eventStopPropagation,
  getClipboardData,
  isMetaKey
} from '@dxtmisha/functional'

import type { InputCodeItemGo } from './InputCodeItemGo'
import type { InputCodeItemValue } from './InputCodeItemValue'

import type { InputCodeItemEmits } from './types'
import { defaultsInputCodeItem, type InputCodeItemProps } from './props'

/**
 * Class for handling events.
 *
 * Класс для работы с событиями.
 */
export class InputCodeItemEvent extends DesignLifecycleAbstract {
  /**
   * Constructor
   *
   * Конструктор
   * @param props input property / входное свойство
   * @param go getter for movement controller / геттер контроллера перемещения
   * @param value getter for input value manager / геттер менеджера значения ввода
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   */
  constructor(
    protected readonly props: Readonly<InputCodeItemProps>,
    protected readonly go: () => InputCodeItemGo,
    protected readonly value: () => InputCodeItemValue,
    protected readonly emits?: ConstrEmit<InputCodeItemEmits>
  ) {
    super()
  }

  /**
   * Click event handler.
   *
   * Обработчик события клика.
   */
  readonly onClick = (): void => {
    if (this.value().is()) {
      this.go().focusToNextEmpty()
    }
  }

  /**
   * Applies the confirmed IME text or restores the cell after cancellation.
   *
   * Применяет подтверждённый текст IME или восстанавливает ячейку после отмены.
   * @param event composition completion event / событие завершения композиции
   */
  readonly onCompositionend = (event: CompositionEvent): void => {
    const input = event.target as HTMLInputElement

    if (event.data) {
      this.commit(input, event.data)
    } else {
      input.value = this.value().get()
    }
  }

  /**
   * Focus event handler.
   *
   * Обработчик события фокуса.
   */
  readonly onFocus = (): void => {
    this.emits?.('focus', this.getIndex())

    if (this.value().is()) {
      this.go().selection()
    } else {
      this.go().focusToPreviousEmpty()
    }
  }

  /**
   * Event for character change.
   *
   * Событие для изменения символа.
   * @param event invoked event / вызываемое событие
   */
  readonly onInput = (event: InputEvent): void => {
    if (event.isComposing) {
      return
    }

    const input = event.target as HTMLInputElement

    if (event.inputType !== 'insertFromComposition' || input.value !== this.value().get()) {
      const text = event.inputType === 'insertText' && event.data
        ? event.data
        : input.value

      this.commit(input, text)
    }
  }

  /**
   * Keyboard key press event listener.
   *
   * Обработчик нажатия клавиши.
   * @param event invoked event / вызываемое событие
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      event.isComposing
      || isMetaKey(event)
    ) {
      return
    }

    switch (event.key) {
      case 'Tab':
        return
      case 'Backspace':
        event.preventDefault()
        this.backspace()
        return
      case 'ArrowLeft':
        this.go().focusToPrevious()
        event.preventDefault()
        return
      case 'ArrowRight':
        this.go().focusToNext()
        event.preventDefault()
        return
    }

    if (this.isMatch(event.key)) {
      return
    }

    eventStopPropagation(event)
  }

  /**
   * Intercepting the event of data insertion from the buffer.
   *
   * Перехват события вставки данных из буфера.
   * @param event invoked event / вызываемое событие
   */
  readonly onPaste = (event: ClipboardEvent): void => {
    getClipboardData(event)
      .then((data) => {
        this.emits?.('paste', this.getIndex(), data)
      })
      .catch((error) => {
        ErrorCenter.on({ group: 'clipboard', code: 'error', details: error })
      })

    eventStopPropagation(event)
  }

  /**
   * Checks if the input character is valid.
   *
   * Проверяет, подходит ли символ ввода.
   * @param key symbol that needs to be added / символ, который необходимо добавить
   * @returns status / статус
   */
  protected isMatch(key?: string): boolean {
    const match = this.props.match ?? defaultsInputCodeItem.match

    return key?.length === 1 && key.search(match) !== -1
  }

  /**
   * Returns the component identifier.
   *
   * Возвращает идентификатор компонента.
   * @returns identifier / идентификатор
   */
  protected getIndex(): string | number {
    return this.props.index ?? 'none'
  }

  /**
   * Clears the active cell before moving focus. The group shifts remaining
   * characters on backspace before collecting the updated code on input.
   *
   * Очищает текущую ячейку до перевода фокуса. Группа сдвигает оставшиеся
   * символы по событию backspace до сборки обновлённого кода по событию input.
   */
  protected backspace(): void {
    const value = this.value()

    if (value.is()) {
      const index = this.getIndex()

      value.reset()
      this.emits?.('backspace', index)
      this.emits?.('input', index, '')
    }

    this.go().back()
  }

  /**
   * Validates committed text before publishing a change or moving focus.
   *
   * Проверяет подтверждённый текст перед отправкой события и переводом фокуса.
   * @param input active cell / активная ячейка
   * @param text committed text / подтверждённый текст
   */
  protected commit(input: HTMLInputElement, text: string): void {
    const value = this.value()

    if (text.length > 1) {
      input.value = value.get()
      this.emits?.('paste', this.getIndex(), text)
      return
    }

    if (text && !this.isMatch(text)) {
      input.value = value.get()
      input.setSelectionRange(0, input.value.length)
      return
    }

    value.set(text)

    if (input.value !== value.get()) {
      input.value = value.get()
    }

    this.emits?.('input', this.getIndex(), text)

    if (value.is()) {
      this.go().next()
    }
  }
}
