// ai-none

import { type Ref, ref } from 'vue'
import { DesignLifecycleDelayAbstract, type DesignName } from '@dxtmisha/functional'

import type { MotionAxisClassStatus } from './basicTypes'

/** Fallback timeout duration for transitionend listener in milliseconds / Длительность резервного таймаута для слушателя transitionend в миллисекундах */
const TRANSITION_END_TIMEOUT_MS = 1024

/** CSS transition property names that complete axis motion / Имена CSS-свойств перехода, завершающих движение по оси */
const TRANSITION_PROPERTIES = /* #__PURE__ */ new Set(['transform', 'translate', 'scale'])

/**
 * Class for managing element DOM states, styles, and animation cycles.
 * It encapsulates CSS class updates, transitions, and scroll block states.
 *
 * Класс для управления состояниями DOM-элементов, стилями и циклами анимации.
 * Инкапсулирует обновления CSS-классов, переходы и состояния блокировки прокрутки.
 */
export class MotionAxisElement extends DesignLifecycleDelayAbstract {
  /** Map of standard slide CSS class names for different states / Карта стандартных имён CSS-классов слайдов для различных состояний */
  protected readonly classStatus: MotionAxisClassStatus

  /** Currently locked scroll ancestor element / Текущий заблокированный родительский элемент прокрутки */
  protected scrollElement?: HTMLElement

  /** Cleanup callback for active transitionend listener / Функция очистки активного слушателя transitionend */
  protected stopListener?: () => void

  /**
   * Constructor for initializing element managers.
   *
   * Конструктор для инициализации менеджеров элементов.
   * @param element window element / элемент окна
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly naming: DesignName
  ) {
    super()

    this.classStatus = {
      main: this.getClassStatusItem(),
      previous: this.getClassStatusItem('previous'),
      preparation: this.getClassStatusItem('preparation'),
      active: this.getClassStatusItem('active')
    }
  }

  /** Reactive state indicating if start of transition has occurred / Реактивное состояние, указывающее, произошел ли старт перехода */
  protected readonly start = ref<boolean>(false)
  /** Reactive state indicating if active transition motion is running / Реактивное состояние, указывающее, запущено ли движение перехода */
  protected readonly move = ref<boolean>(false)

  /**
   * Checks if the element is an active slide.
   *
   * Проверяет, является ли элемент активным слайдом.
   * @param element selected element / выбранный элемент
   * @returns true if active / true если активен
   */
  isActive(element?: HTMLElement | null): boolean {
    return Boolean(element?.classList?.contains(this.classStatus.active))
  }

  /**
   * Returns the primary container element.
   *
   * Возвращает основной элемент контейнера.
   * @returns HTMLDivElement or undefined / HTMLDivElement или undefined
   */
  get(): HTMLDivElement | undefined {
    return this.element.value
  }

  /**
   * Returns a list of all classes by status.
   *
   * Возвращает список всех классов по статусу.
   * @returns mapping of slide classes / сопоставление классов слайдов
   */
  getClassStatus(): MotionAxisClassStatus {
    return this.classStatus
  }

  /**
   * Returns the element for preparation to transition to the active element.
   *
   * Возвращает элемент для подготовки к переходу к активному элементу.
   * @returns preparation element, null, or undefined / элемент подготовки, null или undefined
   */
  getElementPreparation(): HTMLDivElement | null | undefined {
    return this.element.value
      ?.querySelector<HTMLDivElement>(`:scope > .${this.classStatus.preparation}`)
  }

  /**
   * Returns the move state.
   *
   * Возвращает состояние движения.
   * @returns move activation status / статус активации движения
   */
  getMove(): boolean {
    return this.move.value
  }

  /**
   * Returns the start state.
   *
   * Возвращает состояние старта.
   * @returns start activation status / статус активации старта
   */
  getStart(): boolean {
    return this.start.value
  }

  /**
   * Blocks scrolling on the closest scroll container.
   *
   * Блокирует прокрутку в ближайшем контейнере прокрутки.
   */
  blockScroll(): void {
    const scrollElement = this.getElementScroll()

    if (
      this.scrollElement
      && this.scrollElement !== scrollElement
    ) {
      this.returnScroll()
    }

    if (scrollElement) {
      this.scrollElement = scrollElement
      scrollElement.classList.add(this.getClassScrollHidden())
    }
  }

  /**
   * Restores scrolling on the closest scroll container.
   *
   * Восстанавливает прокрутку в ближайшем контейнере прокрутки.
   */
  returnScroll(): void {
    const scrollElement = this.scrollElement ?? this.getElementScroll()

    if (scrollElement) {
      scrollElement.classList.remove(this.getClassScrollHidden())
    }

    this.scrollElement = undefined
  }

  /**
   * Clears active transitionend listener and fallback timeout.
   *
   * Очищает активный слушатель transitionend и резервный таймаут.
   */
  clearEvent(): void {
    this.stopTimeout()

    if (this.stopListener) {
      this.stopListener()
      this.stopListener = undefined
    }
  }

  /**
   * Activates event listeners for animation end.
   *
   * Активизирует события прослушивания окончания анимации.
   * @param callback event listener / обработчик окончания анимации
   */
  initEvent(callback: () => void): void {
    const element = this.element.value

    this.clearEvent()

    if (element) {
      const go = (): void => {
        this.clearEvent()

        if (this.move.value) {
          this.toStop()
          callback()
        }
      }
      const listener = (event: TransitionEvent): void => {
        if (this.isTransitionend(event)) {
          go()
        }
      }

      this.startTimeout(go, TRANSITION_END_TIMEOUT_MS)
      this.stopListener = () => {
        element.removeEventListener('transitionend', listener)
      }

      element.addEventListener('transitionend', listener)
    }
  }

  /**
   * Cleans up pending transition listeners, timers, and scroll lock on unmount.
   *
   * Очищает ожидающие слушатели переходов, таймеры и блокировку прокрутки при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.clearEvent()

    if (this.scrollElement) {
      this.returnScroll()
    }
  }

  /**
   * Stops all active timers, transition listeners, and restores scroll lock if active.
   *
   * Останавливает все активные таймеры, слушатели переходов и восстанавливает прокрутку при наличии блокировки.
   * @returns current instance / текущий экземпляр
   */
  override stopAll(): this {
    super.stopAll()
    this.clearEvent()

    if (this.scrollElement) {
      this.returnScroll()
    }

    return this
  }

  /**
   * Transition to start state.
   *
   * Переход в состояние старта.
   */
  toStart(): void {
    this.start.value = true
  }

  /**
   * End of start state.
   *
   * Окончание состояния старта.
   */
  toEnd(): void {
    this.start.value = false
  }

  /**
   * Transition to move state.
   *
   * Переход в состояние движения.
   */
  toMove(): void {
    this.move.value = true
  }

  /**
   * End of move state.
   *
   * Окончание состояния движения.
   */
  toStop(): void {
    this.move.value = false
  }

  /**
   * Checks if the current transitionend event matches key axis transformation.
   *
   * Проверка соответствия события transitionend ключевому преобразованию осей.
   * @param event event object / объект события
   * @returns true if it is valid transitionend / true если переход валидный
   */
  protected isTransitionend(event: TransitionEvent): boolean {
    const target = event.target as HTMLElement | null

    return TRANSITION_PROPERTIES.has(event.propertyName)
      && target?.parentElement === this.element.value
      && this.isActive(target)
  }

  /**
   * Returns the class name for the scroll element.
   *
   * Возвращает название класса для элемента прокрутки.
   * @returns CSS class name / имя CSS-класса
   */
  protected getClassScroll(): string {
    return this.naming.getSubClass('scroll')
  }

  /**
   * Returns the class name for the hidden scroll element.
   *
   * Возвращает название класса для скрытого элемента прокрутки.
   * @returns CSS class name / имя CSS-класса
   */
  protected getClassScrollHidden(): string {
    return this.naming.getSubClass('scroll--hidden')
  }

  /**
   * Returns class names by status.
   *
   * Возвращает названия классов по статусу.
   * @param status status name / название статуса
   * @returns formatted CSS class string / строка отформатированного CSS-класса
   */
  protected getClassStatusItem(status?: string): string {
    return this.naming.getSubClass(`slide${status ? `--${status}` : ''}`)
  }

  /**
   * Returns the scroll element closest to the container.
   *
   * Возвращает элемент прокрутки, ближайший к контейнеру.
   * @returns scroll HTMLElement or undefined / HTMLElement прокрутки или undefined
   */
  protected getElementScroll(): HTMLElement | undefined {
    return this.element.value?.closest(`.${this.getClassScroll()}`) ?? undefined
  }
}
