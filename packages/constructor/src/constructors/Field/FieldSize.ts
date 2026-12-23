// ai-none

import { type Ref, watch } from 'vue'
import { EventItem, isDomRuntime, type DesignName } from '@dxtmisha/functional'
import { FrameAbstract } from '../../classes/FrameAbstract'

/** Default recursion limit for layout measurement frames / Лимит рекурсии по умолчанию для кадров расчёта разметки */
const UPDATE_LIMIT = 128

/**
 * Class for managing dynamic margins and padding of the input field based on accessory elements (prefix, suffix, space).
 * It calculates values reactively and sets CSS custom variables on the field element.
 *
 * Класс управления динамическими отступами для элемента ввода на основе вспомогательных элементов (префикс, суффикс, разделители).
 * Вычисляет значения реактивно и устанавливает пользовательские переменные CSS на элементе поля.
 */
export class FieldSize extends FrameAbstract {
  /** Offset value from the left / Значение смещения слева */
  protected left: number = 0

  /** Offset value from the right / Значение смещения справа */
  protected right: number = 0

  /** Title offset position value / Значение позиции смещения заголовка */
  protected title: number = 0

  protected resizeObserver?: ResizeObserver

  /**
   * Constructor for initializing FieldSize.
   *
   * Конструктор для инициализации FieldSize.
   * @param element main HTML element / главный HTML-элемент
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly element: Ref<HTMLDivElement | undefined>,
    protected readonly naming: DesignName
  ) {
    super()
  }

  /**
   * Lifecycle hook executed after component mounting.
   * Registers element watcher, window resize listener, and triggers initial layout offset measurement.
   *
   * Хук жизненного цикла, выполняемый после монтирования компонента.
   * Регистрирует наблюдатель элемента, слушатель resize окна и запускает первичный расчёт отступов разметки.
   */
  override readonly onMounted = (): void => {
    this.stopAll()

    this.registerWatch(
      watch(this.element, () => {
        this.initResizeObserver()
        this.update()
      })
    )

    if (isDomRuntime()) {
      this.registerEventItem(
        'resize',
        () => new EventItem(window, 'resize', () => this.update()),
        true
      )
    }

    this.initResizeObserver()
    this.update()
  }

  /**
   * Lifecycle hook executed after component unmounting.
   * Stops registered watchers, event listeners, and pending animation frames.
   *
   * Хук жизненного цикла, выполняемый после демонтирования компонента.
   * Останавливает зарегистрированные наблюдатели, слушатели событий и ожидающие кадры анимации.
   */
  override readonly onUnmounted = (): void => {
    this.stopAll()
    this.stopFrame()
    this.disconnectResizeObserver()
  }

  /**
   * Updates field margins.
   *
   * Обновление отступов поля.
   * @param limit recursion limit to prevent infinite loops / лимит рекурсии для предотвращения бесконечных циклов
   */
  readonly update = (limit: number = UPDATE_LIMIT): void => {
    if (limit <= 0) {
      return
    }

    this.startFrame(() => {
      const elementSpace = this.getElementSpace()
      const elementPrefix = this.getElementPrefix()

      if (elementSpace) {
        const parentWidth = elementSpace.parentElement?.offsetWidth ?? 0
        const rawLeft = elementSpace.offsetLeft
        const rawRight = parentWidth - rawLeft - elementSpace.offsetWidth
        const isRtl = this.isRtl()

        this.left = isRtl ? rawRight : rawLeft
        this.right = isRtl ? rawLeft : rawRight
        this.title = this.getStartOffset(elementPrefix, isRtl, parentWidth) ?? this.left
      } else {
        this.left = 0
        this.right = 0
        this.title = this.getStartOffset(elementPrefix, this.isRtl()) ?? 0
      }

      if (this.left <= 0) {
        this.update(limit - 1)
      } else {
        this.make()
      }
    })
  }

  /**
   * Stops watching the size of the field element.
   *
   * Прекращает отслеживание размера элемента поля.
   */
  protected disconnectResizeObserver(): void {
    this.resizeObserver?.disconnect()
    this.resizeObserver = undefined
  }

  /**
   * Watches the size of the field element, so that a field mounted hidden is measured once it is shown.
   *
   * Отслеживает размер элемента поля, чтобы скрытое при монтировании поле измерялось после его показа.
   */
  protected initResizeObserver(): void {
    this.disconnectResizeObserver()

    const element = this.element.value

    if (
      element
      && isDomRuntime()
      && typeof ResizeObserver !== 'undefined'
    ) {
      this.resizeObserver = new ResizeObserver(() => this.update())
      this.resizeObserver.observe(element)
    }
  }

  /**
   * Checks whether the field element is rendered in right-to-left direction.
   *
   * Проверяет, отображается ли элемент поля в направлении справа налево (RTL).
   * @returns true if computed direction is rtl / true, если вычисленное направление rtl
   */
  protected isRtl(): boolean {
    const element = this.element.value

    if (element && isDomRuntime()) {
      return window.getComputedStyle(element).direction === 'rtl'
    }

    return false
  }

  /**
   * Returns the prefix element.
   *
   * Возвращает элемент с префиксом.
   * @returns prefix DOM element / элемент DOM префикса
   */
  protected getElementPrefix(): HTMLElement | undefined {
    return this.element.value?.querySelector<HTMLElement>(`.${this.naming.getSubClass('prefix')}`) ?? undefined
  }

  /**
   * Returns the space separator element.
   *
   * Возвращает элемент-разделитель (пробел).
   * @returns space DOM element / элемент DOM разделителя
   */
  protected getElementSpace(): HTMLElement | undefined {
    return this.element.value?.querySelector<HTMLElement>(`.${this.naming.getSubClass('body', 'scoreboard', 'space')}`) ?? undefined
  }

  /**
   * Calculates inline-start offset of a child element for LTR and RTL layouts.
   *
   * Вычисляет отступ от начального края (inline-start) дочернего элемента для LTR и RTL.
   * @param target target DOM element / целевой DOM-элемент
   * @param isRtl whether RTL direction is active / активно ли направление RTL
   * @param fallbackParentWidth fallback container width / резервная ширина контейнера
   * @returns inline-start offset in pixels or undefined / отступ от inline-start в пикселях или undefined
   */
  protected getStartOffset(
    target: HTMLElement | undefined,
    isRtl: boolean,
    fallbackParentWidth?: number
  ): number | undefined {
    if (!target) {
      return undefined
    }

    if (isRtl) {
      const parentWidth = target.offsetParent instanceof HTMLElement
        ? target.offsetParent.offsetWidth
        : target.parentElement?.offsetWidth ?? fallbackParentWidth ?? 0

      return parentWidth - target.offsetLeft - target.offsetWidth
    }

    return target.offsetLeft
  }

  /**
   * Updates CSS custom properties for input field margins and triggers show animation state.
   *
   * Обновляет пользовательские свойства CSS для отступов поля ввода и запускает анимацию показа.
   */
  protected make(): void {
    const element = this.element.value

    if (element) {
      element.style.setProperty(this.naming.getStyle('left'), `${this.left}px`)
      element.style.setProperty(this.naming.getStyle('right'), `${this.right}px`)
      element.style.setProperty(this.naming.getStyle('title'), `${this.title}px`)

      if (!element.classList.contains(this.naming.getStatusClass('show'))) {
        this.startFrame(() => {
          element.classList.add(this.naming.getStatusClass('show'))
        })
      }
    }
  }
}
