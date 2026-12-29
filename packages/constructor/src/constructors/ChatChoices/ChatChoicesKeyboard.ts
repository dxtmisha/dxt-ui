import type { Ref } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional'

import type { ChatChoicesProps } from './props'

/**
 * Keyboard navigation controller for ChatChoices option buttons (Arrow keys, Home, End, RTL-aware).
 *
 * Контроллер клавиатурной навигации по кнопкам вариантов ChatChoices (стрелки, Home, End, учёт RTL).
 */
export class ChatChoicesKeyboard {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   */
  constructor(
    protected readonly props: Readonly<ChatChoicesProps>,
    protected readonly element: Ref<HTMLDivElement | undefined>
  ) {
  }

  /**
   * Handles keyboard navigation between enabled choice buttons.
   *
   * Обрабатывает клавиатурную навигацию между активными кнопками вариантов.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (event.isComposing || this.props.disabled || this.props.resolved || !isDomRuntime()) {
      return
    }

    const rootElement = this.element.value

    if (!rootElement) {
      return
    }

    const buttons = Array.from(
      rootElement.querySelectorAll<HTMLButtonElement>('[data-chat-choice-option]:not(:disabled)')
    )

    if (buttons.length === 0) {
      return
    }

    const targetElement = event.target as HTMLElement | null
    const currentButton = targetElement?.closest<HTMLButtonElement>('[data-chat-choice-option]')
    const currentIndex = currentButton ? buttons.indexOf(currentButton) : -1

    if (currentIndex < 0) {
      return
    }

    const isRtl = getComputedStyle(rootElement).direction === 'rtl'
    let nextIndex: number | undefined

    switch (event.key) {
      case 'ArrowRight':
        nextIndex = isRtl
          ? (currentIndex - 1 + buttons.length) % buttons.length
          : (currentIndex + 1) % buttons.length
        break
      case 'ArrowLeft':
        nextIndex = isRtl
          ? (currentIndex + 1) % buttons.length
          : (currentIndex - 1 + buttons.length) % buttons.length
        break
      case 'ArrowDown':
        nextIndex = (currentIndex + 1) % buttons.length
        break
      case 'ArrowUp':
        nextIndex = (currentIndex - 1 + buttons.length) % buttons.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = buttons.length - 1
        break
      default:
        return
    }

    event.preventDefault()
    buttons[nextIndex]?.focus()
  }
}
