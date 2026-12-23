import {
  type ConstrBind,
  DesignLifecycleAbstract,
  EventItem,
  eventStopPropagation,
  isDomRuntime,
  isNull,
  type ListDataRef,
  type ListSelectedItem
} from '@dxtmisha/functional'

import type { HorizontalScrollInclude } from '../HorizontalScroll'
import type { TabsNavigationFocus } from './TabsNavigationFocus'
import type { TabsNavigationSelected } from './TabsNavigationSelected'

/**
 * Class for managing tab navigation keyboard control and keyboard event listeners.
 *
 * Класс для управления контролем клавиатурной навигации вкладок и обработчиками клавиатурных событий.
 */
export class TabsNavigationControl extends DesignLifecycleAbstract {
  /** Tablist container that last received focus / Контейнер tablist, последним получивший фокус */
  protected container?: HTMLElement

  /**
   * Constructor for initializing keyboard control components.
   *
   * Конструктор для инициализации компонентов управления клавиатурой.
   * @param data lazy getter returning data list manager / ленивый геттер, возвращающий менеджер списка данных
   * @param focus lazy getter returning focus management helper / ленивый геттер, возвращающий объект управления фокусом
   * @param scroll lazy getter returning scroll handling helper / ленивый геттер, возвращающий объект управления прокруткой
   * @param selected lazy getter returning selection management helper / ленивый геттер, возвращающий объект управления выделением
   */
  constructor(
    protected readonly data: () => ListDataRef,
    protected readonly focus: () => TabsNavigationFocus,
    protected readonly scroll: () => HorizontalScrollInclude,
    protected readonly selected: () => TabsNavigationSelected
  ) {
    super()
  }

  /**
   * Returns event bindings for focus entering and leaving the tablist container.
   * `focusin` and `focusout` bubble, so focus on a tab inside the container is handled too.
   *
   * Возвращает привязки событий входа и выхода фокуса для контейнера tablist.
   * `focusin` и `focusout` всплывают, поэтому фокус на вкладке внутри контейнера тоже обрабатывается.
   * @returns object containing focusin and focusout event handlers / объект с обработчиками событий focusin и focusout
   */
  get binds(): ConstrBind {
    return {
      onFocusin: this.onFocus,
      onFocusout: this.onBlur
    }
  }

  /**
   * Returns the first item's index identifier in the list.
   *
   * Возвращает идентификатор первого элемента в списке.
   * @returns first tab index or undefined / индекс первой вкладки или undefined
   */
  getFirstItem(): ListSelectedItem | undefined {
    return this.data().getFirstItemByParent(undefined)?.index
  }

  /**
   * Returns the last item's index identifier in the list.
   *
   * Возвращает идентификатор последнего элемента в списке.
   * @returns last tab index or undefined / индекс последней вкладки или undefined
   */
  getLastItem(): ListSelectedItem | undefined {
    return this.data().getLastItemByParent(undefined)?.index
  }

  /**
   * Handler for focus entering the container or one of its tabs, initiates global keyboard event listener.
   * The focus position is shown only when the container itself is focused; a tab focused by the pointer
   * only starts the listener. Other focusable content, such as controls in slots, keeps its own keys.
   *
   * Обработчик входа фокуса в контейнер или на одну из вкладок, инициализирует глобальный слушатель событий клавиатуры.
   * Позиция фокуса показывается только при фокусе на самом контейнере; вкладка, получившая фокус от указателя,
   * только запускает слушатель. Прочее фокусируемое содержимое, например элементы в слотах, сохраняет свои клавиши.
   * @param event native focus event / нативное событие фокуса
   */
  readonly onFocus = (event?: FocusEvent): void => {
    const container = event?.currentTarget as HTMLElement | null | undefined
    const target = event?.target as HTMLElement | null | undefined

    if (container) {
      this.container = container
    }

    if (target === container) {
      this.start()
      this.focus().position()
    } else if (target?.getAttribute?.('role') === 'tab') {
      this.start()
      this.focus().reset()
    } else {
      this.stop()
    }
  }

  /**
   * Handler for focus leaving, stops and removes keyboard event listener.
   * Moving between the container and its tabs keeps the listener.
   *
   * Обработчик ухода фокуса, останавливает и удаляет слушатель событий клавиатуры.
   * Переход между контейнером и его вкладками сохраняет слушатель.
   * @param event native focus event / нативное событие фокуса
   */
  readonly onBlur = (event?: FocusEvent): void => {
    const container = event?.currentTarget as Node | null | undefined
    const next = event?.relatedTarget as Node | null | undefined

    if (
      next
      && container?.contains(next)
    ) {
      return
    }

    this.stop()
  }

  /**
   * Stops active keyboard listeners on component unmount to prevent listener leaks.
   *
   * Останавливает активные слушатели клавиатуры при размонтировании компонента для предотвращения утечек.
   */
  override readonly onUnmounted = (): void => {
    this.stop()
  }

  /**
   * Checks whether the navigation container uses right-to-left (RTL) text direction.
   *
   * Проверяет, использует ли контейнер навигации направление текста справа налево (RTL).
   * @returns true if RTL direction is active / true, если активно направление RTL
   */
  protected isRtl(): boolean {
    if (!isDomRuntime()) {
      return false
    }

    const element = this.scroll().elementHtml

    if (element) {
      const closestDirection = element.closest('[dir]')?.getAttribute('dir')?.toLowerCase()

      if (
        closestDirection === 'rtl'
        || closestDirection === 'ltr'
      ) {
        return closestDirection === 'rtl'
      }

      if (typeof getComputedStyle === 'function') {
        return getComputedStyle(element).direction === 'rtl'
      }
    }

    return document.documentElement?.dir?.toLowerCase() === 'rtl'
      || document.dir?.toLowerCase() === 'rtl'
  }

  /**
   * Returns the current focus index value or falls back to the first item index.
   *
   * Возвращает индекс текущего фокуса или индекс первого элемента в качестве альтернативы.
   * @returns current active focus index / индекс текущего активного фокуса
   */
  protected getFocus(): ListSelectedItem | undefined {
    return this.focus().get() ?? this.getFirstItem()
  }

  /**
   * Moves focus to the first logical tab item.
   *
   * Перемещает фокус на первую вкладку по логике списка.
   * @returns instance of this control class / текущий экземпляр класса управления
   */
  protected first(): this {
    const firstItem = this.getFirstItem()

    if (!isNull(firstItem)) {
      this.focus().set(firstItem)
    }

    return this
  }

  /**
   * Moves focus to the last logical tab item.
   *
   * Перемещает фокус на последнюю вкладку по логике списка.
   * @returns instance of this control class / текущий экземпляр класса управления
   */
  protected last(): this {
    const lastItem = this.getLastItem()

    if (!isNull(lastItem)) {
      this.focus().set(lastItem)
    }

    return this
  }

  /**
   * Moves focus to the previous logical tab item.
   *
   * Перемещает фокус на предыдущую вкладку по логике списка.
   * @returns instance of this control class / текущий экземпляр класса управления
   */
  protected prev(): this {
    const focus = this.getFocus()

    if (!isNull(focus)) {
      this.focus().set(
        this.data().getIndexPrev(focus as string)?.index
      )
    }

    return this
  }

  /**
   * Moves focus to the next logical tab item.
   *
   * Перемещает фокус на следующую вкладку по логике списка.
   * @returns instance of this control class / текущий экземпляр класса управления
   */
  protected next(): this {
    const focus = this.getFocus()

    if (!isNull(focus)) {
      this.focus().set(
        this.data().getIndexNext(focus as string)?.index
      )
    }

    return this
  }

  /**
   * Moves DOM focus from a tab to the container before arrow navigation,
   * so that Enter and Space act on the navigated tab and not on the previously focused one.
   *
   * Переносит DOM-фокус с вкладки на контейнер перед навигацией стрелками,
   * чтобы Enter и пробел действовали на выбираемую вкладку, а не на ранее сфокусированную.
   * @param event native KeyboardEvent object / объект нативного события KeyboardEvent
   */
  protected focusContainer(event: KeyboardEvent): void {
    if (
      this.container
      && event.target !== this.container
    ) {
      this.container.focus({ preventScroll: true })
    }
  }

  /**
   * Starts the keyboard keydown event listener.
   *
   * Запускает прослушивание события keydown на клавиатуре.
   */
  protected start(): void {
    if (isDomRuntime()) {
      this.registerEventItem(
        'keydown',
        () => new EventItem<HTMLElement, KeyboardEvent>(
          document.body,
          ['keydown'],
          this.on
        )
      )

      this.startEventItem('keydown')
    }
  }

  /**
   * Stops the keyboard keydown event listener and resets focus state.
   *
   * Останавливает прослушивание события keydown на клавиатуре и сбрасывает состояние фокуса.
   */
  protected stop(): void {
    if (this.hasEventItem('keydown')) {
      this.stopEventAll()
      this.focus().reset()
    }
  }

  /**
   * Callback handling keydown keyboard events for arrow keys, Home, End, Enter, and Space.
   *
   * Обратный вызов, обрабатывающий события клавиатуры keydown для стрелок, Home, End, Enter и пробела.
   * @param event native KeyboardEvent object / объект нативного события KeyboardEvent
   */
  protected readonly on = (event: KeyboardEvent): void => {
    // Modified keys belong to the browser and the operating system (Alt+ArrowLeft goes back)
    if (
      event.isComposing
      || event.altKey
      || event.ctrlKey
      || event.metaKey
      || !this.data().getLength()
    ) {
      return
    }

    const key = event.code || event.key

    if (['ArrowLeft', 'Left', 'ArrowRight', 'Right', 'Home', 'End'].includes(key)) {
      this.focusContainer(event)
    }

    const item = this.data().getFocusItem()

    switch (key) {
      case 'ArrowLeft':
      case 'Left':
        eventStopPropagation(event)

        if (this.isRtl()) {
          this.next()
        } else {
          this.prev()
        }
        break
      case 'ArrowRight':
      case 'Right':
        eventStopPropagation(event)

        if (this.isRtl()) {
          this.prev()
        } else {
          this.next()
        }
        break
      case 'Home':
        eventStopPropagation(event)
        this.first()
        break
      case 'End':
        eventStopPropagation(event)
        this.last()
        break
      case 'Enter':
      case 'Space':
      case 'Spacebar':
      case ' ':
        // Without a virtual focus the key stays with the focused element, so a tab keeps its native click
        if (item) {
          event.preventDefault()

          // Activated by the same click as with a pointer: events, links and item states behave alike
          this.focus().getElement()?.click()
        }
        break
    }
  }
}
