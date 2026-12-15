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

  /**
   * Constructor for initializing FieldSize.
   *
   * Конструктор для инициализации FieldSize.
   * @param element main HTML element / главный HTML-элемент
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly element: Ref<HTMLLabelElement | undefined>,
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
      watch(this.element, () => this.update())
    )

    if (isDomRuntime()) {
      this.registerEventItem(
        'resize',
        () => new EventItem(window, 'resize', () => this.update()),
        true
      )
    }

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
        this.left = elementSpace.offsetLeft
        this.right = (elementSpace.parentElement?.offsetWidth ?? 0) - this.left - elementSpace.offsetWidth
      } else {
        this.left = 0
        this.right = 0
      }

      this.title = elementPrefix?.offsetLeft ?? elementSpace?.offsetLeft ?? 0

      if (this.left <= 0) {
        this.update(limit - 1)
      } else {
        this.make()
      }
    })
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
