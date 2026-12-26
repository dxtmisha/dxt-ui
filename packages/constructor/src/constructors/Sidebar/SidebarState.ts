import { type Ref, ref } from 'vue'

import type { ModelInclude } from '../../classes/ModelInclude'

import type { SidebarAdaptive } from './SidebarAdaptive'

import type { SidebarSlotProps } from './basicTypes'
import type { SidebarProps } from './props'

/**
 * State of the panel: whether it is open and whether it covers the page.
 *
 * Состояние панели: открыта ли она и перекрывает ли страницу.
 */
export class SidebarState {
  /** Whether the changes of the panel are animated / Анимируются ли изменения панели */
  protected readonly animated = ref(false)

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param adaptive adaptive view getter / геттер адаптивного вида
   * @param model model of the open property / модель свойства open
   * @param isMounted whether the component is mounted / смонтирован ли компонент
   */
  constructor(
    protected readonly props: Readonly<SidebarProps>,
    protected readonly adaptive: () => SidebarAdaptive,
    protected readonly model: () => ModelInclude<boolean>,
    protected readonly isMounted: Ref<boolean>
  ) {
  }

  /**
   * Checks whether the panel is open.
   *
   * Проверяет, открыта ли панель.
   * @returns true for the open panel / true для открытой панели
   */
  isOpen(): boolean {
    return Boolean(this.props.open || this.props.modelOpen)
  }

  /**
   * Checks whether the open panel covers the page. It is known only in the browser.
   *
   * Проверяет, перекрывает ли открытая панель страницу. Это известно только в браузере.
   * @returns true for the panel over the page / true для панели поверх страницы
   */
  isModal(): boolean {
    return this.isMounted.value && this.isOpen() && !this.adaptive().isStatic()
  }

  /**
   * Checks whether the panel is always visible on the current screen.
   *
   * Проверяет, видна ли панель всегда на текущем экране.
   * @returns true for the always visible view / true для всегда видимого вида
   */
  isStatic(): boolean {
    return this.adaptive().isStatic()
  }

  /**
   * Checks whether the changes of the panel are animated.
   *
   * Проверяет, анимируются ли изменения панели.
   * @returns true after opening or closing / true после открытия или закрытия
   */
  isAnimated(): boolean {
    return this.animated.value
  }

  /**
   * Switches the animation. Opening and closing are animated, a change of the screen is not.
   *
   * Переключает анимацию. Открытие и закрытие анимируются, смена экрана — нет.
   * @param animated whether to animate / анимировать ли
   */
  animate(animated: boolean): void {
    this.animated.value = animated
  }

  /**
   * Returns the properties passed to the slot.
   *
   * Возвращает свойства, передаваемые в слот.
   * @returns slot properties / свойства слота
   */
  getSlotProps(): SidebarSlotProps {
    return {
      open: this.isOpen(),
      static: this.adaptive().isStatic(),
      close: this.close,
      toggle: this.toggle
    }
  }

  /**
   * Requests to close the panel.
   *
   * Запрашивает закрытие панели.
   */
  readonly close = (): void => {
    this.model().emit(false)
  }

  /**
   * Requests to open the panel.
   *
   * Запрашивает открытие панели.
   */
  readonly toOpen = (): void => {
    this.setOpen(true)
  }

  /**
   * Requests the open state of the panel.
   *
   * Запрашивает состояние открытия панели.
   * @param open whether the panel is to be open / должна ли панель быть открыта
   */
  readonly setOpen = (open: boolean): void => {
    this.model().emit(open)
  }

  /**
   * Requests to switch between the open and closed panel.
   *
   * Запрашивает переключение между открытой и закрытой панелью.
   */
  readonly toggle = (): void => {
    this.model().emit(!this.isOpen())
  }
}
