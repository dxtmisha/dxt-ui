import { ref, watch } from 'vue'
import { EventItem, isDomRuntime } from '@dxtmisha/functional'

import { FrameAbstract } from '../../classes/FrameAbstract'

import { __NAVIGATION_PANEL_COMPACT_NAME } from './basicTypes'
import type { NavigationPanelProps } from './props'

/**
 * Switches the panel to the compact view on the screens set by the `adaptive` property.
 * The breakpoints belong to the styles of the theme: they set a CSS variable on the panel, which is read here.
 *
 * Переключает панель в компактный вид на экранах, заданных свойством `adaptive`.
 * Точки перелома принадлежат стилям темы: они задают на панели CSS-переменную, которая читается здесь.
 */
export class NavigationPanelAdaptive extends FrameAbstract {
  /** Whether the screen requires the compact view / Требует ли экран компактный вид */
  protected readonly screen = ref(false)

  /** View chosen by the user on such a screen / Вид, выбранный пользователем на таком экране */
  protected readonly choice = ref<boolean>()

  /** Whether the view is applied without animation / Применяется ли вид без анимации */
  protected readonly instant = ref(false)

  /** Changes when the views have to be drawn anew / Меняется, когда виды нужно нарисовать заново */
  protected readonly viewsKey = ref(0)

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param element root element of the panel / корневой элемент панели
   */
  constructor(
    protected readonly props: Readonly<NavigationPanelProps>,
    protected readonly element: () => HTMLElement | undefined
  ) {
    super()
  }

  /**
   * Checks whether the screen keeps the panel compact.
   *
   * Проверяет, удерживает ли экран панель компактной.
   * @returns true for the compact view / true для компактного вида
   */
  isCompact(): boolean {
    return this.screen.value && (this.choice.value ?? true)
  }

  /**
   * Checks whether the view has to be changed without animation.
   *
   * Проверяет, нужно ли сменить вид без анимации.
   * @returns true if the animation is switched off / true, если анимация отключена
   */
  isInstant(): boolean {
    return this.instant.value
  }

  /**
   * Returns the key of the views. A new key draws them anew, so the current view appears without a transition.
   *
   * Возвращает ключ видов. Новый ключ рисует их заново, поэтому текущий вид появляется без перехода.
   * @returns key of the views / ключ видов
   */
  getViewsKey(): string {
    return String(this.viewsKey.value)
  }

  /**
   * Remembers the view chosen while the screen keeps the panel compact.
   *
   * Запоминает вид, выбранный, пока экран удерживает панель компактной.
   * @param compact true for the compact view / true для компактного вида
   */
  set(compact: boolean): void {
    if (this.screen.value) {
      this.choice.value = compact
    }
  }

  /**
   * Reads the screen and watches its changes. The first switch happens without animation.
   *
   * Читает экран и следит за его изменениями. Первое переключение происходит без анимации.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(() => this.props.adaptive, this.start, { flush: 'post' }),
      watch(
        [() => this.props.compact, () => this.props.modelCompact],
        ([compact, modelCompact]) => this.set(Boolean(compact || modelCompact))
      )
    )

    if (this.isScreen()) {
      this.instant.value = true
      // Fading of the views cannot be shortened reliably: it may start later than the next frames
      this.viewsKey.value++
      // The first frame paints the new view, the second one returns the transitions
      this.startFrame(() => this.startFrame(() => {
        this.instant.value = false
      }))
    }

    this.start()
  }

  /**
   * Stops watching the screen.
   *
   * Прекращает слежение за экраном.
   */
  override readonly onUnmounted = (): void => {
    this.stopFrame()
    this.stopWatch()
    this.stopEventItem('resize')
  }

  /**
   * Checks whether the styles require the compact view on the current screen.
   *
   * Проверяет, требуют ли стили компактный вид на текущем экране.
   * @returns true if the compact view is required / true, если требуется компактный вид
   */
  protected isScreen(): boolean {
    const element = this.element()

    return Boolean(
      this.props.adaptive
      && element
      && isDomRuntime()
      && getComputedStyle(element).getPropertyValue(__NAVIGATION_PANEL_COMPACT_NAME).trim() === '1'
    )
  }

  /**
   * Applies the requirement of the screen. A new requirement cancels the choice of the user.
   *
   * Применяет требование экрана. Новое требование отменяет выбор пользователя.
   */
  protected readonly update = (): void => {
    const screen = this.isScreen()

    if (screen !== this.screen.value) {
      this.screen.value = screen
      this.choice.value = undefined
    }
  }

  /**
   * Listens to the window size only when the panel is adaptive.
   *
   * Слушает размер окна, только когда панель адаптивная.
   */
  protected readonly start = (): void => {
    if (this.props.adaptive) {
      this.registerEventItem(
        'resize',
        () => new EventItem<Window, Event>(window, 'resize', this.update),
        true
      )
    } else {
      this.stopEventItem('resize')
    }

    this.update()
  }
}
