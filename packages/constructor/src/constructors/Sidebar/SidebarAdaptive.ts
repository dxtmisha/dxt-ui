import { ref, watch } from 'vue'
import { DesignLifecycleAbstract, EventItem, isDomRuntime } from '@dxtmisha/functional'

import {
  type ResizeObserverBatchItem,
  ResizeObserverInstance
} from '../../classes/ResizeObserverInstance'

import { __SIDEBAR_STATIC_NAME } from './basicTypes'
import type { SidebarProps } from './props'

/**
 * Detects the screens on which the panel is always visible.
 * The breakpoints belong to the styles of the theme: they set a CSS variable on the panel, which is read here.
 *
 * Определяет экраны, на которых панель видна всегда.
 * Точки перелома принадлежат стилям темы: они задают на панели CSS-переменную, которая читается здесь.
 */
export class SidebarAdaptive extends DesignLifecycleAbstract {
  /** Whether the screen keeps the panel visible / Держит ли экран панель видимой */
  protected readonly screen = ref(false)

  /** Containers whose size is watched / Контейнеры, за размером которых идёт слежение */
  protected readonly targets = new Set<Element>()

  /** Subscriber of the container size / Подписчик на размер контейнера */
  protected readonly observer: ResizeObserverBatchItem = {
    measure: () => true,
    apply: () => this.update()
  }

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param element root element of the panel / корневой элемент панели
   */
  constructor(
    protected readonly props: Readonly<SidebarProps>,
    protected readonly element: () => HTMLElement | undefined
  ) {
    super()
  }

  /**
   * Checks whether the panel is always visible on the current screen.
   *
   * Проверяет, видна ли панель всегда на текущем экране.
   * @returns true for the always visible view / true для всегда видимого вида
   */
  isStatic(): boolean {
    return this.screen.value
  }

  /**
   * Reads the screen and watches its changes.
   *
   * Читает экран и следит за его изменениями.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch([() => this.props.adaptive, () => this.props.container], this.start, { flush: 'post' })
    )

    this.start()
  }

  /**
   * Stops watching the screen.
   *
   * Прекращает слежение за экраном.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.stopEventItem('resize')
    ResizeObserverInstance.getInstance().unobserveAll(this.targets, this.observer)
  }

  /**
   * Reads the requirement of the styles on the current screen.
   *
   * Читает требование стилей на текущем экране.
   */
  protected readonly update = (): void => {
    const element = this.element()

    this.screen.value = Boolean(
      element
      && isDomRuntime()
      && getComputedStyle(element).getPropertyValue(__SIDEBAR_STATIC_NAME).trim() === '1'
    )
  }

  /**
   * Listens to the window size only when the panel is adaptive. A container changes its size
   * without the window, so it is observed separately.
   *
   * Слушает размер окна, только когда панель адаптивная. Контейнер меняет размер
   * без участия окна, поэтому за ним следят отдельно.
   */
  protected readonly start = (): void => {
    if (this.props.adaptive || this.props.container) {
      this.registerEventItem(
        'resize',
        () => new EventItem<Window, Event>(window, 'resize', this.update),
        true
      )
    } else {
      this.stopEventItem('resize')
    }

    this.observeContainer()
    this.update()
  }

  /** Watches the size of the parent of the panel in the container mode / Следит за размером родителя панели в режиме контейнера */
  protected observeContainer(): void {
    const parent = this.props.container ? this.element()?.parentElement : undefined

    ResizeObserverInstance.getInstance().sync(
      this.targets,
      new Set(parent ? [parent] : []),
      this.observer
    )
  }
}
