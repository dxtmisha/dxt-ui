import { computed, ref, type Ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  EventItem,
  isDomRuntime
} from '@dxtmisha/functional'

import type { CalendarMultipleResolvedLayout } from './basicTypes'
import type { CalendarMultipleProps } from './props'
import type { CalendarMultipleEmits } from './types'

/** Default width threshold separating mobile and desktop layouts / Порог ширины по умолчанию между mobile и desktop */
const DEFAULT_DESKTOP_BREAKPOINT = 640

/**
 * Resolves whether CalendarMultiple displays in desktop multi-column or mobile vertical scroll mode
 * using ResizeObserver in auto mode with deterministic SSR fallback.
 *
 * Определяет режим отображения CalendarMultiple (десктопный многоколоночный или мобильный вертикальный скролл)
 * через ResizeObserver в режиме auto с детерминированным значением для SSR.
 */
export class CalendarMultipleLayout extends DesignLifecycleAbstract {
  /** Observed responsive layout state / Наблюдаемое адаптивное состояние раскладки */
  protected readonly observedLayout = ref<CalendarMultipleResolvedLayout>('desktop')

  /** Active ResizeObserver instance / Активный экземпляр ResizeObserver */
  protected resizeObserver?: ResizeObserver

  /**
   * Constructor for CalendarMultipleLayout.
   *
   * Конструктор для CalendarMultipleLayout.
   * @param props component properties / свойства компонента
   * @param element root container ref / ссылка на корневой контейнер
   * @param emits component event emitter / функция отправки событий компонента
   */
  constructor(
    protected readonly props: Readonly<CalendarMultipleProps>,
    protected readonly element: Readonly<Ref<HTMLDivElement | undefined>>,
    protected readonly emits?: ConstrEmit<CalendarMultipleEmits>
  ) {
    super()
    this.observedLayout.value = this.props.ssrLayout ?? 'desktop'
  }

  /** Effective resolved layout respecting explicit desktop/mobile overrides / Итоговая вычисленная раскладка */
  readonly resolvedLayout = computed<CalendarMultipleResolvedLayout>(() => {
    if (this.props.layout === 'desktop' || this.props.layout === 'mobile') {
      return this.props.layout
    }

    return this.observedLayout.value
  })

  /**
   * Starts responsive container observation on mount when in auto layout mode.
   *
   * Запускает наблюдение за шириной контейнера при монтировании в режиме auto.
   */
  override readonly onMounted = (): void => {
    this.updateObserver()
    this.stopWatch()
    this.registerWatch(
      watch(
        () => [this.props.layout, this.props.desktopBreakpoint, this.element.value] as const,
        () => this.updateObserver()
      )
    )
  }

  /**
   * Tears down ResizeObserver and window resize listener on unmount.
   *
   * Отключает ResizeObserver и слушатель resize при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.disconnectObserver()
    this.stopEventAll()
  }

  /**
   * Measures container width (or window width fallback) and updates observed layout.
   *
   * Измеряет ширину контейнера (или окна) и обновляет наблюдаемую раскладку.
   * @param width explicit width measurement / явное измеренное значение ширины
   */
  protected applyWidth(width: number): void {
    const breakpoint = this.props.desktopBreakpoint ?? DEFAULT_DESKTOP_BREAKPOINT
    const nextLayout: CalendarMultipleResolvedLayout = width >= breakpoint ? 'desktop' : 'mobile'

    if (nextLayout !== this.observedLayout.value) {
      this.observedLayout.value = nextLayout
      this.emits?.('layoutChange', nextLayout)
    }
  }

  /**
   * Disconnects active ResizeObserver if present.
   *
   * Отключает активный ResizeObserver при его наличии.
   */
  protected disconnectObserver(): void {
    if (this.resizeObserver) {
      this.resizeObserver.disconnect()
      this.resizeObserver = undefined
    }
  }

  /**
   * Configures or stops observation depending on runtime and layout mode.
   *
   * Настраивает или останавливает наблюдение в зависимости от окружения и режима раскладки.
   */
  protected updateObserver(): void {
    this.disconnectObserver()
    this.removeEventItem('resize')

    if (!isDomRuntime()) {
      return
    }

    if (this.props.layout === 'desktop' || this.props.layout === 'mobile') {
      return
    }

    const container = this.element.value

    if (container && 'ResizeObserver' in window) {
      const initialWidth = container.clientWidth || window.innerWidth
      this.applyWidth(initialWidth)

      this.resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0]
        const width = entry ? entry.contentRect.width : (container.clientWidth || window.innerWidth)
        this.applyWidth(width)
      })
      this.resizeObserver.observe(container)
      return
    }

    this.applyWidth(window.innerWidth)
    this.registerEventItem(
      'resize',
      () => new EventItem(
        window,
        'resize',
        () => this.applyWidth(window.innerWidth),
        { passive: true }
      )
    )
  }
}
