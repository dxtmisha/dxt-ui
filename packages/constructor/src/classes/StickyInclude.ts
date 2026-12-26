import {
  unref,
  watch,
  type Ref
} from 'vue'
import {
  DesignLifecycleAbstract,
  EventItem,
  executeFunction,
  getElementOrWindow,
  isDomRuntime,
  isWindow,
  type DesignName
} from '@dxtmisha/functional'

import { type StickyPropsInclude } from '../types/stickyTypes'

/** Delay in milliseconds before removing active scroll state after scroll stops / Задержка в миллисекундах перед удалением активного состояния прокрутки после остановки скролла */
const SCROLL_END_DELAY = 64

/**
 * Class for managing sticky positioning of an element relative to its parent's visible area.
 * It tracks scroll and resize actions to compute and update the visual offset.
 *
 * Класс для управления липким позиционированием элемента относительно видимой области его родителя.
 * Отслеживает действия прокрутки и изменения размера для вычисления и обновления визуального смещения.
 */
export class StickyInclude extends DesignLifecycleAbstract {
  /**
   * Checks whether sticky positioning is enabled for the given properties.
   *
   * Проверяет, включено ли липкое позиционирование для переданных свойств.
   * @param props input sticky properties or getter / входные свойства липкого позиционирования или геттер
   * @returns true if sticky tracking is enabled / true, если отслеживание липкого позиционирования включено
   */
  static is(
    props?: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>)
  ): boolean {
    const value = executeFunction(props)

    return Boolean(
      value?.stickyScrollBottom && (unref(value.stickyEnable) ?? true)
    )
  }

  /**
   * Checks whether the target scrolls the page itself.
   *
   * Проверяет, прокручивает ли цель саму страницу.
   * @param target scroll container / контейнер прокрутки
   * @returns true for the window, the body and the root element / true для окна, body и корневого элемента
   */
  static isPage(target?: HTMLElement | Window): boolean {
    return target !== undefined
      && (
        isWindow(target)
        || target === document.body
        || target === document.documentElement
      )
  }

  /**
   * Returns the box that CSS sticky positioning of the element is bound to. A box with
   * `overflow-y: clip` is skipped: browsers that keep it beside a horizontal scroll do not
   * capture vertical stickiness there, while the others compute it to `hidden`.
   *
   * Возвращает блок, к которому привязано CSS sticky элемента. Блок с `overflow-y: clip`
   * пропускается: браузеры, сохраняющие это значение рядом с горизонтальной прокруткой,
   * не перехватывают там вертикальное прилипание, а остальные вычисляют его в `hidden`.
   * @param element sticky element / липкий элемент
   * @returns nearest capturing ancestor or window / ближайший перехватывающий предок или window
   */
  static getScrollport(element?: HTMLElement): HTMLElement | Window {
    let parentElement = element?.parentElement

    while (
      parentElement
      && !StickyInclude.isPage(parentElement)
    ) {
      const overflow = window.getComputedStyle(parentElement).overflowY

      if (
        overflow === 'auto'
        || overflow === 'scroll'
        || overflow === 'hidden'
      ) {
        return parentElement
      }

      parentElement = parentElement.parentElement
    }

    return window
  }

  /** Currently tracked sticky element / Текущий отслеживаемый липкий элемент */
  protected activeElement?: HTMLElement

  /** Last applied clamped top offset in pixels / Последний применённый верхний отступ в пикселях */
  protected lastClampedTop?: number

  /** Last applied sticky element height in pixels / Последняя применённая высота липкого элемента в пикселях */
  protected lastElementHeight?: number

  /** Last element that received inline sticky styles / Последний элемент, получивший inline-стили липкости */
  protected lastStyledElement?: HTMLElement

  /** Whether the browser keeps the element in place by itself / Удерживает ли браузер элемент на месте самостоятельно */
  protected native: boolean = false

  /** Scroll container targets / Целевые контейнеры прокрутки */
  protected scrollContainer: (HTMLElement | Window)[] = []

  /** Event listeners for scroll containers / Слушатели событий для контейнеров прокрутки */
  protected eventScroll: EventItem<HTMLElement | Window, Event>[] = []

  /** Event listener for parent resizing / Слушатель событий для изменения размера родителя */
  protected eventResizeParent?: EventItem<HTMLElement, Event>

  /** Event listener for element resizing / Слушатель событий для изменения размера элемента */
  protected eventResizeElement?: EventItem<HTMLElement, Event>

  /** Timeout for scroll end detection / Таймаут для обнаружения окончания прокрутки */
  protected scrollTimeout?: ReturnType<typeof setTimeout>

  /**
   * Constructor for StickyInclude.
   *
   * Конструктор для StickyInclude.
   * @param props input properties / входящие свойства
   * @param naming component naming helper / помощник именования компонента
   * @param element target element reference / ссылка на целевой элемент
   * @param parent parent element reference / ссылка на родительский элемент
   */
  constructor(
    protected readonly props: Readonly<StickyPropsInclude> | (() => Readonly<StickyPropsInclude>),
    protected readonly naming: DesignName,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly parent: Ref<HTMLElement | undefined>
  ) {
    super()
  }

  /**
   * Computes position and updates element style positioning.
   *
   * Вычисляет положение и обновляет стили позиционирования элемента.
   */
  readonly updatePosition = (): void => {
    const element = this.element.value
    const clampedTop = this.getClampedTop()

    if (
      !this.native
      && element
      && clampedTop !== undefined
    ) {
      const elementChanged = this.lastStyledElement !== element
      const elementHeight = element.offsetHeight

      if (elementChanged || clampedTop !== this.lastClampedTop) {
        element.style.setProperty(this.getCustomProperty(), `${clampedTop}px`)
        this.lastClampedTop = clampedTop
      }

      if (elementChanged || elementHeight !== this.lastElementHeight) {
        element.style.setProperty(this.getCustomPropertyHeight(), `${elementHeight}px`)
        this.lastElementHeight = elementHeight
      }

      this.lastStyledElement = element

      const datasetKey = this.getDatasetProperty()

      if (clampedTop > 0) {
        if (element.dataset[datasetKey] !== 'active') {
          element.dataset[datasetKey] = 'active'
        }
      } else if (datasetKey in element.dataset) {
        delete element.dataset[datasetKey]
      }
    }
  }

  /**
   * Registers reactive watchers and starts sticky position tracking on mount.
   *
   * Регистрирует реактивные наблюдатели и запускает отслеживание липкого позиционирования при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        [
          this.element,
          this.parent,
          () => this.isEnabled(),
          () => this.getProps().stickyScrollContainer
        ],
        () => this.reset(),
        // The class that makes the element sticky is applied by the same update
        // Класс, делающий элемент липким, применяется тем же обновлением
        { flush: 'post' }
      ),
      watch(
        () => unref(this.getProps().stickyTop),
        () => {
          if (this.isEnabled()) {
            this.updatePosition()
          }
        }
      )
    )

    this.reset()
  }

  /**
   * Stops watchers, removes event listeners, and cleans up styles on unmount.
   *
   * Останавливает наблюдатели, удаляет слушатели событий и очищает стили при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.stop()
  }

  /**
   * Event handler for scrolling.
   * Updates position and manages the active scroll dataset attribute.
   *
   * Обработчик события прокрутки.
   * Обновляет положение и управляет активным атрибутом dataset для прокрутки.
   */
  readonly onScroll = (): void => {
    this.updatePosition()

    const element = this.element.value

    if (element) {
      const scrollTop = this.getScrollTop()

      if (this.scrollTimeout !== undefined) {
        clearTimeout(this.scrollTimeout)
        this.scrollTimeout = undefined
      }

      if (scrollTop > element.offsetHeight) {
        element.dataset[this.getDatasetScrollProperty()] = 'active'

        this.scrollTimeout = setTimeout(() => {
          this.scrollTimeout = undefined
          this.removeDatasetScroll()
        }, SCROLL_END_DELAY)
      } else {
        this.removeDatasetScroll(element)
      }
    }
  }

  /**
   * Checks if sticky positioning is enabled.
   *
   * Проверяет, включено ли липкое позиционирование.
   * @returns true if sticky is enabled / true, если липкое позиционирование включено
   */
  protected isEnabled(): boolean {
    return StickyInclude.is(this.props)
  }

  /**
   * Checks whether CSS sticky positioning already works for the element. It does when the element
   * is sticky and no box between it and the scrolled container captures vertical stickiness.
   * An offset added by the script would then shift the element twice.
   *
   * Проверяет, работает ли уже CSS sticky для элемента. Это так, когда элемент липкий и ни один
   * блок между ним и прокручиваемым контейнером не перехватывает вертикальное прилипание.
   * Тогда смещение, добавленное скриптом, сдвинуло бы элемент дважды.
   * @returns true if the browser keeps the element in place / true, если браузер сам удерживает элемент
   */
  protected isNative(): boolean {
    const element = this.element.value

    if (
      !isDomRuntime()
      || !element?.isConnected
      || window.getComputedStyle(element).position !== 'sticky'
    ) {
      return false
    }

    const scrollport = StickyInclude.getScrollport(element)
    const container = this.scrollContainer[0]

    return scrollport === container
      || (StickyInclude.isPage(scrollport) && StickyInclude.isPage(container))
  }

  /**
   * Calculates the top position offset bounded by parent dimensions.
   *
   * Вычисляет верхнее смещение положения, ограниченное размерами родителя.
   * @returns calculated top offset in pixels or undefined / вычисленный верхний отступ в пикселях или undefined
   */
  protected getClampedTop(): number | undefined {
    const element = this.element.value
    const parent = this.parent.value

    if (
      !element
      || !parent
    ) {
      return undefined
    }

    const parentRect = parent.getBoundingClientRect()
    const elementHeight = element.offsetHeight
    const rawTopOffset = unref(this.getProps().stickyTop) ?? 0
    const topOffset = Number.isFinite(rawTopOffset) ? rawTopOffset : 0
    let boundaryTop = 0

    const firstContainer = this.scrollContainer[0]

    if (
      firstContainer
      && !isWindow(firstContainer)
      && 'getBoundingClientRect' in firstContainer
    ) {
      const containerRect = firstContainer.getBoundingClientRect()
      boundaryTop = containerRect.top
    }

    const calculatedTop = (boundaryTop + topOffset) - parentRect.top
    const maximumTop = parentRect.height - elementHeight

    return Math.max(0, Math.min(calculatedTop, maximumTop))
  }

  /**
   * Returns the name of the custom CSS property for the sticky top offset.
   *
   * Возвращает имя пользовательского CSS-свойства для верхнего отступа липкого элемента.
   * @returns custom CSS property name / имя пользовательского CSS-свойства
   */
  protected getCustomProperty(): string {
    return this.naming.getStyle('sticky-fix')
  }

  /**
   * Returns the name of the custom CSS property for the sticky height.
   *
   * Возвращает имя пользовательского CSS-свойства для высоты липкого элемента.
   * @returns custom CSS property name / имя пользовательского CSS-свойства
   */
  protected getCustomPropertyHeight(): string {
    return this.naming.getStyle('sticky-height')
  }

  /**
   * Returns the dataset property name for the state where the browser holds the element itself.
   *
   * Возвращает имя свойства dataset для состояния, когда браузер сам удерживает элемент.
   * @returns dataset property name / имя свойства dataset
   */
  protected getDatasetNativeProperty(): string {
    return 'stickyNative'
  }

  /**
   * Returns the dataset property name for the sticky state.
   *
   * Возвращает имя свойства dataset для состояния липкости.
   * @returns dataset property name / имя свойства dataset
   */
  protected getDatasetProperty(): string {
    return 'sticky'
  }

  /**
   * Returns the dataset property name for the active scroll state.
   *
   * Возвращает имя свойства dataset для активного состояния прокрутки.
   * @returns dataset property name / имя свойства dataset
   */
  protected getDatasetScrollProperty(): string {
    return 'stickyScroll'
  }

  /**
   * Returns the configuration properties.
   *
   * Возвращает свойства конфигурации.
   * @returns properties / свойства
   */
  protected getProps(): Readonly<StickyPropsInclude> {
    return executeFunction(this.props)
  }

  /**
   * Finds all scrollable ancestors of the element and window as fallback.
   *
   * Находит всех прокручиваемых предков элемента и window в качестве резервного контейнера.
   * @returns scrollable ancestors and window / прокручиваемые предки и window
   */
  protected getScrollContainer(): (HTMLElement | Window)[] {
    if (!isDomRuntime()) {
      return []
    }

    const containers: (HTMLElement | Window)[] = []
    let parentElement = this.parent.value?.parentElement

    while (parentElement) {
      const style = window.getComputedStyle(parentElement)

      if (
        style.overflowY === 'auto'
        || style.overflowY === 'scroll'
        || style.overflow === 'auto'
        || style.overflow === 'scroll'
      ) {
        containers.push(parentElement)
      }

      parentElement = parentElement.parentElement
    }

    containers.push(window)

    return containers
  }

  /**
   * Returns the current scroll top position of the primary scroll container.
   *
   * Возвращает текущее положение прокрутки сверху основного контейнера прокрутки.
   * @returns scroll top position / положение прокрутки сверху
   */
  protected getScrollTop(): number {
    const container = this.scrollContainer[0]

    if (!container) {
      return 0
    }

    if (isWindow(container)) {
      return window.scrollY || document.documentElement.scrollTop
    }

    return container.scrollTop
  }

  /**
   * Removes the active scroll dataset attribute from the element.
   *
   * Удаляет активный атрибут dataset для прокрутки с элемента.
   * @param element target element to clean up / целевой элемент для очистки
   */
  protected removeDatasetScroll(
    element: HTMLElement | undefined = this.activeElement ?? this.element.value
  ): void {
    if (element) {
      delete element.dataset[this.getDatasetScrollProperty()]
    }
  }

  /**
   * Resets active listeners and starts tracking.
   *
   * Сбрасывает активные слушатели и начинает отслеживание.
   */
  protected reset(): void {
    this.stop()
    this.start()
  }

  /**
   * Initializes and starts element resizing event listener.
   *
   * Инициализирует и запускает слушатель событий изменения размера элемента.
   * @returns this instance / текущий экземпляр
   */
  protected initEventResizeElement(): this {
    const element = this.element.value

    if (element) {
      this.eventResizeElement = new EventItem(
        element,
        'resize',
        this.updatePosition
      )
        .start()
    }

    return this
  }

  /**
   * Initializes and starts parent resizing event listener.
   *
   * Инициализирует и запускает слушатель событий изменения размера родителя.
   * @returns this instance / текущий экземпляр
   */
  protected initEventResizeParent(): this {
    const parent = this.parent.value

    if (parent) {
      this.eventResizeParent = new EventItem(
        parent,
        'resize',
        this.updatePosition
      )
        .start()
    }

    return this
  }

  /**
   * Initializes and starts scroll event listeners.
   *
   * Инициализирует и запускает слушатели событий прокрутки.
   * @returns this instance / текущий экземпляр
   */
  protected initEventScroll(): this {
    this.scrollContainer.forEach((container) => {
      const event = new EventItem(
        container,
        'scroll',
        this.onScroll,
        { passive: true }
      )

      event.start()
      this.eventScroll.push(event)
    })

    return this
  }

  /**
   * Initializes the scroll container list.
   *
   * Инициализирует список контейнеров прокрутки.
   * @returns this instance / текущий экземпляр
   */
  protected initScrollContainer(): this {
    const customContainer = getElementOrWindow(this.getProps().stickyScrollContainer)

    if (customContainer) {
      this.scrollContainer = [customContainer]
    } else {
      this.scrollContainer = this.getScrollContainer()
    }

    return this
  }

  /**
   * Starts tracking position and listening to events.
   *
   * Начинает отслеживание положения и прослушивание событий.
   */
  protected start(): void {
    if (!this.isEnabled()) {
      return
    }

    const element = this.element.value
    const parent = this.parent.value

    if (
      element
      && parent
    ) {
      this.activeElement = element

      this.initScrollContainer()
      this.native = this.isNative()

      if (this.native) {
        element.dataset[this.getDatasetNativeProperty()] = 'active'
        return
      }

      this.initEventScroll()
        .initEventResizeParent()
        .initEventResizeElement()

      this.updatePosition()
    }
  }

  /**
   * Stops tracking position and removes all event listeners.
   *
   * Останавливает отслеживание положения и удаляет все слушатели событий.
   */
  protected stop(): void {
    this.eventScroll.forEach(event => event.stop())
    this.eventScroll = []
    this.scrollContainer = []

    if (this.eventResizeParent) {
      this.eventResizeParent.stop()
      this.eventResizeParent = undefined
    }

    if (this.eventResizeElement) {
      this.eventResizeElement.stop()
      this.eventResizeElement = undefined
    }

    if (this.scrollTimeout !== undefined) {
      clearTimeout(this.scrollTimeout)
      this.scrollTimeout = undefined
    }

    const element = this.activeElement ?? this.element.value

    if (element) {
      element.style.removeProperty(this.getCustomProperty())
      element.style.removeProperty(this.getCustomPropertyHeight())
      delete element.dataset[this.getDatasetNativeProperty()]
      delete element.dataset[this.getDatasetProperty()]
      this.removeDatasetScroll(element)
    }

    this.activeElement = undefined
    this.lastClampedTop = undefined
    this.lastElementHeight = undefined
    this.lastStyledElement = undefined
    this.native = false
  }
}
