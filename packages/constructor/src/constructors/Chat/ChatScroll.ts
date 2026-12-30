import { nextTick, ref, type Ref, unref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleDelayAbstract,
  isDomRuntime,
  isFilled
} from '@dxtmisha/functional'

import type { ChatProps } from './props'
import type { ChatEmits } from './types'

/**
 * Scroll coordinator for Chat managing smart auto-scroll, bottom-edge detection,
 * and jump-to-quoted-message highlighting.
 *
 * Координатор прокрутки для Chat: умный автоскролл, определение нижнего края
 * и прокрутка к цитируемому сообщению с кратковременной подсветкой.
 */
export class ChatScroll extends DesignLifecycleDelayAbstract {
  /** Whether the scroll container is currently near the bottom / Находится ли прокрутка у нижнего края */
  readonly atBottom = ref<boolean>(true)

  /** Identifier of the message briefly highlighted after jump navigation / ID сообщения, подсвеченного после перехода */
  readonly highlightedMessageId = ref<string | undefined>(undefined)

  /** Scroll container DOM element reference / Ссылка на DOM-элемент прокручиваемой области */
  readonly bodyElement = ref<HTMLElement | undefined>(undefined)

  /** Active ResizeObserver tracking thread and container size changes / Активный ResizeObserver для отслеживания изменений размеров ленты и контейнера */
  protected resizeObserver?: ResizeObserver

  /** Flag preventing post-unmount async scroll calls / Флаг защиты от асинхронной прокрутки после размонтирования */
  protected unmounted: boolean = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param emits emit dispatcher / диспетчер событий
   */
  constructor(
    protected readonly props: Readonly<ChatProps>,
    protected readonly emits?: ConstrEmit<ChatEmits>
  ) {
    super()
  }

  /**
   * Checks whether the scroll position is currently at the bottom.
   *
   * Проверяет, находится ли прокрутка внизу.
   * @returns true if at bottom / true, если внизу
   */
  isAtBottom(): boolean {
    return this.atBottom.value
  }

  /**
   * Checks whether the floating scroll-to-bottom button should be visible.
   *
   * Проверяет, должна ли отображаться плавающая кнопка прокрутки вниз.
   * @returns true if button should be shown / true, если кнопка должна отображаться
   */
  isScrollBottomVisible(): boolean {
    if (this.props.showScrollBottom === false) {
      return false
    }

    return !this.atBottom.value || Boolean(this.props.unreadCount && this.props.unreadCount > 0)
  }

  /**
   * Initializes scroll monitoring, initial bottom positioning, resize tracking, and auto-scroll watchers on mount.
   *
   * Инициализирует отслеживание прокрутки, начальную позицию внизу, наблюдение за размерами и автоскролл при монтировании.
   */
  override readonly onMounted = (): void => {
    this.unmounted = false
    this.initResizeObserver()

    if (this.isAutoScrollEnabled()) {
      this.scrollToBottom('auto')
      this.startAnimationFrame(() => {
        if (
          !this.unmounted
          && this.isAutoScrollEnabled()
          && this.atBottom.value
          && !this.highlightedMessageId.value
        ) {
          this.scrollToBottom('auto')
        }
      })
    } else {
      this.onScroll()
    }

    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.getScrollContainer(),
        () => {
          this.initResizeObserver()

          if (
            this.isAutoScrollEnabled()
            && this.atBottom.value
            && !this.highlightedMessageId.value
          ) {
            this.scrollToBottom('auto')
          } else if (!this.isAutoScrollEnabled()) {
            this.onScroll()
          }
        }
      ),
      watch(
        () => {
          const messages = this.props.messages
          const lastMessage = messages?.[messages.length - 1]

          return [
            messages?.length ?? 0,
            lastMessage?.content,
            lastMessage?.status,
            lastMessage?.choices
          ]
        },
        async () => {
          if (this.isAutoScrollEnabled() && this.atBottom.value) {
            await nextTick()

            if (!this.unmounted && this.isAutoScrollEnabled() && this.atBottom.value) {
              this.scrollToBottom('auto')
            }
          }
        }
      )
    )
  }

  /**
   * Updates bottom-edge state from the scroll container metrics.
   *
   * Обновляет флаг нахождения у нижнего края по метрикам контейнера прокрутки.
   */
  readonly onScroll = (): void => {
    const container = this.getScrollContainer()

    if (!container) {
      return
    }

    const rawThreshold = this.props.scrollBottomThreshold ?? 64
    const threshold = Number.isFinite(rawThreshold) ? Math.max(0, rawThreshold) : 64
    const distanceFromBottom = container.scrollHeight - container.scrollTop - container.clientHeight

    this.atBottom.value = distanceFromBottom <= threshold
  }

  /**
   * Handles clicking the floating scroll-to-bottom button.
   *
   * Обрабатывает нажатие плавающей кнопки прокрутки вниз.
   */
  readonly onScrollBottomClick = (): void => {
    this.scrollToBottom()
    this.emits?.('scrollBottom')
  }

  /**
   * Marks coordinator unmounted and disconnects observers to cancel pending async scroll callbacks.
   *
   * Помечает координатор размонтированным и отключает наблюдатели для отмены отложенных прокруток.
   */
  override readonly onUnmounted = (): void => {
    this.unmounted = true
    this.stopResizeObserver()
  }

  /**
   * Scrolls the thread container to the bottom.
   *
   * Прокручивает ленту сообщений к самому низу.
   * @param behavior scroll behavior / режим прокрутки
   */
  readonly scrollToBottom = (behavior?: ScrollBehavior): void => {
    const container = this.getScrollContainer()

    this.atBottom.value = true

    if (!container || !isDomRuntime()) {
      return
    }

    const effectiveBehavior = behavior ?? (this.prefersReducedMotion() ? 'auto' : 'smooth')

    if (effectiveBehavior === 'smooth' && typeof container.scrollTo === 'function') {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth'
      })
    } else {
      container.scrollTop = container.scrollHeight
    }
  }

  /**
   * Scrolls to a specific message by ID and briefly highlights it.
   *
   * Прокручивает к конкретному сообщению по ID и кратковременно подсвечивает его.
   * @param messageId target message ID / идентификатор целевого сообщения
   */
  readonly scrollToMessage = (messageId: string): void => {
    if (!isFilled(messageId)) {
      return
    }

    this.highlightedMessageId.value = messageId
    this.stopTimeout('highlight')

    const duration = this.props.highlightDuration ?? 2_000

    if (Number.isFinite(duration) && duration > 0) {
      this.startTimeout(
        () => {
          if (!this.unmounted && this.highlightedMessageId.value === messageId) {
            this.highlightedMessageId.value = undefined
          }
        },
        duration,
        'highlight'
      )
    }

    const container = this.getScrollContainer()

    if (!container || !isDomRuntime()) {
      return
    }

    const escapedId = typeof CSS !== 'undefined' && typeof CSS.escape === 'function'
      ? CSS.escape(messageId)
      : messageId.replace(/["\\]/g, '\\$&')
    const target = container.querySelector<HTMLElement>(`[data-message-id="${escapedId}"]`)

    if (target && typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({
        behavior: this.prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'center'
      })
    }
  }

  /**
   * Checks whether auto-scroll is enabled in props.
   *
   * Проверяет, включена ли автоматическая прокрутка в свойствах.
   * @returns true if auto-scroll is enabled / true, если автоскролл включён
   */
  protected isAutoScrollEnabled(): boolean {
    return this.props.autoScroll !== false
  }

  /**
   * Resolves the underlying scrollable HTMLElement from bodyElement ref.
   *
   * Получает реальный прокручиваемый HTMLElement из ссылки bodyElement.
   * @returns scrollable element or undefined / прокручиваемый элемент или undefined
   */
  protected getScrollContainer(): HTMLElement | undefined {
    const target = this.bodyElement.value as (HTMLElement & {
      elementHtml?: Ref<HTMLElement | undefined> | HTMLElement
      $el?: HTMLElement
    }) | undefined

    if (!target) {
      return undefined
    }

    return unref(target.elementHtml) ?? target.$el ?? target
  }

  /**
   * Attaches a ResizeObserver to the scroll container and inner thread to keep the bottom anchored while atBottom.
   *
   * Подключает ResizeObserver к контейнеру прокрутки и ленте сообщений для удержания нижней позиции при atBottom.
   */
  protected initResizeObserver(): void {
    this.stopResizeObserver()

    if (!isDomRuntime() || typeof ResizeObserver !== 'function') {
      return
    }

    const container = this.getScrollContainer()

    if (!container) {
      return
    }

    this.resizeObserver = new ResizeObserver(() => {
      if (
        !this.unmounted
        && this.isAutoScrollEnabled()
        && this.atBottom.value
        && !this.highlightedMessageId.value
      ) {
        this.scrollToBottom('auto')
      }
    })

    this.resizeObserver.observe(container)

    if (container.firstElementChild) {
      this.resizeObserver.observe(container.firstElementChild)
    }
  }

  /**
   * Checks user reduced-motion media preference safely.
   *
   * Безопасно проверяет системную настройку prefers-reduced-motion.
   * @returns true when reduced motion is active / true при включённом уменьшении анимации
   */
  protected prefersReducedMotion(): boolean {
    if (!isDomRuntime() || typeof window.matchMedia !== 'function') {
      return false
    }

    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  }

  /**
   * Disconnects the active ResizeObserver if present.
   *
   * Отключает активный ResizeObserver при его наличии.
   */
  protected stopResizeObserver(): void {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect()
      this.resizeObserver = undefined
    }
  }
}
