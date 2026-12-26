import type { Ref } from 'vue'
import { EventItem, isDomRuntime, isWindow } from '@dxtmisha/functional'

import { FrameAbstract } from '../../classes/FrameAbstract'
import { StickyInclude } from '../../classes/StickyInclude'

import type { TableVirtual } from './TableVirtual'

/**
 * Tracks scroll containers, visible viewport bounds, container width changes, DOM listeners,
 * and animation-frame coalescing for table virtualization.
 *
 * Отслеживает контейнеры прокрутки, границы видимого вьюпорта, изменение ширины контейнера,
 * слушатели DOM и объединение кадров анимации для виртуализации таблиц.
 */
export class TableVirtualViewport extends FrameAbstract {
  /** Fallback viewport height in pixels when the coordinator is unavailable / Резервная высота вьюпорта в пикселях при недоступности координатора */
  static readonly FALLBACK_VIEWPORT_HEIGHT = 1920

  /** Resize listener on the table host container element / Слушатель изменения размера родительского контейнера таблицы */
  protected eventResizeContainer?: EventItem<HTMLElement, Event>

  /** Resize listener on the table element / Слушатель изменения размера элемента таблицы */
  protected eventResizeElement?: EventItem<HTMLElement, Event>

  /** Resize listener on window / Слушатель изменения размера окна */
  protected eventResizeWindow?: EventItem<Window, Event>

  /** Passive scroll listeners on vertical scroll containers / Пассивные слушатели прокрутки на вертикальных контейнерах */
  protected eventScroll: EventItem<HTMLElement | Window, Event>[] = []

  /** Last measured container clientWidth for responsive height and colgroup reset / Последняя измеренная ширина контейнера для адаптивного сброса высот и colgroup */
  protected lastContainerWidth: number = 0

  /** Flag requesting DOM row & column measurement on next animation frame / Флаг запроса измерения строк и колонок в следующем кадре */
  protected needsMeasure: boolean = false

  /** Flag requesting visible window recalculation on next animation frame / Флаг запроса пересчёта видимого окна в следующем кадре */
  protected needsWindowUpdate: boolean = false

  /** Discovered scrollable ancestor elements and window / Обнаруженные прокручиваемые контейнеры-предки и window */
  protected scrollContainers: (HTMLElement | Window)[] = []

  /** Whether scroll and resize listeners are currently active / Активны ли сейчас слушатели прокрутки и изменения размеров */
  protected trackingActive: boolean = false

  /** Cleanup callback for visualViewport resize listener on mobile devices / Функция очистки слушателя visualViewport на мобильных устройствах */
  protected visualViewportCleanup?: () => void

  /**
   * Constructor for TableVirtualViewport.
   *
   * Конструктор для TableVirtualViewport.
   * @param element table root element reference / ссылка на корневой элемент таблицы
   * @param virtual lazy getter for TableVirtual coordinator / ленивый геттер координатора TableVirtual
   */
  constructor(
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly virtual: () => TableVirtual | undefined
  ) {
    super()
  }

  /**
   * Checks whether scroll and resize listeners are currently active.
   *
   * Проверяет, активны ли сейчас слушатели прокрутки и изменения размеров.
   * @returns true if viewport tracking is active / true, если отслеживание вьюпорта активно
   */
  isTracking(): boolean {
    return this.trackingActive
  }

  /**
   * Checks whether the host container width changed materially since the last measurement and updates it.
   *
   * Проверяет, изменилась ли заметно ширина родительского контейнера с последнего замера, и обновляет сохранённое значение.
   * @returns true when the container width changed by more than 1px / true, если ширина контейнера изменилась более чем на 1px
   */
  hasContainerWidthChanged(): boolean {
    const containerWidth = this.getContainerWidth()

    if (containerWidth <= 0) {
      return false
    }

    const hasChanged = this.lastContainerWidth > 0
      && Math.abs(containerWidth - this.lastContainerWidth) > 1

    this.lastContainerWidth = containerWidth

    return hasChanged
  }

  /**
   * Returns the innermost active vertical scroll container or `window`.
   *
   * Возвращает ближайший активный вертикальный контейнер прокрутки или `window`.
   * @returns active scroll container element or window / активный контейнер прокрутки или window
   */
  getActiveScroller(): HTMLElement | Window {
    for (const container of this.scrollContainers) {
      if (
        !isWindow(container)
        && !StickyInclude.isPage(container)
        && container.scrollHeight > container.clientHeight + 1
      ) {
        return container
      }
    }

    return window
  }

  /**
   * Reads the current layout width of the table's host container in pixels.
   *
   * Считывает текущую ширину родительского контейнера таблицы в пикселях.
   * @returns container width in pixels or 0 when unavailable / ширина контейнера в пикселях или 0
   */
  getContainerWidth(): number {
    const tableElement = this.element.value

    if (!isDomRuntime() || !tableElement?.isConnected) {
      return 0
    }

    return Math.round((tableElement.parentElement ?? tableElement).clientWidth)
  }

  /**
   * Discovers all vertically scrollable ancestor elements plus `window`.
   *
   * Находит все вертикально прокручиваемые элементы-предки и `window`.
   * @returns list of scroll targets / список целей прокрутки
   */
  getScrollContainers(): (HTMLElement | Window)[] {
    if (!isDomRuntime()) {
      return []
    }

    const containers: (HTMLElement | Window)[] = []
    let parentElement = this.element.value?.parentElement

    while (parentElement && !StickyInclude.isPage(parentElement)) {
      if (this.isScrollableContainer(parentElement)) {
        containers.push(parentElement)
      }

      parentElement = parentElement.parentElement
    }

    containers.push(window)

    return containers
  }

  /**
   * Computes the visible vertical viewport band `[visibleTop, visibleBottom]` clipped by scroll containers.
   *
   * Вычисляет видимый вертикальный диапазон вьюпорта `[visibleTop, visibleBottom]` с учётом контейнеров прокрутки.
   * @returns visible top and bottom client coordinates / верхняя и нижняя клиентские координаты видимой области
   */
  getVisibleBounds(): { visibleTop: number, visibleBottom: number } {
    const viewportHeight = window.visualViewport?.height
      || window.innerHeight
      || document.documentElement.clientHeight
      || 800

    let visibleTop = 0
    let visibleBottom = viewportHeight

    for (const container of this.scrollContainers) {
      if (!isWindow(container) && !StickyInclude.isPage(container)) {
        const containerRect = container.getBoundingClientRect()
        visibleTop = Math.max(visibleTop, containerRect.top)
        visibleBottom = Math.min(visibleBottom, containerRect.bottom)
      }
    }

    if (visibleBottom <= visibleTop) {
      const fallbackHeight = this.virtual()?.getFallbackViewportHeight()
        ?? TableVirtualViewport.FALLBACK_VIEWPORT_HEIGHT
      visibleBottom = visibleTop + Math.min(viewportHeight, fallbackHeight)
    }

    return {
      visibleTop,
      visibleBottom
    }
  }

  /**
   * Resets the cached host container width.
   *
   * Сбрасывает кэшированную ширину родительского контейнера.
   */
  resetContainerWidth(): void {
    this.lastContainerWidth = 0
  }

  /**
   * Stops tracking and resets the cached container width on unmount.
   *
   * Останавливает отслеживание и сбрасывает кэшированную ширину контейнера при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopTracking()
    this.resetContainerWidth()
  }

  /**
   * Schedules a coalesced viewport window recalculation on the next animation frame.
   *
   * Планирует объединённый пересчёт видимого окна на следующем кадре анимации.
   */
  readonly schedule = (): void => {
    this.needsWindowUpdate = true
    this.startFrame(this.flush)
  }

  /**
   * Schedules a coalesced row height and column width measurement on the next animation frame.
   *
   * Планирует объединённое измерение высот строк и ширин колонок на следующем кадре анимации.
   */
  readonly scheduleMeasure = (): void => {
    this.needsMeasure = true
    this.startFrame(this.flush)
  }

  /**
   * Attaches passive scroll and resize listeners to all vertical scroll containers, window, and mobile visualViewport.
   *
   * Подключает пассивные слушатели прокрутки и изменения размеров ко всем вертикальным контейнерам, window и мобильному visualViewport.
   */
  startTracking(): void {
    if (!isDomRuntime() || this.trackingActive) {
      return
    }

    this.trackingActive = true
    this.scrollContainers = this.getScrollContainers()

    for (const container of this.scrollContainers) {
      const scrollEvent = new EventItem(
        container,
        'scroll',
        this.schedule,
        { passive: true }
      )
      scrollEvent.start()
      this.eventScroll.push(scrollEvent)
    }

    this.eventResizeWindow = new EventItem(
      window,
      'resize',
      this.scheduleMeasure,
      { passive: true }
    ).start()

    if (this.element.value) {
      this.eventResizeElement = new EventItem(
        this.element.value,
        'resize',
        this.scheduleMeasure
      ).start()

      const containerElement = this.element.value.parentElement

      if (containerElement && containerElement !== this.element.value) {
        this.eventResizeContainer = new EventItem(
          containerElement,
          'resize',
          this.scheduleMeasure
        ).start()
      }
    }

    const viewport = window.visualViewport

    if (viewport) {
      const listener = (): void => this.scheduleMeasure()
      viewport.addEventListener('resize', listener, { passive: true })
      this.visualViewportCleanup = () => {
        viewport.removeEventListener('resize', listener)
      }
    }
  }

  /**
   * Stops all active scroll and resize listeners and cancels pending animation frames.
   *
   * Останавливает все активные слушатели прокрутки и ресайза и отменяет ожидающие кадры анимации.
   */
  stopTracking(): void {
    this.stopFrame()
    this.needsMeasure = false
    this.needsWindowUpdate = false

    for (const scrollEvent of this.eventScroll) {
      scrollEvent.stop()
    }

    this.eventScroll = []
    this.scrollContainers = []

    this.eventResizeWindow?.stop()
    this.eventResizeWindow = undefined

    this.eventResizeContainer?.stop()
    this.eventResizeContainer = undefined

    this.eventResizeElement?.stop()
    this.eventResizeElement = undefined

    this.visualViewportCleanup?.()
    this.visualViewportCleanup = undefined

    this.trackingActive = false
  }

  /**
   * Checks whether an ancestor element is a vertical scroll container.
   *
   * Проверяет, является ли элемент-предок контейнером вертикальной прокрутки.
   * @param candidate inspected ancestor element / проверяемый элемент-предок
   * @returns true when vertical overflow is scrollable / true, если вертикальное переполнение прокручиваемо
   */
  protected isScrollableContainer(candidate: HTMLElement): boolean {
    const style = window.getComputedStyle(candidate)

    return style.overflowY === 'auto'
      || style.overflowY === 'scroll'
      || style.overflow === 'auto'
      || style.overflow === 'scroll'
  }

  /**
   * Batched animation-frame callback forwarding pending flags to the TableVirtual coordinator.
   *
   * Пакетный обработчик кадра анимации, передающий ожидающие флаги координатору TableVirtual.
   */
  protected readonly flush = (): void => {
    const shouldMeasure = this.needsMeasure
    const shouldUpdateWindow = this.needsWindowUpdate

    this.needsMeasure = false
    this.needsWindowUpdate = false

    this.virtual()?.onFlush(shouldMeasure, shouldUpdateWindow)
  }
}
