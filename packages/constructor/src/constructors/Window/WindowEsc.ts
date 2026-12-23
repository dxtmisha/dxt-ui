// ai-none

import { type Ref, unref, watch } from 'vue'
import {
  DesignLifecycleAbstract,
  EventItem,
  executeFunction,
  isDomRuntime,
  type RefOrNormal
} from '@dxtmisha/functional'

import type { WindowProps } from './props'

const activeEscStack: WindowEsc[] = []

/**
 * Class for handling Escape key press to close windows.
 *
 * Класс для обработки нажатия клавиши Escape для закрытия окон.
 */
export class WindowEsc extends DesignLifecycleAbstract {
  /**
   * Checks whether escape key closing should be active.
   * Disabled in showcase mode (`embedded`), persistent mode, or when `closeOnEsc` is false.
   *
   * Проверяет, должно ли быть активно закрытие по клавише Escape.
   * Отключается в режиме витрины (`embedded`), постоянном режиме (`persistent`) или при `closeOnEsc: false`.
   * @param props component properties / свойства компонента
   * @returns true if close on escape is enabled / true, если закрытие по escape включено
   */
  static is(props?: Readonly<WindowProps>): boolean {
    return !props?.embedded
      && !props?.persistent
      && (props?.closeOnEsc ?? true)
  }

  /**
   * Constructor.
   *
   * Конструктор.
   * @param open Reference to the open state / Ссылка на состояние открытия
   * @param on Optional callback function when Escape is pressed / Необязательная функция обратного вызова при нажатии Escape
   * @param active Reference to the active state / Ссылка на состояние активности
   */
  constructor(
    protected readonly open: Ref<boolean>,
    protected readonly on?: () => void,
    protected readonly active: RefOrNormal<boolean | (() => boolean)> = true
  ) {
    super()
  }

  /**
   * Setup lifecycle listeners and watchers on mount.
   *
   * Настройка слушателей жизненного цикла и наблюдателей при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        this.open,
        (value) => {
          if (value) {
            this.start()
          } else {
            this.stop()
          }
        },
        { immediate: true }
      )
    )
  }

  /**
   * Cleanup lifecycle listeners on unmount.
   *
   * Очистка слушателей жизненного цикла при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stop()
    this.stopAll()
  }

  /**
   * Start listening for the Escape key press.
   *
   * Начать прослушивание нажатия клавиши Escape.
   * @returns this instance / текущий экземпляр
   */
  start(): this {
    if (isDomRuntime()) {
      this.registerEventItem(
        'keydown',
        () => new EventItem<HTMLElement, KeyboardEvent>(
          document.body,
          'keydown',
          this.listener
        ),
        true
      )

      if (!activeEscStack.includes(this)) {
        activeEscStack.push(this)
      }
    }

    return this
  }

  /**
   * Stop listening for the Escape key press.
   *
   * Остановить прослушивание нажатия клавиши Escape.
   * @returns this instance / текущий экземпляр
   */
  stop(): this {
    const index = activeEscStack.indexOf(this)
    if (index !== -1) {
      activeEscStack.splice(index, 1)
    }

    this.stopEventAll()

    return this
  }

  /**
   * Check if the pressed key is Escape.
   *
   * Проверяет, является ли нажатая клавиша Escape.
   * @param event Keyboard event / Событие клавиатуры
   * @returns true if Escape key was pressed / true, если нажата клавиша Escape
   */
  protected isEsc(event: KeyboardEvent): boolean {
    return (
      event.key === 'Escape'
      || event.key === 'Esc'
      || event.code === 'Escape'
      || event.code === 'Esc'
      || event.keyCode === 27
    )
  }

  /**
   * Event listener for keyboard events.
   *
   * Обработчик событий клавиатуры.
   * @param event Keyboard event / Событие клавиатуры
   */
  protected readonly listener = (event: KeyboardEvent): void => {
    if (
      event.isComposing
      || activeEscStack[activeEscStack.length - 1] !== this
    ) {
      return
    }

    if (this.isEsc(event)) {
      // An inactive window leaves the event to other listeners, such as the list of a menu
      if (!executeFunction(unref(this.active))) {
        return
      }

      event.preventDefault()
      event.stopPropagation()
      event.stopImmediatePropagation()

      if (this.on) {
        this.on()
      } else {
        this.open.value = false
        this.stop()
      }
    }
  }
}
