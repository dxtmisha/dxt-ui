import { nextTick, type Ref, watch } from 'vue'
import { EventItem, isDomRuntime, isFunction } from '@dxtmisha/functional'

import { FrameAbstract } from '../../classes/FrameAbstract'

import type { MotionScrollDirection } from './basicTypes'
import type { MotionScrollProps } from './props'
import type { MotionScrollState } from './MotionScrollState'

/** Default rootMargin used by the edge IntersectionObserver / Значение rootMargin по умолчанию для наблюдателя границ */
const DEFAULT_THRESHOLD = '128px 0px'

/** Fallback edge distance in pixels when IntersectionObserver is unavailable / Резервное расстояние до края в пикселях при отсутствии IntersectionObserver */
const FALLBACK_EDGE_PIXELS = 128

/**
 * Observes top and bottom sentinel elements inside the scroll container and preserves
 * scroll offset when new content is prepended above the viewport.
 *
 * Наблюдает за верхним и нижним сенсорными элементами внутри контейнера прокрутки и сохраняет
 * позицию скролла при добавлении нового содержимого сверху.
 */
export class MotionScrollObserver extends FrameAbstract {
  /** Active IntersectionObserver instance / Активный экземпляр IntersectionObserver */
  protected intersectionObserver?: IntersectionObserver

  /** Guards against re-entrant edge triggers during scroll-anchor compensation / Защита от повторного срабатывания во время компенсации скролла */
  protected isCompensating = false

  /** Whether the initial top sentinel snapshot has been processed / Обработан ли первичный снимок верхнего сенсора */
  protected isTopInitialized = false

  /** Whether the initial bottom sentinel snapshot has been processed / Обработан ли первичный снимок нижнего сенсора */
  protected isBottomInitialized = false

  /** Container scrollTop recorded when observation starts / Начальное значение scrollTop контейнера при старте наблюдения */
  protected initialScrollTop = 0

  /**
   * Constructor for MotionScrollObserver.
   *
   * Конструктор для MotionScrollObserver.
   * @param props component properties / свойства компонента
   * @param element scroll container element ref / ссылка на контейнер прокрутки
   * @param sentinelTop top sentinel element ref / ссылка на верхний сенсорный элемент
   * @param sentinelBottom bottom sentinel element ref / ссылка на нижний сенсорный элемент
   * @param state scroll state helper getter / геттер помощника состояния скролла
   */
  constructor(
    protected readonly props: Readonly<MotionScrollProps>,
    protected readonly element: Readonly<Ref<HTMLDivElement | undefined>>,
    protected readonly sentinelTop: Readonly<Ref<HTMLDivElement | undefined>>,
    protected readonly sentinelBottom: Readonly<Ref<HTMLDivElement | undefined>>,
    protected readonly state: () => MotionScrollState
  ) {
    super()
  }

  /**
   * Starts edge observation and lifecycle watchers on mount.
   *
   * Запускает наблюдение за границами и наблюдатели жизненного цикла при монтировании.
   */
  override readonly onMounted = (): void => {
    this.updateObserver()
    this.stopWatch()
    this.registerWatch(
      watch(
        () => [this.props.disabled, this.props.threshold, this.element.value] as const,
        () => this.updateObserver()
      )
    )
  }

  /**
   * Disconnects observers and clears listeners on unmount.
   *
   * Отключает наблюдатели и очищает слушатели при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopFrame()
    this.isCompensating = false
    this.disconnectObserver()
    this.stopEventAll()
  }

  /**
   * Scrolls the matching page marker element inside this container into view.
   *
   * Прокручивает элемент с маркером указанной страницы внутри контейнера в область видимости.
   * @param page numeric page index / числовой индекс страницы
   */
  scrollToPage(page: number): void {
    const container = this.element.value

    if (!isDomRuntime() || !container || !Number.isFinite(page)) {
      return
    }

    const safePage = Math.trunc(page)
    const target = container.querySelector<HTMLElement>(`[data-motion-scroll-page="${safePage}"]`)

    if (target) {
      if (target.offsetParent && target.offsetParent !== container) {
        container.scrollTop = target.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop
      } else {
        container.scrollTop = target.offsetTop
      }
    }
  }

  /**
   * Scrolls the container to its top edge.
   *
   * Прокручивает контейнер к верхнему краю.
   */
  scrollToTop(): void {
    const container = this.element.value

    if (isDomRuntime() && container) {
      container.scrollTop = 0
    }
  }

  /**
   * Scrolls the container to its bottom edge.
   *
   * Прокручивает контейнер к нижнему краю.
   */
  scrollToBottom(): void {
    const container = this.element.value

    if (isDomRuntime() && container) {
      container.scrollTop = container.scrollHeight
    }
  }

  /**
   * Finds the first visible page-marker element inside the scroll container to use as a scroll anchor.
   *
   * Находит первый видимый элемент с маркером страницы внутри контейнера прокрутки для использования как якоря.
   * @param container scroll container element / элемент контейнера прокрутки
   * @returns anchor page key and relative offset, or undefined / ключ страницы якоря и относительное смещение или undefined
   */
  protected getVisibleAnchor(
    container: HTMLDivElement
  ): { page: string, offsetTop: number } | undefined {
    const containerRect = container.getBoundingClientRect()

    if (containerRect.height <= 0) {
      return undefined
    }

    const markers = container.querySelectorAll<HTMLElement>('[data-motion-scroll-page]')

    for (const marker of markers) {
      const page = marker.getAttribute('data-motion-scroll-page')

      if (!page) {
        continue
      }

      const rect = marker.getBoundingClientRect()

      if (rect.bottom > containerRect.top && rect.top < containerRect.bottom) {
        return {
          page,
          offsetTop: rect.top - containerRect.top
        }
      }
    }

    return undefined
  }

  /**
   * Registers the fallback passive scroll listener via EventItem when IntersectionObserver is unavailable.
   *
   * Регистрирует резервный пассивный слушатель scroll через EventItem при отсутствии IntersectionObserver.
   * @param container scroll container element / элемент контейнера прокрутки
   */
  protected addEventScroll(container: HTMLDivElement): void {
    this.registerEventItem(
      'scroll',
      () => new EventItem(
        container,
        'scroll',
        this.onScrollFallback,
        { passive: true }
      ),
      true
    )
  }

  /**
   * Initializes or tears down edge observation depending on runtime and disabled state.
   *
   * Инициализирует или отключает наблюдение за границами в зависимости от окружения и состояния disabled.
   */
  protected updateObserver(): void {
    this.disconnectObserver()
    this.stopEventAll()

    if (!isDomRuntime() || this.props.disabled) {
      return
    }

    const container = this.element.value

    if (!container) {
      return
    }

    if ('IntersectionObserver' in window && isFunction(window.IntersectionObserver)) {
      const topElement = this.sentinelTop.value
      const bottomElement = this.sentinelBottom.value

      this.initialScrollTop = container.scrollTop
      this.intersectionObserver = new IntersectionObserver(
        this.onIntersection,
        {
          root: container,
          rootMargin: this.props.threshold ?? DEFAULT_THRESHOLD,
          threshold: 0
        }
      )

      if (topElement) {
        this.intersectionObserver.observe(topElement)
      }

      if (bottomElement) {
        this.intersectionObserver.observe(bottomElement)
      }

      return
    }

    this.removeEventItem('scroll')
    this.addEventScroll(container)
  }

  /**
   * Disconnects the active IntersectionObserver instance if present.
   *
   * Отключает активный экземпляр IntersectionObserver при его наличии.
   */
  protected disconnectObserver(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect()
      this.intersectionObserver = undefined
    }

    this.isTopInitialized = false
    this.isBottomInitialized = false
    this.initialScrollTop = 0
  }

  /**
   * Handles IntersectionObserver callbacks for the top and bottom sentinel elements.
   *
   * Обрабатывает вызовы IntersectionObserver для верхнего и нижнего сенсорных элементов.
   * @param entries intersection observer entries / записи наблюдателя пересечений
   */
  protected readonly onIntersection = (entries: IntersectionObserverEntry[]): void => {
    const currentScrollTop = this.element.value?.scrollTop ?? 0
    let shiftDirection: MotionScrollDirection | undefined

    for (const entry of entries) {
      if (entry.target === this.sentinelTop.value) {
        if (!this.isTopInitialized) {
          this.isTopInitialized = true

          if (currentScrollTop >= this.initialScrollTop) {
            continue
          }
        }

        if (entry.isIntersecting && !shiftDirection) {
          shiftDirection = 'previous'
        }

        continue
      }

      if (entry.target === this.sentinelBottom.value) {
        if (!this.isBottomInitialized) {
          this.isBottomInitialized = true

          if (currentScrollTop <= this.initialScrollTop) {
            continue
          }
        }

        if (entry.isIntersecting && !shiftDirection) {
          shiftDirection = 'next'
        }
      }
    }

    if (shiftDirection) {
      this.triggerShift(shiftDirection)
    }
  }

  /**
   * Fallback scroll listener used when IntersectionObserver is unavailable.
   *
   * Резервный обработчик события scroll при отсутствии IntersectionObserver.
   */
  protected readonly onScrollFallback = (): void => {
    const container = this.element.value

    if (!container) {
      return
    }

    if (container.scrollTop <= FALLBACK_EDGE_PIXELS) {
      this.triggerShift('previous')
      return
    }

    const remaining = container.scrollHeight - container.scrollTop - container.clientHeight

    if (remaining <= FALLBACK_EDGE_PIXELS) {
      this.triggerShift('next')
    }
  }

  /**
   * Shifts the active page and preserves scroll offset when prepending above the viewport.
   *
   * Смещает активную страницу и сохраняет позицию прокрутки при добавлении содержимого сверху.
   * @param direction transition direction / направление перехода
   */
  protected triggerShift(direction: MotionScrollDirection): void {
    if (this.props.disabled || this.isCompensating) {
      return
    }

    const container = this.element.value

    if (!container) {
      return
    }

    const previousScrollHeight = container.scrollHeight
    const previousScrollTop = container.scrollTop
    const anchor = this.props.preserveScroll !== false
      ? this.getVisibleAnchor(container)
      : undefined
    const shifted = this.state().shift(direction)

    if (!shifted) {
      return
    }

    if (this.props.preserveScroll !== false && (direction === 'previous' || anchor !== undefined)) {
      this.isCompensating = true

      void nextTick(() => {
        this.startFrame(() => {
          const currentContainer = this.element.value

          if (currentContainer) {
            if (anchor) {
              const nextAnchor = currentContainer.querySelector<HTMLElement>(`[data-motion-scroll-page="${anchor.page}"]`)

              if (nextAnchor) {
                const nextOffsetTop = nextAnchor.getBoundingClientRect().top - currentContainer.getBoundingClientRect().top
                const offsetDelta = nextOffsetTop - anchor.offsetTop

                if (Math.abs(offsetDelta) > 0.5) {
                  currentContainer.scrollTop = Math.max(0, currentContainer.scrollTop + offsetDelta)
                }
              } else if (direction === 'previous') {
                const heightDelta = currentContainer.scrollHeight - previousScrollHeight

                if (heightDelta > 0) {
                  currentContainer.scrollTop = previousScrollTop + heightDelta
                }
              }
            } else if (direction === 'previous') {
              const heightDelta = currentContainer.scrollHeight - previousScrollHeight

              if (heightDelta > 0) {
                currentContainer.scrollTop = previousScrollTop + heightDelta
              }
            }
          }

          this.isCompensating = false
        })
      })
    }
  }
}
