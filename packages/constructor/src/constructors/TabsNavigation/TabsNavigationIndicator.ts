import { nextTick, watch } from 'vue'
import {
  DesignLifecycleDelayAbstract,
  type DesignName,
  executeFunctionRef,
  isArray,
  isNull,
  isRtl,
  type ListSelectedList,
  type RefOrNormalOrFunction
} from '@dxtmisha/functional'

import { escapeAttributeValue } from '../../functions/escapeAttributeValue'
import type { TabsNavigationSelected } from './TabsNavigationSelected'

/** Delay in milliseconds before removing temporary indicator transition styles / Задержка в миллисекундах перед очисткой временных стилей перехода индикатора */
const INDICATOR_RESET_DELAY = 384

/**
 * Class for managing active tab selection changes, dynamic slide indicators, and transition animations.
 *
 * Класс для управления изменением активного выделения вкладок, динамическими слайд-индикаторами и анимациями переходов.
 */
export class TabsNavigationIndicator extends DesignLifecycleDelayAbstract<HTMLElement> {
  /** Whether the component has been unmounted / Был ли компонент размонтирован */
  protected isUnmounted = false

  /**
   * Constructor for initializing selection animation indicator tracker.
   *
   * Конструктор для инициализации отслеживания анимации индикатора выбора.
   * @param element main scrollable HTML element or getter function / главный прокручиваемый HTML-элемент или функция-геттер
   * @param naming component naming helper / помощник именования компонента
   * @param selected lazy getter returning selection state manager / ленивый геттер, возвращающий менеджер состояния выделения
   */
  constructor(
    protected readonly element: RefOrNormalOrFunction<HTMLElement | undefined>,
    protected readonly naming: DesignName,
    protected readonly selected: () => TabsNavigationSelected
  ) {
    super()
  }

  /**
   * Resets temporary transition inline styles after transition finishes.
   *
   * Сбрасывает временные инлайновые стили перехода после завершения анимации.
   * @param item HTML element of the tab / HTML-элемент вкладки
   */
  readonly reset = (item: HTMLElement): void => {
    this.startTimeout(() => {
      item.style.removeProperty(this.getStyleLeft())
      item.style.removeProperty(this.getStyleWidth())
    }, INDICATOR_RESET_DELAY, item)
  }

  /**
   * Triggers and animates the transition state when selection changes from one tab to another.
   *
   * Запускает и анимирует состояние перехода при изменении выделения с одной вкладки на другую.
   * @param newSelected index value of the newly selected tab / индексное значение новой выбранной вкладки
   * @param oldSelected index value of the previously selected tab / индексное значение предыдущей выбранной вкладки
   */
  readonly go = async (
    newSelected: ListSelectedList | undefined,
    oldSelected: ListSelectedList | undefined
  ): Promise<void> => {
    await nextTick()

    if (this.isUnmounted) {
      return
    }

    const newItem = this.getItem(newSelected)
    const oldItem = this.getItem(oldSelected)

    if (
      newItem
      && oldItem
    ) {
      const itemClassName = this.getItemClassName()
      const newRectangle = newItem.getBoundingClientRect()
      const oldRectangle = oldItem.getBoundingClientRect()
      const left = oldRectangle.left - newRectangle.left
      const leftVariable = `${left}px ${left >= 0 ? '-' : '+'} var(--${itemClassName}-gap, 0px)`

      newItem.style.setProperty(this.getStyleLeft(), leftVariable)
      newItem.style.setProperty(this.getStyleWidth(), `${oldRectangle.width}px`)

      this.reset(newItem)
    }

    this.startAnimationFrame(() => {
      if (!this.isUnmounted) {
        this.selected().setActual(newSelected)
      }
    }, true)
  }

  /**
   * Registers selection watcher and schedules initial scroll positioning on mount.
   *
   * Регистрирует наблюдатель выбора и планирует начальное позиционирование прокрутки при монтировании.
   */
  override readonly onMounted = (): void => {
    this.isUnmounted = false

    this.stopWatch()
    this.registerWatch(
      watch(
        () => this.selected().item.value,
        (newValue, oldValue) => {
          void this.go(newValue, oldValue)
        }
      )
    )

    this.startAnimationFrame(() => {
      if (!this.isUnmounted) {
        const element = this.getElement()

        if (element) {
          element.scrollLeft = this.getInitialScrollLeft(element)
        }
      }
    })
  }

  /**
   * Cleans up watchers, animation frames, and reset timers on unmount.
   *
   * Очищает наблюдатели, кадры анимации и таймеры сброса при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.isUnmounted = true
    this.stopAll()
  }

  /**
   * Resolves and returns the container HTMLElement.
   *
   * Разрешает и возвращает HTMLElement контейнера.
   * @returns element or undefined / элемент или undefined
   */
  protected getElement(): HTMLElement | undefined {
    return executeFunctionRef(this.element)
  }

  /**
   * Computes initial horizontal scroll position for the selected tab respecting text direction (LTR/RTL)
   * and inline-start bleed padding so initial alignment matches CSS `scroll-snap-align: start`.
   *
   * Вычисляет начальную горизонтальную прокрутку для выбранной вкладки с учётом направления текста (LTR/RTL)
   * и начального внутреннего отступа (bleed), чтобы стартовая позиция совпадала с CSS `scroll-snap-align: start`.
   * @param element scrollable container element / прокручиваемый элемент контейнера
   * @returns initial scrollLeft value / начальное значение scrollLeft
   */
  protected getInitialScrollLeft(element: HTMLElement): number {
    const item = this.getItem(this.selected().item.value)

    if (!item) {
      return 0
    }

    const style = getComputedStyle(element)

    if (isRtl(element)) {
      const paddingRight = Number.parseFloat(style.paddingRight) || 0

      return item.offsetLeft + item.offsetWidth + paddingRight - element.clientWidth
    }

    const paddingLeft = Number.parseFloat(style.paddingLeft) || 0

    return item.offsetLeft - paddingLeft
  }

  /**
   * Queries and returns the specific tab element by its unique index value.
   *
   * Находит и возвращает конкретный элемент вкладки по его уникальному индексному значению.
   * @param selected selected tab value / значение выбранной вкладки
   * @returns tab HTMLElement or undefined / HTMLElement вкладки или undefined
   */
  protected getItem(selected?: ListSelectedList): HTMLElement | undefined {
    const value = isArray(selected) ? selected[0] : selected

    if (isNull(value)) {
      return undefined
    }

    const escapedValue = escapeAttributeValue(value)

    return this.getElement()?.querySelector<HTMLElement>(`[data-value="${escapedValue}"]`) || undefined
  }

  /**
   * Returns the sub-class name suffix for the tab item component.
   *
   * Возвращает суффикс имени подкласса для компонента элемента вкладки.
   * @returns tab item class name suffix / суффикс имени класса вкладки
   */
  protected getItemClassName(): string {
    return `${this.naming.getDesign()}-item`
  }

  /**
   * Returns the CSS custom property name for indicator horizontal offset.
   *
   * Возвращает имя CSS-переменной для горизонтального смещения индикатора.
   * @returns CSS custom property name / имя CSS-переменной
   */
  protected getStyleLeft(): string {
    return `--${this.getItemClassName()}-sys-left`
  }

  /**
   * Returns the CSS custom property name for indicator width.
   *
   * Возвращает имя CSS-переменной для ширины индикатора.
   * @returns CSS custom property name / имя CSS-переменной
   */
  protected getStyleWidth(): string {
    return `--${this.getItemClassName()}-sys-width`
  }
}
