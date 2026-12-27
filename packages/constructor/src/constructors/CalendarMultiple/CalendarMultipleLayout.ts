import { ref, type Ref, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  EventItem,
  isDomRuntime
} from '@dxtmisha/functional'

import type { CalendarMultipleResolvedLayout } from './basicTypes'
import type { CalendarMultipleProps } from './props'
import type { CalendarMultipleEmits } from './types'

/** CSS custom property set by adaptive/container breakpoint rules / CSS-переменная, задаваемая правилами адаптивных брейкпоинтов */
const CALENDAR_LAYOUT_PROPERTY = '--sys-calendar-layout'

/** CSS token indicating mobile vertical scroll layout / CSS-токен мобильной вертикальной раскладки */
const CALENDAR_LAYOUT_MOBILE = '--MOBILE--'

/** CSS token indicating desktop multi-column layout / CSS-токен десктопной многоколоночной раскладки */
const CALENDAR_LAYOUT_DESKTOP = '--DESKTOP--'

/**
 * Resolves whether CalendarMultiple displays in desktop multi-column or mobile vertical scroll mode
 * by reading the CSS custom property `--sys-calendar-layout` driven by `adaptive` (@media) and `container` (@container) tokens,
 * with deterministic SSR and non-CSS fallbacks.
 *
 * Определяет режим отображения CalendarMultiple (десктопный многоколоночный или мобильный вертикальный скролл)
 * по CSS-переменной `--sys-calendar-layout`, задаваемой через `adaptive` (@media) и `container` (@container),
 * с детерминированным откатом для SSR и окружений без CSS.
 */
export class CalendarMultipleLayout extends DesignLifecycleAbstract {
  /**
   * Checks whether responsive CSS breakpoint observation is required.
   *
   * Проверяет, требуется ли наблюдение за CSS-брейкпоинтами.
   * @param props component properties / свойства компонента
   * @returns true when adaptive/container queries are active / true, если активны адаптивные или контейнерные запросы
   */
  static is(props?: Readonly<CalendarMultipleProps>): boolean {
    if (props?.container) {
      return true
    }

    return props?.adaptive !== 'desktop' && props?.adaptive !== 'mobileAlways'
  }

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
    this.observedLayout.value = this.getFallbackLayout()
  }

  /** Effective resolved layout respecting explicit adaptive desktop/mobile overrides / Итоговая вычисленная раскладка */
  get resolvedLayout(): CalendarMultipleResolvedLayout {
    if (!this.props.container) {
      if (this.props.adaptive === 'desktop') {
        return 'desktop'
      }

      if (this.props.adaptive === 'mobileAlways') {
        return 'mobile'
      }
    }

    return this.observedLayout.value
  }

  /**
   * Starts responsive observation on mount when adaptive/container breakpoints are active.
   *
   * Запускает адаптивное наблюдение при монтировании, если активны брейкпоинты adaptive/container.
   */
  override readonly onMounted = (): void => {
    this.updateObserver()
    this.startAnimationFrame(() => {
      this.syncLayout()
    })

    this.stopWatch()
    this.registerWatch(
      watch(
        () => [this.props.adaptive, this.props.container, this.element.value] as const,
        () => {
          this.updateObserver()
          this.startAnimationFrame(() => {
            this.syncLayout()
          })
        }
      )
    )
  }

  /**
   * Tears down ResizeObserver, animation frames, and resize listener on unmount.
   *
   * Отключает ResizeObserver, кадры анимации и слушатель resize при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.disconnectObserver()
    this.stopAll()
  }

  /**
   * Returns deterministic layout fallback for SSR or non-CSS environments.
   *
   * Возвращает детерминированную раскладку для SSR или окружений без CSS.
   * @returns fallback layout / раскладка по умолчанию
   */
  protected getFallbackLayout(): CalendarMultipleResolvedLayout {
    if (this.props.adaptive === 'mobileAlways') {
      return 'mobile'
    }

    if (this.props.adaptive === 'desktop') {
      return 'desktop'
    }

    return this.props.ssrLayout ?? 'desktop'
  }

  /**
   * Reads `--sys-calendar-layout` from computed styles and resolves the active layout.
   *
   * Считывает `--sys-calendar-layout` из вычисленных стилей и определяет активную раскладку.
   * @returns resolved layout / вычисленная раскладка
   */
  protected readComputedLayout(): CalendarMultipleResolvedLayout {
    if (!isDomRuntime()) {
      return this.getFallbackLayout()
    }

    const container = this.element.value

    if (container) {
      const rawValue = window
        .getComputedStyle(container)
        .getPropertyValue(CALENDAR_LAYOUT_PROPERTY)
        .trim()
        .replace(/^['"]|['"]$/g, '')

      if (rawValue === CALENDAR_LAYOUT_MOBILE) {
        return 'mobile'
      }

      if (rawValue === CALENDAR_LAYOUT_DESKTOP) {
        return 'desktop'
      }
    }

    return this.getFallbackLayout()
  }

  /**
   * Synchronizes observed layout with the computed CSS token and emits layoutChange on transition.
   *
   * Синхронизирует наблюдаемую раскладку с вычисленным CSS-токеном и отправляет layoutChange при смене.
   */
  protected readonly syncLayout = (): void => {
    const nextLayout = this.readComputedLayout()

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
   * Configures or stops viewport/container resize observation depending on runtime and adaptive props.
   *
   * Настраивает или останавливает наблюдение за размерами в зависимости от окружения и настроек adaptive/container.
   */
  protected updateObserver(): void {
    this.disconnectObserver()
    this.removeEventItem('resize')

    if (!isDomRuntime() || !CalendarMultipleLayout.is(this.props)) {
      this.syncLayout()
      return
    }

    this.syncLayout()

    const container = this.element.value

    if (container && 'ResizeObserver' in window) {
      this.resizeObserver = new ResizeObserver(this.syncLayout)
      this.resizeObserver.observe(container)
    }

    this.registerEventItem(
      'resize',
      () => new EventItem(window, 'resize', this.syncLayout, { passive: true }),
      true
    )
  }
}
