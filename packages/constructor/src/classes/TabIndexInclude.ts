import {
  DesignLifecycleAbstract,
  EventItem,
  executeFunctionRef,
  isDomRuntime,
  isElementVisible,
  isFunction,
  isTab,
  type RefOrNormalOrFunction
} from '@dxtmisha/functional'

/**
 * CSS selector matching potentially focusable DOM elements /
 * CSS-селектор потенциально фокусируемых DOM-элементов
 */
const FOCUSABLE_SELECTOR = 'a[href],'
  + 'area[href],'
  + 'button:not([disabled]),'
  + 'input:not([disabled]):not([type="hidden"]),'
  + 'select:not([disabled]),'
  + 'textarea:not([disabled]),'
  + 'summary,'
  + 'iframe,'
  + 'audio[controls],'
  + 'video[controls],'
  + '[contenteditable]:not([contenteditable="false"]),'
  + '[tabindex]:not([tabindex="-1"])'

/**
 * Class for managing focus and tab index of elements.
 *
 * Класс для управления фокусом и табиндексом элементов.
 */
export class TabIndexInclude<E extends HTMLElement = HTMLElement> extends DesignLifecycleAbstract {
  /** Previously focused element / Ранее сфокусированный элемент */
  protected oldElement?: HTMLElement | Element | null

  /** Event item for focus events / Элемент события для событий фокуса */
  protected event?: EventItem<HTMLElement, KeyboardEvent>

  /** Animation frame ID for reset focus / Идентификатор кадра анимации для сброса фокуса */
  protected frameReset?: number

  /** Animation frame ID for temporary tabindex cleanup / Идентификатор кадра анимации для очистки временного tabindex */
  protected frameFocus?: number

  /** Saved original tabindex metadata while temporary focus is active / Сохранённые метаданные исходного tabindex на время временного фокуса */
  protected temporaryTabIndex?: {
    element: E
    hasAttribute: boolean
    previousValue: string | null
  }

  /**
   * Constructor for initializing TabIndexInclude properties.
   *
   * Конструктор для инициализации свойств TabIndexInclude.
   * @param element target element reference, value, or getter / ссылка, значение или геттер целевого элемента
   * @param active whether focus management is active / активно ли управление фокусом
   * @param activeOpen is active when opening / активен при открытии
   * @param activeClose is active when closing / активен при закрытии
   * @param controls elements that open the container, one of them receives the focus back if nothing was focused /
   * элементы, открывающие контейнер, один из них получает фокус обратно, если фокуса ни на чём не было
   */
  constructor(
    protected readonly element: RefOrNormalOrFunction<E | undefined>,
    protected readonly active: () => boolean = () => true,
    protected readonly activeOpen: () => boolean = () => true,
    protected readonly activeClose: () => boolean = () => true,
    protected readonly controls?: () => ArrayLike<HTMLElement> | undefined
  ) {
    super()
  }

  /**
   * Cleanup lifecycle listeners on unmount.
   *
   * Очистка слушателей жизненного цикла при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.destroy()
  }

  /**
   * Save the currently focused element.
   * A click on a non-focusable part of the control leaves the focus on the body, then the control is saved instead.
   *
   * Сохраняет текущий сфокусированный элемент.
   * Клик по нефокусируемой части элемента управления оставляет фокус на body, тогда сохраняется сам элемент управления.
   */
  updateOldElement(): void {
    if (isDomRuntime()) {
      this.cancelFrameReset()

      let activeElement = document.activeElement

      while (activeElement?.shadowRoot?.activeElement) {
        activeElement = activeElement.shadowRoot.activeElement
      }

      this.oldElement = !activeElement || activeElement === document.body
        ? this.findControlElement() ?? activeElement
        : activeElement
    }
  }

  /**
   * Reset focus to the previously focused element.
   *
   * Сбрасывает фокус на ранее сфокусированный элемент.
   * @param returnFocus whether to return focus to the previously focused element / возвращать ли фокус на ранее сфокусированный элемент
   * @returns this instance / текущий экземпляр
   */
  reset(returnFocus: boolean = true): this {
    this.cancelFrameReset()
    this.restoreTemporaryTabIndex()
    this.stopEvent()

    if (
      returnFocus
      && this.active()
      && this.activeClose()
      && isDomRuntime()
    ) {
      this.frameReset = requestAnimationFrame(() => {
        this.frameReset = undefined

        if (
          this.oldElement
          && this.oldElement.isConnected
          && 'focus' in this.oldElement
          && isFunction((this.oldElement as HTMLElement).focus)
          && (
            !document.activeElement?.closest('body')
            || document.activeElement === document.body
            || Boolean(this.getElement()?.contains(document.activeElement))
          )
        ) {
          (this.oldElement as HTMLElement).focus({ preventScroll: true })
        }

        this.oldElement = undefined
      })
    } else {
      this.oldElement = undefined
    }

    return this
  }

  /**
   * Destroy event listeners and clean up resources.
   *
   * Уничтожает слушатели событий и освобождает ресурсы.
   * @returns this instance / текущий экземпляр
   */
  destroy(): this {
    this.cancelFrameReset()
    this.restoreTemporaryTabIndex()

    this.oldElement = undefined
    this.stopEvent()
    this.event = undefined
    return this
  }

  /**
   * Find the first focusable element.
   *
   * Находит первый фокусируемый элемент.
   * @returns first focusable element / первый фокусируемый элемент
   */
  findFirstElement(): HTMLElement | undefined {
    const elements = this.getFocusableCandidates()

    if (elements) {
      for (const element of elements) {
        if (this.isFocusableElement(element)) {
          return element
        }
      }
    }

    return undefined
  }

  /**
   * Find the last focusable element.
   *
   * Находит последний фокусируемый элемент.
   * @returns last focusable element / последний фокусируемый элемент
   */
  findLastElement(): HTMLElement | undefined {
    const elements = this.getFocusableCandidates()

    if (elements) {
      for (let index = elements.length - 1; index >= 0; index--) {
        const element = elements[index]

        if (element && this.isFocusableElement(element)) {
          return element
        }
      }
    }

    return undefined
  }

  /**
   * Set focus to the element.
   *
   * Устанавливает фокус на элемент.
   * @returns this instance / текущий экземпляр
   */
  goTo(): this {
    if (
      isDomRuntime()
      && this.active()
      && this.activeOpen()
      && this.isElement()
    ) {
      this.cancelFrameReset()
      this.toFocus()
      this.startEvent()
    }

    return this
  }

  /**
   * Toggle focus based on status.
   *
   * Переключает фокус в зависимости от статуса.
   * @param status focus status / статус фокуса
   * @returns this instance / текущий экземпляр
   */
  toggle(status: boolean): this {
    if (status) {
      this.goTo()
    } else {
      this.reset()
    }

    return this
  }

  /**
   * Finds the element of the controls that can receive the focus.
   * Opacity is not checked inside a control: fields keep a transparent input for the focus.
   *
   * Находит элемент среди элементов управления, способный получить фокус.
   * Прозрачность внутри элемента управления не проверяется: поля держат для фокуса прозрачный input.
   * @returns focusable element of the controls / фокусируемый элемент управления
   */
  protected findControlElement(): HTMLElement | undefined {
    return Array.from(this.controls?.() ?? [])
      .flatMap(control => [control, ...control.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)])
      .find(element => element.matches(FOCUSABLE_SELECTOR)
        && element.tabIndex >= 0
        && !element.matches(':disabled')
        && !element.closest('[inert]')
        // A transparent input is a valid target, a hidden block is not
        && isElementVisible(element.parentElement))
  }

  /**
   * Check if the element is defined.
   *
   * Проверяет, определен ли элемент.
   * @returns true if element is defined / true, если элемент определен
   */
  protected isElement(): boolean {
    return this.getElement() !== undefined
  }

  /**
   * Check if the element is focusable.
   *
   * Проверяет, может ли элемент получать фокус.
   * @param element element to check / элемент для проверки
   * @returns true if the element is focusable / true, если элемент фокусируемый
   */
  protected isFocusableElement(element: HTMLElement): boolean {
    return 'tabIndex' in element
      && element.tabIndex >= 0
      && !element.hasAttribute('disabled')
      && !element.matches(':disabled')
      && !element.closest('[inert]')
      && isElementVisible(element)
  }

  /**
   * Check if the Shift key is pressed.
   *
   * Проверяет, нажата ли клавиша Shift.
   * @param event keyboard event / событие клавиатуры
   * @returns true if shiftKey is pressed / true, если shiftKey нажат
   */
  protected isShift(event: KeyboardEvent): boolean {
    return event.shiftKey
  }

  /**
   * Get the element.
   *
   * Получает элемент.
   * @returns element or undefined / элемент или undefined
   */
  protected getElement(): E | undefined {
    return executeFunctionRef(this.element)
  }

  /**
   * Queries candidate focusable elements inside the target container.
   *
   * Возвращает список потенциально фокусируемых элементов внутри целевого контейнера.
   * @returns list of candidate focusable elements or undefined / список потенциально фокусируемых элементов или undefined
   */
  protected getFocusableCandidates(): NodeListOf<HTMLElement> | undefined {
    return this.getElement()?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
  }

  /**
   * Cancels pending temporary focus cleanup animation frame.
   *
   * Отменяет ожидающий кадр анимации очистки временного фокуса.
   */
  protected cancelFrameFocus(): void {
    if (this.frameFocus !== undefined) {
      cancelAnimationFrame(this.frameFocus)
      this.frameFocus = undefined
    }
  }

  /**
   * Cancels pending focus reset animation frame.
   *
   * Отменяет ожидающий кадр анимации сброса фокуса.
   */
  protected cancelFrameReset(): void {
    if (this.frameReset !== undefined) {
      cancelAnimationFrame(this.frameReset)
      this.frameReset = undefined
    }
  }

  /**
   * Event listener for keyboard events.
   *
   * Слушатель событий для событий клавиатуры.
   * @param event keyboard event / событие клавиатуры
   */
  protected listenEvent = (event: KeyboardEvent): void => {
    if (!this.active() || event.isComposing || !isTab(event)) {
      return
    }

    const focusActive = document.activeElement as HTMLElement

    if (!focusActive) {
      return
    }

    let targetElement: HTMLElement | undefined

    if (focusActive === document.body) {
      targetElement = this.isShift(event)
        ? this.findLastElement()
        : this.findFirstElement()
    } else if (this.isShift(event)) {
      if (
        focusActive === this.getElement()
        || focusActive === this.findFirstElement()
      ) {
        targetElement = this.findLastElement()
      }
    } else if (focusActive === this.findLastElement()) {
      targetElement = this.findFirstElement()
    }

    if (targetElement) {
      targetElement.focus()
      event.preventDefault()
    }
  }

  /**
   * Restores the original tabindex attribute and cancels pending temporary focus cleanup.
   *
   * Восстанавливает исходный атрибут tabindex и отменяет ожидающую очистку временного фокуса.
   */
  protected restoreTemporaryTabIndex(): void {
    this.cancelFrameFocus()

    if (this.temporaryTabIndex) {
      const { element, hasAttribute, previousValue } = this.temporaryTabIndex
      this.temporaryTabIndex = undefined

      if (hasAttribute && previousValue !== null) {
        element.setAttribute('tabindex', previousValue)
      } else {
        element.removeAttribute('tabindex')
      }
    }
  }

  /**
   * Start the event listener.
   *
   * Запускает слушатель событий.
   */
  protected startEvent(): void {
    if (this.event) {
      this.event.start()
      return
    }

    this.event = new EventItem<HTMLElement, KeyboardEvent>(
      document.body,
      'keydown',
      this.listenEvent
    )
      .start()
  }

  /**
   * Stop the event listener.
   *
   * Останавливает слушатель событий.
   */
  protected stopEvent(): void {
    if (this.event) {
      this.event.stop()
    }
  }

  /**
   * Set focus with temporary tab index modification.
   *
   * Устанавливает фокус с временным изменением табиндекса.
   * @returns this instance / текущий экземпляр
   */
  protected toFocus(): this {
    const firstElement = this.findFirstElement()

    if (firstElement) {
      this.restoreTemporaryTabIndex()
      firstElement.focus({ preventScroll: true })
      return this
    }

    const element = this.getElement()

    if (element) {
      if (this.temporaryTabIndex && this.temporaryTabIndex.element !== element) {
        this.restoreTemporaryTabIndex()
      }

      if (!this.temporaryTabIndex) {
        this.temporaryTabIndex = {
          element,
          hasAttribute: element.hasAttribute('tabindex'),
          previousValue: element.getAttribute('tabindex')
        }
      }

      element.setAttribute('tabindex', '-1')
      element.focus({ preventScroll: true })

      this.cancelFrameFocus()

      this.frameFocus = requestAnimationFrame(() => {
        this.frameFocus = undefined
        this.restoreTemporaryTabIndex()
      })
    }

    return this
  }
}
