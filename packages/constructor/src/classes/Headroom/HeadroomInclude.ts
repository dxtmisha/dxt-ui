import { watch, type Ref, type WatchStopHandle } from 'vue'
import {
  DesignLifecycleAbstract,
  EventItem,
  type ConstrEmit,
  type DesignName
} from '@dxtmisha/functional'
import { type ElementOrWindow } from '@dxtmisha/functional-basic'

import { HeadroomCalculation } from './HeadroomCalculation'
import { HeadroomElement } from './HeadroomElement'

import type {
  HeadroomEmitsInclude,
  HeadroomExposeInclude,
  HeadroomPropsInclude
} from '../../types/headroomTypes'

/**
 * Headroom logic class managing sticky header position and scroll status calculations.
 * Coordinates element DOM updates, reactive scroll calculations, event binding, and lifecycle watchers.
 *
 * Класс логики Headroom, управляющий липким положением шапки и вычислениями состояния прокрутки.
 * Координирует обновление DOM-элемента, реактивные вычисления прокрутки, привязку событий и наблюдатели жизненного цикла.
 */
export class HeadroomInclude extends DesignLifecycleAbstract {
  /**
   * Checks whether headroom scroll tracking is enabled for the given properties.
   *
   * Проверяет, включено ли отслеживание прокрутки headroom для переданных свойств.
   * @param props input properties / входные свойства
   * @returns true if tracking is active / true, если отслеживание активно
   */
  static is(props?: Readonly<HeadroomPropsInclude>): boolean {
    const threshold = props?.transformThreshold ?? 0

    return Boolean(
      props?.disappears
      || (Number.isFinite(threshold) && threshold > 0)
    )
  }

  /** Headroom DOM element helper / Помощник работы с DOM-элементом headroom */
  protected readonly headroomElement: HeadroomElement

  /** Headroom reactive scroll calculations helper / Помощник реактивных вычислений прокрутки headroom */
  protected readonly calculation: HeadroomCalculation

  /** Scroll event listener instance / Экземпляр слушателя событий прокрутки */
  protected eventScroll?: EventItem<ElementOrWindow, Event>

  /** Registered watcher stop handles / Зарегистрированные функции остановки наблюдателей */
  protected watchStops: WatchStopHandle[] = []

  /**
   * Constructor for HeadroomInclude.
   *
   * Конструктор для HeadroomInclude.
   * @param props input headroom properties / входные свойства headroom
   * @param element reference to target HTML element / ссылка на целевой HTML-элемент
   * @param naming component naming helper / помощник именования компонента
   * @param emits event emitter callback for headroom events / функция генерации событий headroom
   */
  constructor(
    protected readonly props: Readonly<HeadroomPropsInclude>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly naming: DesignName,
    protected readonly emits?: ConstrEmit<HeadroomEmitsInclude>
  ) {
    super()

    this.headroomElement = new HeadroomElement(
      props,
      element,
      naming
    )
    this.calculation = new HeadroomCalculation(
      props,
      this.headroomElement
    )
  }

  /**
   * Exported headroom values and methods.
   *
   * Экспонируемые значения и методы headroom.
   * @returns object with exposed properties and methods / объект с экспонируемыми свойствами и методами
   */
  get expose(): HeadroomExposeInclude {
    return {
      isSticky: () => this.calculation.isSticky.value,
      getValues: () => this.calculation.eventItem,
      update: this.update
    }
  }

  /**
   * Returns the reactive calculations helper instance.
   *
   * Возвращает экземпляр помощника реактивных вычислений.
   * @returns HeadroomCalculation instance / экземпляр HeadroomCalculation
   */
  getCalculation(): HeadroomCalculation {
    return this.calculation
  }

  /**
   * Returns the DOM element helper instance.
   *
   * Возвращает экземпляр помощника работы с DOM-элементом.
   * @returns HeadroomElement instance / экземпляр HeadroomElement
   */
  getElement(): HeadroomElement {
    return this.headroomElement
  }

  /**
   * Recalculates scroll metrics and updates headroom states and element styles.
   *
   * Пересчитывает метрики прокрутки, обновляет состояния headroom и стили элемента.
   */
  readonly update = (): void => {
    this.calculation.update()
    this.updateElement()
  }

  /**
   * Registers reactive watchers and starts scroll tracking on mount.
   *
   * Регистрирует реактивные наблюдатели и запускает отслеживание прокрутки при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatchers()

    this.watchStops.push(
      watch(
        this.calculation.isSticky,
        () => this.emits?.('headroomSticky', this.calculation.eventItem)
      ),
      watch(
        [
          () => this.props.disappears,
          () => this.props.transformThreshold,
          () => this.props.scrollElement
        ],
        () => this.toggle(),
        { immediate: true }
      )
    )
  }

  /**
   * Stops watchers and scroll listeners on unmount.
   *
   * Останавливает наблюдатели и слушатели прокрутки при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatchers()
    this.stop()
  }

  /**
   * Synchronizes target element dataset attributes and CSS custom properties with current calculation metrics.
   *
   * Синхронизирует data-атрибуты и пользовательские CSS-свойства целевого элемента с текущими метриками расчёта.
   * @returns this instance / текущий экземпляр
   */
  protected updateElement(): this {
    const item = this.calculation.eventItem

    this.headroomElement
      .updateData(item)
      .updateTransform(item)
      .updateDisappears(item.disappearsValue)

    return this
  }

  /**
   * Triggers scroll event emit.
   *
   * Вызывает генерацию события прокрутки.
   * @returns this instance / текущий экземпляр
   */
  protected readonly onScroll = (): this => {
    this.update()

    this.emits?.(
      'headroomScroll',
      this.calculation.eventItem
    )

    return this
  }

  /**
   * Starts scroll event listener.
   *
   * Запускает слушатель событий прокрутки.
   * @returns this instance / текущий экземпляр
   */
  protected start(): this {
    const targetElement = this.headroomElement.eventElement

    if (
      this.eventScroll?.isActive()
      && this.eventScroll.getElement() === targetElement
    ) {
      return this
    }

    this.stop()

    if (targetElement) {
      this.eventScroll = new EventItem(
        targetElement,
        'scroll',
        this.onScroll,
        { passive: true }
      )
        .start()
    }

    return this
  }

  /**
   * Stops scroll event listener.
   *
   * Останавливает слушатель событий прокрутки.
   * @returns this instance / текущий экземпляр
   */
  protected stop(): this {
    this.eventScroll?.stop()
    this.eventScroll = undefined

    return this
  }

  /**
   * Stops all registered reactive watchers.
   *
   * Останавливает все зарегистрированные реактивные наблюдатели.
   * @returns this instance / текущий экземпляр
   */
  protected stopWatchers(): this {
    this.watchStops.forEach(stop => stop())
    this.watchStops = []

    return this
  }

  /**
   * Toggles scroll listening and performs initial state calculation.
   *
   * Переключает прослушивание прокрутки и выполняет первоначальный расчет состояния.
   * @returns this instance / текущий экземпляр
   */
  protected toggle(): this {
    if (HeadroomInclude.is(this.props)) {
      this.calculation.updateValue()
      this.update()

      this.start()
    } else {
      this.stop()
      this.calculation.reset()
      this.updateElement()
    }

    return this
  }
}
