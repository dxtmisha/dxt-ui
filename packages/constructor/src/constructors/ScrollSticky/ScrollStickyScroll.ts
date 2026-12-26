// ai-none

import { type Ref, watch } from 'vue'
import {
  DesignLifecycleAbstract,
  type DesignName,
  EventRef,
  type ScrollbarWidthRef
} from '@dxtmisha/functional'

import type { ScrollStickyProps } from './props'

/**
 * ScrollStickyScroll manages scroll synchronization event listeners, resize updates,
 * and reactive element watchers across the component lifecycle.
 *
 * Класс ScrollStickyScroll управляет слушателями событий синхронизации прокрутки,
 * обновлениями размеров и реактивными наблюдателями элементов в течение жизненного цикла компонента.
 */
export class ScrollStickyScroll extends DesignLifecycleAbstract {
  /**
   * Checks whether sticky scroll synchronization should be active.
   *
   * Проверяет, должна ли быть активна синхронизация липкой прокрутки.
   * @param props component properties / свойства компонента
   * @returns true when sticky scrollbar is visible / true, когда липкая полоса прокрутки видима
   */
  static is(props?: Readonly<ScrollStickyProps>): boolean {
    return props?.visible !== false
  }

  /** Last scroll element that received inline size CSS variables / Последний элемент прокрутки, получивший CSS-переменные размеров */
  protected lastScrollElement?: HTMLDivElement

  /** Last applied scrollbar height in pixels / Последняя применённая высота полосы прокрутки в пикселях */
  protected lastScrollHeight?: number

  /** Last applied scrollWidth in pixels / Последняя применённая ширина прокрутки в пикселях */
  protected lastScrollWidth?: number

  /** Last scrollLeft programmatically applied to the main element / Последнее значение scrollLeft, программно применённое к основному элементу */
  protected syncedMainLeft?: number

  /** Last scrollLeft programmatically applied to the scroll element / Последнее значение scrollLeft, программно применённое к элементу прокрутки */
  protected syncedScrollLeft?: number

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param element main context element reference / ссылка на основной элемент контекста
   * @param naming component naming helper / помощник именования компонента
   * @param width scrollbar width manager getter / геттер менеджера ширины полосы прокрутки
   * @param scrollElement sticky scrollbar element reference / ссылка на элемент липкой полосы прокрутки
   */
  constructor(
    protected readonly props: Readonly<ScrollStickyProps>,
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly naming: DesignName,
    protected readonly width: () => ScrollbarWidthRef,
    protected readonly scrollElement: Ref<HTMLDivElement | undefined>
  ) {
    super()
  }

  /**
   * Initializes listeners and resizes elements.
   *
   * Инициализирует слушатели и выполняет изменение размеров элементов.
   */
  readonly update = (): void => {
    this.on()
    this.onMain()
  }

  /**
   * Synchronizes the scrollbar's horizontal position with the main element's scroll position.
   *
   * Синхронизирует горизонтальное положение полосы прокрутки с положением прокрутки основного элемента.
   */
  readonly onMain = (): void => {
    this.onResize()
    this.checkScroll((element, scrollElement) => {
      if (
        this.syncedMainLeft !== undefined
        && element.scrollLeft === this.syncedMainLeft
      ) {
        this.syncedMainLeft = undefined
        return
      }

      this.syncedMainLeft = undefined

      if (scrollElement.scrollLeft !== element.scrollLeft) {
        scrollElement.scrollLeft = element.scrollLeft
        this.syncedScrollLeft = scrollElement.scrollLeft
      }
    })
  }

  /**
   * Initializes scroll listeners and reactive watchers on mount.
   *
   * Инициализирует слушатели прокрутки и реактивные наблюдатели при монтировании.
   */
  override readonly onMounted = (): void => {
    this.update()

    this.stopWatch()
    this.registerWatch(
      watch(
        [
          this.element,
          this.scrollElement,
          () => this.width().width.value
        ],
        this.update
      )
    )
  }

  /**
   * Recalculates the scroll width and scrollbar height CSS variables.
   *
   * Пересчитывает CSS-переменные ширины прокрутки и высоты полосы прокрутки.
   */
  readonly onResize = (): void => {
    this.checkScroll((element, scrollElement) => {
      const elementChanged = this.lastScrollElement !== scrollElement
      const nextWidth = element.scrollWidth ?? 0
      const nextScrollHeight = this.width().width.value ?? 0

      if (elementChanged || nextWidth !== this.lastScrollWidth) {
        scrollElement.style.setProperty(
          this.naming.getStyle('width'),
          `${nextWidth}px`
        )
        this.lastScrollWidth = nextWidth
      }

      if (elementChanged || nextScrollHeight !== this.lastScrollHeight) {
        scrollElement.style.setProperty(
          this.naming.getStyle('scrollHeight'),
          `${nextScrollHeight}px`
        )
        this.lastScrollHeight = nextScrollHeight
      }

      this.lastScrollElement = scrollElement
    })
  }

  /**
   * Synchronizes the main element's scroll position with the scrollbar's horizontal position.
   *
   * Синхронизирует положение прокрутки основного элемента с горизонтальным положением полосы прокрутки.
   */
  readonly onScroll = (): void => {
    this.checkScroll((element, scrollElement) => {
      if (
        this.syncedScrollLeft !== undefined
        && scrollElement.scrollLeft === this.syncedScrollLeft
      ) {
        this.syncedScrollLeft = undefined
        return
      }

      this.syncedScrollLeft = undefined

      if (element.scrollLeft !== scrollElement.scrollLeft) {
        element.scrollLeft = scrollElement.scrollLeft
        this.syncedMainLeft = element.scrollLeft
      }
    })
  }

  /**
   * Cleans up scroll listeners and reactive watchers on unmount.
   *
   * Очищает слушатели прокрутки и реактивные наблюдатели при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.lastScrollElement = undefined
    this.lastScrollHeight = undefined
    this.lastScrollWidth = undefined
    this.syncedMainLeft = undefined
    this.syncedScrollLeft = undefined
    this.stopAll()
  }

  /**
   * Returns the list of registered event types.
   *
   * Возвращает список зарегистрированных типов событий.
   * @returns array of event types / массив типов событий
   */
  protected getEventTypes(): string[] {
    return [
      'scroll-sync',
      'resize'
    ]
  }

  /**
   * Helper that executes the callback if both main and scroll elements are available.
   *
   * Вспомогательный метод, который выполняет функцию обратного вызова, если доступны оба элемента.
   * @param callback function to execute / функция для выполнения
   * @returns boolean flag indicating element availability / логический флаг доступности элементов
   */
  protected checkScroll(
    callback?: (
      element: HTMLDivElement,
      scrollElement: HTMLDivElement
    ) => void
  ): boolean {
    const element = this.element.value
    const scrollElement = this.scrollElement.value

    if (
      element
      && scrollElement
    ) {
      callback?.(element, scrollElement)
      return true
    }

    return false
  }

  /**
   * Registers scroll event listeners for both main and scroll elements.
   *
   * Регистрирует слушатели событий прокрутки для основного элемента и элемента полосы прокрутки.
   * @returns current instance / текущий экземпляр
   */
  protected initEvents(): this {
    return this
      .registerEventItem(
        'main',
        () => new EventRef(
          this.element,
          undefined,
          this.getEventTypes(),
          this.onMain
        )
      )
      .registerEventItem(
        'scroll',
        () => new EventRef(
          this.scrollElement,
          undefined,
          'scroll-sync',
          this.onScroll
        )
      )
  }

  /**
   * Activates event listeners if both elements are available, otherwise stops them.
   *
   * Активирует слушатели событий, если доступны оба элемента, иначе останавливает их.
   */
  protected readonly on = (): void => {
    if (this.checkScroll()) {
      this.start()
    } else {
      this.stop()
    }
  }

  /**
   * Starts listening to scroll events on both elements.
   *
   * Начинает прослушивание событий прокрутки на обоих элементах.
   */
  protected start(): void {
    this.initEvents()
      .startEventItem()
  }

  /**
   * Stops listening to scroll events on both elements.
   *
   * Останавливает прослушивание событий прокрутки на обоих элементах.
   */
  protected stop(): void {
    this.lastScrollElement = undefined
    this.lastScrollHeight = undefined
    this.lastScrollWidth = undefined
    this.syncedMainLeft = undefined
    this.syncedScrollLeft = undefined
    this.stopEventItem()
  }
}
