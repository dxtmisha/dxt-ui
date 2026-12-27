// ai-none

import { ref, type Ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleDelayAbstract,
  EventItem,
  isDomRuntime,
  isRtl
} from '@dxtmisha/functional'

import { ResizeObserverInstance, type ResizeObserverBatchItem } from '../../classes/ResizeObserverInstance'

import type { CarouselSelected } from './CarouselSelected'
import type { CarouselProps } from './props'
import type { CarouselEmits } from './types'

/** Tolerance in pixels for scroll edge comparisons / Допуск в пикселях для сравнения границ прокрутки */
const SCROLL_EDGE_EPSILON = 2
/** Fallback timeout in milliseconds for unlocking programmatic smooth scroll / Резервный таймаут в миллисекундах для снятия блокировки программной прокрутки */
const PROGRAMMATIC_SCROLL_TIMEOUT = 600
/** Difference of a scale from 1 treated as no scaling / Отклонение масштаба от 1, считающееся отсутствием масштабирования */
const SCALE_TOLERANCE = 0.01
/** Debounce delay in milliseconds for scroll synchronization / Задержка в миллисекундах для синхронизации при прокрутке */
const SCROLL_SYNC_DELAY = 80

/**
 * Manages the native CSS Scroll-Snap track element, slide measurement, resize/mutation observation,
 * RTL-aware and vertical-aware scrolling, and active slide synchronization on manual scroll.
 *
 * Управляет нативной дорожкой CSS Scroll-Snap, измерением слайдов, наблюдением за размерами и изменениями DOM,
 * прокруткой с учётом RTL и вертикальной ориентации и синхронизацией активного слайда при ручной прокрутке.
 */
export class CarouselTrack extends DesignLifecycleDelayAbstract {
  /** Total slide count measured from DOM or `props.list` / Общее количество слайдов по DOM или `props.list` */
  readonly count = ref<number>(0)
  /** Whether slide content overflows the track viewport / Переполняет ли содержимое слайдов видимую область дорожки */
  readonly isOverflow = ref<boolean>(false)
  /** Whether the track is scrolled to its start edge / Находится ли дорожка у начального края */
  readonly isStart = ref<boolean>(true)
  /** Whether the track is scrolled to its end edge / Находится ли дорожка у конечного края */
  readonly isEnd = ref<boolean>(true)
  /** Normalized scroll progress between 0 and 1 / Нормализованный прогресс прокрутки от 0 до 1 */
  readonly progress = ref<number>(0)

  /** Currently observed DOM elements for ResizeObserver / Текущие отслеживаемые DOM-элементы для ResizeObserver */
  protected readonly observedElements = new Set<Element>()
  /** MutationObserver watching child list updates in slotted mode / MutationObserver для отслеживания изменений слотовых слайдов */
  protected mutationObserver?: MutationObserver
  /** Active target index during programmatic scrolling / Целевой индекс во время программной прокрутки */
  protected programmaticTarget?: number
  /** Previous start edge state for emitting `reachStart` once per transition / Предыдущее состояние начального края */
  protected previousIsStart: boolean = true
  /** Previous end edge state for emitting `reachEnd` once per transition / Предыдущее состояние конечного края */
  protected previousIsEnd: boolean = true
  /** Cached scroll geometry from ResizeObserver read phase / Кэшированные размеры из фазы чтения ResizeObserver */
  protected pendingMetricsUpdate: boolean = false
  /** Whether the track has no size, for example inside a closed dialog / Не имеет ли дорожка размера, например внутри закрытого диалога */
  protected isHidden: boolean = false

  /** Batch subscriber registered with the shared ResizeObserverInstance / Подписчик для пакетного обновления ResizeObserverInstance */
  protected readonly resizeSubscriber: ResizeObserverBatchItem = {
    measure: () => {
      this.pendingMetricsUpdate = Boolean(this.trackElement.value)
      return this.pendingMetricsUpdate
    },
    apply: () => {
      if (this.pendingMetricsUpdate) {
        this.pendingMetricsUpdate = false
        this.updateMetrics()
        this.alignAfterShow()
      }
    }
  }

  /**
   * Constructor for CarouselTrack.
   *
   * Конструктор для CarouselTrack.
   * @param props component properties / свойства компонента
   * @param trackElement ref to the scrollable track element / ссылка на прокручиваемый элемент дорожки
   * @param selected lazy getter for selection state manager / ленивый геттер менеджера выбора слайда
   * @param getMaxIndex callback returning maximum reachable 1-based slide index / колбэк максимального достижимого индекса слайда
   * @param onMetricsChange callback invoked whenever slide count or viewport size updates / колбэк при изменении размеров или количества слайдов
   * @param emits component event emitter / функция отправки событий компонента
   */
  constructor(
    protected readonly props: Readonly<CarouselProps>,
    protected readonly trackElement: Ref<HTMLDivElement | undefined>,
    protected readonly selected: () => CarouselSelected,
    protected readonly getMaxIndex: () => number,
    protected readonly onMetricsChange?: () => void,
    protected readonly emits?: ConstrEmit<CarouselEmits>
  ) {
    super()
  }

  /**
   * Checks whether the carousel layout is vertical.
   *
   * Проверяет, вертикальна ли ориентация карусели.
   * @returns true if vertical mode is active / true, если включён вертикальный режим
   */
  isVertical(): boolean {
    return Boolean(this.props.vertical)
  }

  /**
   * Returns the underlying scrollable track DOM element.
   *
   * Возвращает базовый прокручиваемый DOM-элемент дорожки.
   * @returns track element or undefined / элемент дорожки или undefined
   */
  getElement(): HTMLDivElement | undefined {
    return this.trackElement.value
  }

  /**
   * Returns all direct HTMLElement slide children inside the track.
   *
   * Возвращает все прямые дочерние HTMLElement-слайды внутри дорожки.
   * @returns array of slide elements / массив элементов слайдов
   */
  getSlides(): HTMLElement[] {
    const track = this.trackElement.value

    if (!track) {
      return []
    }

    const result: HTMLElement[] = []
    const children = track.children
    const length = children.length

    for (let index = 0; index < length; index++) {
      const child = children[index]

      if (child instanceof HTMLElement) {
        result.push(child)
      }
    }

    return result
  }

  /**
   * Returns the total slide count, preferring `props.list.length` for SSR determinism.
   *
   * Возвращает общее количество слайдов, отдавая приоритет `props.list.length` для детерминизма в SSR.
   * @returns total slide count / общее количество слайдов
   */
  getTotal(): number {
    if (this.props.list) {
      return this.props.list.length
    }

    return this.count.value
  }

  /**
   * Scrolls the track smoothly or instantly to align the specified 1-based slide index.
   *
   * Прокручивает дорожку плавно или мгновенно к указанному индексу слайда (начиная с 1).
   * @param index 1-based slide index / индекс слайда (начиная с 1)
   * @param behavior optional scroll behavior override / необязательное переопределение поведения прокрутки
   */
  scrollToSlide(index: number, behavior?: ScrollBehavior): void {
    const track = this.trackElement.value

    if (!track || !isDomRuntime()) {
      return
    }

    const slides = this.getSlides()
    const targetSlide = slides[index - 1]

    if (!targetSlide) {
      return
    }

    const resolvedBehavior = this.resolveScrollBehavior(behavior)
    const vertical = this.isVertical()
    const measured = track.getBoundingClientRect()
    const scale = this.getScale(vertical ? measured.height : measured.width, vertical ? track.offsetHeight : track.offsetWidth)
    const trackRect = this.toLayoutRect(measured, scale)
    const slideRect = this.toLayoutRect(targetSlide.getBoundingClientRect(), scale)
    const scrollPadding = this.getScrollPadding(track)
    const snapAlign = this.props.snapAlign ?? 'start'

    let delta: number

    if (vertical) {
      const availableSize = track.clientHeight - scrollPadding.start - scrollPadding.end

      if (snapAlign === 'center') {
        delta = (slideRect.top - trackRect.top - scrollPadding.start) - (availableSize - slideRect.height) / 2
      } else if (snapAlign === 'end') {
        delta = (slideRect.bottom - trackRect.bottom + scrollPadding.end)
      } else {
        delta = slideRect.top - trackRect.top - scrollPadding.start
      }
    } else {
      const rtl = isRtl(track)
      const paddingLeft = rtl ? scrollPadding.end : scrollPadding.start
      const paddingRight = rtl ? scrollPadding.start : scrollPadding.end
      const availableSize = track.clientWidth - paddingLeft - paddingRight

      if (snapAlign === 'center') {
        delta = (slideRect.left - trackRect.left - paddingLeft) - (availableSize - slideRect.width) / 2
      } else if (snapAlign === 'end') {
        delta = rtl
          ? (slideRect.left - trackRect.left - paddingLeft)
          : (slideRect.right - trackRect.right + paddingRight)
      } else {
        delta = rtl
          ? (slideRect.right - trackRect.right + paddingRight)
          : (slideRect.left - trackRect.left - paddingLeft)
      }
    }

    const nextScroll = vertical
      ? track.scrollTop + delta
      : track.scrollLeft + delta

    this.programmaticTarget = index
    this.stopTimeout('programmatic')
    this.startTimeout(() => {
      this.programmaticTarget = undefined
      this.updateEdges()
    }, resolvedBehavior === 'smooth' ? PROGRAMMATIC_SCROLL_TIMEOUT : 50, 'programmatic')

    if (typeof track.scrollTo === 'function') {
      track.scrollTo({
        [vertical ? 'top' : 'left']: nextScroll,
        behavior: resolvedBehavior
      })
    } else if (vertical) {
      track.scrollTop = nextScroll
    } else {
      track.scrollLeft = nextScroll
    }

    if (resolvedBehavior !== 'smooth') {
      this.updateEdges()
    }
  }

  /**
   * Re-measures slide count, notifies layout hooks, and updates edge/progress state.
   *
   * Пересчитывает количество слайдов, уведомляет обработчики макета и обновляет состояние границ и прогресса.
   */
  readonly updateMetrics = (): void => {
    const slides = this.getSlides()
    this.count.value = this.props.list ? this.props.list.length : slides.length
    this.onMetricsChange?.()
    this.updateEdges()
  }

  /**
   * Attaches observers and scroll listeners when the component mounts.
   *
   * Подключает наблюдатели и слушатели прокрутки при монтировании компонента.
   */
  override readonly onMounted = (): void => {
    this.stopAll()
    this.bindTrack()
    this.updateMetrics()
    this.selected().clamp()
    this.isHidden = !this.hasSize()

    const initialIndex = this.selected().get()
    if (initialIndex > 1) {
      // `auto` would follow the smooth CSS scroll behavior of the track
      this.scrollToSlide(initialIndex, 'instant')
    }

    this.registerWatch(
      watch(
        () => this.trackElement.value,
        () => {
          this.unbindTrack()
          this.bindTrack()
          this.updateMetrics()
        }
      ),
      watch(
        () => [this.props.list?.length, this.props.vertical],
        () => {
          this.startAnimationFrame(this.updateMetrics)
        }
      )
    )
  }

  /**
   * Releases observers, timers, and DOM listeners on unmount.
   *
   * Освобождает наблюдатели, таймеры и DOM-слушатели при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.unbindTrack()
    this.programmaticTarget = undefined
  }

  /**
   * Restores the selected slide position when a hidden track gets a size,
   * because scrolling has no effect while the track is not displayed.
   *
   * Восстанавливает позицию выбранного слайда, когда скрытая дорожка получает размер,
   * так как прокрутка не действует, пока дорожка не отображается.
   */
  protected alignAfterShow(): void {
    const wasHidden = this.isHidden
    this.isHidden = !this.hasSize()

    if (wasHidden && !this.isHidden) {
      this.scrollToSlide(this.selected().get(), 'instant')
    }
  }

  /**
   * Checks whether the track takes place in the layout.
   *
   * Проверяет, занимает ли дорожка место в макете.
   * @returns true if the track has a size / true, если у дорожки есть размер
   */
  protected hasSize(): boolean {
    const track = this.trackElement.value
    return Boolean(track && (track.clientWidth || track.clientHeight))
  }

  /**
   * Returns the scale applied to the track by transforms of its ancestors.
   *
   * Возвращает масштаб, применённый к дорожке трансформациями предков.
   * @param visual size on the screen / размер на экране
   * @param layout size in the layout / размер в макете
   * @returns scale, 1 when it cannot be measured / масштаб, 1, если его нельзя измерить
   */
  protected getScale(visual: number, layout: number): number {
    if (visual > 0 && layout > 0 && Math.abs(visual / layout - 1) > SCALE_TOLERANCE) {
      return visual / layout
    }

    return 1
  }

  /**
   * Converts screen coordinates of a rectangle to layout pixels used for scrolling.
   *
   * Преобразует экранные координаты прямоугольника в пиксели макета, используемые прокруткой.
   * @param rect rectangle on the screen / прямоугольник на экране
   * @param scale scale of the track / масштаб дорожки
   * @returns rectangle in layout pixels / прямоугольник в пикселях макета
   */
  protected toLayoutRect(
    rect: DOMRect,
    scale: number
  ): Pick<DOMRect, 'left' | 'right' | 'top' | 'bottom' | 'width' | 'height'> {
    return {
      left: rect.left / scale,
      right: rect.right / scale,
      top: rect.top / scale,
      bottom: rect.bottom / scale,
      width: rect.width / scale,
      height: rect.height / scale
    }
  }

  /**
   * Binds scroll, resize, and mutation observers to the current track element.
   *
   * Привязывает слушатели прокрутки, ResizeObserver и MutationObserver к текущему элементу дорожки.
   */
  protected bindTrack(): void {
    const track = this.trackElement.value

    if (!track || !isDomRuntime()) {
      return
    }

    this.registerEventItem(
      'scroll',
      () => new EventItem(track, 'scroll', this.onScroll, { passive: true }),
      true
    )
    this.registerEventItem(
      'scrollend',
      () => new EventItem(track, 'scrollend', this.onScrollEnd, { passive: true }),
      true
    )

    ResizeObserverInstance.getInstance().sync(
      this.observedElements,
      new Set([track]),
      this.resizeSubscriber
    )

    if (typeof MutationObserver !== 'undefined') {
      this.mutationObserver = new MutationObserver(() => {
        this.updateMetrics()
      })
      this.mutationObserver.observe(track, { childList: true })
    }
  }

  /**
   * Unbinds listeners and observers from the track element.
   *
   * Отвязывает слушатели и наблюдатели от элемента дорожки.
   */
  protected unbindTrack(): void {
    this.removeEventItem('scroll', 'scrollend')
    ResizeObserverInstance.getInstance().unobserveAll(
      this.observedElements,
      this.resizeSubscriber
    )
    this.mutationObserver?.disconnect()
    this.mutationObserver = undefined
  }

  /**
   * Detects the 1-based slide index currently closest to the track's snap anchor.
   *
   * Определяет индекс слайда (начиная с 1), ближайшего к точке привязки дорожки.
   * @returns detected 1-based slide index / определённый индекс слайда (начиная с 1)
   */
  protected detectActiveSlide(): number {
    const track = this.trackElement.value
    const slides = this.getSlides()

    if (!track || slides.length === 0) {
      return 1
    }

    const vertical = this.isVertical()
    const trackRect = track.getBoundingClientRect()
    const scrollPadding = this.getScrollPadding(track)
    const snapAlign = this.props.snapAlign ?? 'start'
    const rtl = !vertical && isRtl(track)

    let anchor: number
    if (vertical) {
      anchor = snapAlign === 'center'
        ? trackRect.top + scrollPadding.start + (track.clientHeight - scrollPadding.start - scrollPadding.end) / 2
        : snapAlign === 'end'
          ? trackRect.bottom - scrollPadding.end
          : trackRect.top + scrollPadding.start
    } else {
      const paddingLeft = rtl ? scrollPadding.end : scrollPadding.start
      const paddingRight = rtl ? scrollPadding.start : scrollPadding.end

      anchor = snapAlign === 'center'
        ? trackRect.left + paddingLeft + (track.clientWidth - paddingLeft - paddingRight) / 2
        : snapAlign === 'end'
          ? (rtl ? trackRect.left + paddingLeft : trackRect.right - paddingRight)
          : (rtl ? trackRect.right - paddingRight : trackRect.left + paddingLeft)
    }

    let closestIndex = 1
    let closestDistance = Number.POSITIVE_INFINITY
    const maxIndex = Math.max(1, this.getMaxIndex())
    const limit = Math.min(slides.length, maxIndex)

    for (let index = 0; index < limit; index++) {
      const slide = slides[index]
      if (!slide) {
        continue
      }

      const slideRect = slide.getBoundingClientRect()
      let slideAnchor: number

      if (vertical) {
        slideAnchor = snapAlign === 'center'
          ? slideRect.top + slideRect.height / 2
          : snapAlign === 'end'
            ? slideRect.bottom
            : slideRect.top
      } else {
        slideAnchor = snapAlign === 'center'
          ? slideRect.left + slideRect.width / 2
          : snapAlign === 'end'
            ? (rtl ? slideRect.left : slideRect.right)
            : (rtl ? slideRect.right : slideRect.left)
      }

      const distance = Math.abs(slideAnchor - anchor)
      if (distance < closestDistance) {
        closestDistance = distance
        closestIndex = index + 1
      }
    }

    return closestIndex
  }

  /**
   * Reads computed scroll padding along the active axis.
   *
   * Считывает вычисленный scroll-padding вдоль активной оси.
   * @param track track DOM element / DOM-элемент дорожки
   * @returns start and end scroll padding in pixels / отступы start и end в пикселях
   */
  protected getScrollPadding(track: HTMLElement): { start: number, end: number } {
    if (!isDomRuntime() || typeof getComputedStyle !== 'function') {
      return { start: 0, end: 0 }
    }

    const styles = getComputedStyle(track)
    const vertical = this.isVertical()
    const rawStart = vertical
      ? (styles.scrollPaddingTop || styles.paddingTop)
      : (styles.scrollPaddingInlineStart || styles.paddingInlineStart)
    const rawEnd = vertical
      ? (styles.scrollPaddingBottom || styles.paddingBottom)
      : (styles.scrollPaddingInlineEnd || styles.paddingInlineEnd)

    const start = Number.parseFloat(rawStart)
    const end = Number.parseFloat(rawEnd)

    return {
      start: Number.isFinite(start) ? start : 0,
      end: Number.isFinite(end) ? end : 0
    }
  }

  /**
   * Resolves effective scroll behavior respecting `props.smooth` and reduced motion preference.
   *
   * Определяет итоговое поведение прокрутки с учётом `props.smooth` и настройки `prefers-reduced-motion`.
   * @param behavior explicit override / явное переопределение
   * @returns resolved scroll behavior / итоговое поведение прокрутки
   */
  protected resolveScrollBehavior(behavior?: ScrollBehavior): ScrollBehavior {
    if (behavior) {
      return behavior
    }

    if (this.props.smooth === false) {
      return 'auto'
    }

    if (
      isDomRuntime()
      && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'auto'
    }

    return 'smooth'
  }

  /**
   * Updates edge flags, overflow state, progress ratio, and emits scroll/edge events.
   *
   * Обновляет флаги краёв, переполнение, прогресс и отправляет события прокрутки и краёв.
   */
  protected updateEdges(): void {
    const track = this.trackElement.value

    if (!track) {
      const total = this.getTotal()
      const maxIndex = Math.max(1, this.getMaxIndex())
      this.isOverflow.value = maxIndex > 1
      this.isStart.value = this.selected().get() <= 1
      this.isEnd.value = total <= 1 || this.selected().get() >= maxIndex
      this.progress.value = maxIndex > 1
        ? (this.selected().get() - 1) / (maxIndex - 1)
        : 0
      return
    }

    const vertical = this.isVertical()
    const scrollSize = vertical ? track.scrollHeight : track.scrollWidth
    const clientSize = vertical ? track.clientHeight : track.clientWidth
    const maxScroll = Math.max(0, scrollSize - clientSize)
    const rawOffset = vertical
      ? track.scrollTop
      : Math.abs(track.scrollLeft)
    const clampedOffset = Math.max(0, Math.min(maxScroll, rawOffset))

    const overflow = maxScroll > SCROLL_EDGE_EPSILON
    const atStart = !overflow || clampedOffset <= SCROLL_EDGE_EPSILON
    const atEnd = !overflow || clampedOffset >= maxScroll - SCROLL_EDGE_EPSILON
    const progress = overflow ? clampedOffset / maxScroll : 0

    this.isOverflow.value = overflow
    this.isStart.value = atStart
    this.isEnd.value = atEnd
    this.progress.value = progress

    if (atStart && !this.previousIsStart) {
      this.emits?.('reachStart')
    }

    if (atEnd && !this.previousIsEnd) {
      this.emits?.('reachEnd')
    }

    this.previousIsStart = atStart
    this.previousIsEnd = atEnd

    this.emits?.('scroll', {
      scrollLeft: track.scrollLeft,
      scrollTop: track.scrollTop,
      isStart: atStart,
      isEnd: atEnd,
      progress
    })
  }

  /**
   * Handles native track scroll events with debounced active slide sync.
   *
   * Обрабатывает нативные события прокрутки с отложенной синхронизацией активного слайда.
   */
  protected readonly onScroll = (): void => {
    this.updateEdges()

    if (this.programmaticTarget !== undefined) {
      return
    }

    this.stopTimeout('scrollSync')
    this.startTimeout(() => {
      if (this.programmaticTarget === undefined) {
        const detected = this.detectActiveSlide()
        this.selected().syncFromScroll(detected)
      }
    }, SCROLL_SYNC_DELAY, 'scrollSync')
  }

  /**
   * Finalizes scroll alignment when native `scrollend` fires.
   *
   * Завершает синхронизацию при наступлении нативного события `scrollend`.
   */
  protected readonly onScrollEnd = (): void => {
    this.stopTimeout('programmatic')
    this.stopTimeout('scrollSync')

    if (this.programmaticTarget !== undefined) {
      this.programmaticTarget = undefined
      this.updateEdges()
      return
    }

    const detected = this.detectActiveSlide()
    this.selected().syncFromScroll(detected)
    this.updateEdges()
  }
}
