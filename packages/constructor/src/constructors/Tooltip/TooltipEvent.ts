// ai-none

import { DesignLifecycleDelayAbstract, isDomRuntime, isTab } from '@dxtmisha/functional'

import type { TabIndexInclude } from '../../classes/TabIndexInclude'

import type { TooltipClassesData } from './TooltipClassesData'
import type { TooltipOpen } from './TooltipOpen'
import type { TooltipStatus } from './TooltipStatus'
import type { TooltipStyle } from './TooltipStyle'

import type { TooltipProps } from './props'

/** Debounce delay in milliseconds after mouseover before click toggling is re-enabled / Задержка в миллисекундах после наведения до повторного разрешения переключения кликом */
const DELAY_MOUSEOVER_RESET = 640

/**
 * Class for working with events.
 *
 * Класс для работы с событиями.
 */
export class TooltipEvent extends DesignLifecycleDelayAbstract {
  /** Next transition indicator / Флаг следующего перехода */
  protected next: boolean = false
  /** Animation frame ID for click handler / Идентификатор кадра анимации для обработчика клика */
  protected frameIdClick?: number
  /** Animation frame ID for mouseover handler / Идентификатор кадра анимации для обработчика наведения */
  protected frameIdMouseover?: number
  /** Sequence counter to cancel stale async handlers / Счётчик последовательности для отмены устаревших асинхронных обработчиков */
  protected frameSequence: number = 0
  /** Unmounted flag to prevent post-unmount event actions / Флаг размонтирования для предотвращения действий после размонтирования */
  protected unmounted: boolean = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param classesData function returning class names manager / функция, возвращающая менеджер имен классов
   * @param open function returning open state manager / функция, возвращающая менеджер открытия
   * @param status function returning status manager / функция, возвращающая менеджер статусов
   * @param style function returning style manager / функция, возвращающая менеджер стилей
   * @param tabIndex function returning focus manager of the tooltip / функция, возвращающая менеджер фокуса тултипа
   */
  constructor(
    protected readonly props: Readonly<TooltipProps>,
    protected readonly classesData: () => TooltipClassesData,
    protected readonly open: () => TooltipOpen,
    protected readonly status: () => TooltipStatus,
    protected readonly style: () => TooltipStyle,
    protected readonly tabIndex: () => TabIndexInclude
  ) {
    super()
  }

  /**
   * Resets unmounted flag on mount.
   *
   * Сбрасывает флаг размонтирования при монтировании.
   */
  override readonly onMounted = (): void => {
    this.unmounted = false
  }

  /**
   * Cleanup pending animation frames and timers on unmount.
   *
   * Очистка ожидающих кадров анимации и таймеров при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.unmounted = true
    this.clearAsync()
  }

  /**
   * Events on clicking an element in a mobile application.
   *
   * События при клике на элементе в мобильном приложении.
   */
  readonly onClick = (): void => {
    if (this.isNotEmbedded() && !this.unmounted && isDomRuntime()) {
      const sequence = this.frameSequence

      if (this.frameIdClick !== undefined && typeof cancelAnimationFrame !== 'undefined') {
        cancelAnimationFrame(this.frameIdClick)
        this.removeAnimationFrame(this.frameIdClick)
        this.frameIdClick = undefined
      }

      let frameId: number | undefined
      let isCompleted = false
      frameId = requestAnimationFrame(async () => {
        isCompleted = true
        if (frameId !== undefined) {
          this.removeAnimationFrame(frameId)
          frameId = undefined
        }
        this.frameIdClick = undefined
        if (sequence !== this.frameSequence || this.unmounted) {
          return
        }

        if (!this.next) {
          this.stopTimeout()
          await this.open().toggle(!this.status().open.value, true)
          if (sequence === this.frameSequence && !this.unmounted) {
            this.next = false
          }
        }
      })

      if (!isCompleted) {
        this.frameIdClick = frameId
        this.registerAnimationFrame(frameId)
      }
    }
  }

  /**
   * Opens the tooltip when the control receives the keyboard focus.
   *
   * Открывает тултип, когда элемент управления получает фокус с клавиатуры.
   * @param event focus event / событие фокуса
   */
  readonly onFocusin = ({ target, relatedTarget }: FocusEvent): void => {
    if (
      this.isNotEmbedded()
      && !this.unmounted
      && isDomRuntime()
      && !this.isInTooltip(relatedTarget)
      && target instanceof Element
      && target.matches(':focus-visible')
    ) {
      this.stopTimeout()
      this.next = true

      const sequence = this.frameSequence

      // Safari scrolls to the focused element after the event, so the position is measured in the next frame
      this.startAnimationFrame(() => {
        if (
          sequence !== this.frameSequence
          || this.unmounted
          || target !== document.activeElement
        ) {
          return
        }

        this.open().toggle(true).then()
      })

      this.startTimeout(() => {
        this.next = false
      }, DELAY_MOUSEOVER_RESET)
    }
  }

  /**
   * Closes the tooltip when the focus leaves both the control and the tooltip.
   *
   * Закрывает тултип, когда фокус покидает и элемент управления, и тултип.
   * @param event focus event / событие фокуса
   */
  readonly onFocusout = ({ relatedTarget }: FocusEvent): void => {
    if (
      this.isNotEmbedded()
      && !this.unmounted
      && isDomRuntime()
      && relatedTarget
      && !this.isInTooltip(relatedTarget)
      && !this.classesData().findControlByTarget(relatedTarget)
    ) {
      this.open().toggle(false).then()
    }
  }

  /**
   * Keyboard events of the control: closes by Escape and moves the focus into an interactive tooltip by Tab.
   *
   * События клавиатуры элемента управления: закрытие по Escape и переход фокуса в интерактивный тултип по Tab.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      !this.isNotEmbedded()
      || this.unmounted
      || !this.status().open.value
    ) {
      return
    }

    if (event.key === 'Escape' && !event.isComposing) {
      event.preventDefault()
      this.open().toggle(false, true).then()
    } else if (
      this.props.interactive
      && !event.shiftKey
      && isTab(event)
      // Only the last element of the control leads into the tooltip, otherwise Tab loops between them
      && event.target === this.classesData().findFocusableControl(true)
    ) {
      const element = this.tabIndex().findFirstElement()

      if (element) {
        event.preventDefault()
        element.focus({ preventScroll: true })
      }
    }
  }

  /**
   * Returns the focus to the control when Tab leaves the tooltip.
   * The tooltip is rendered at the end of the page, so the browser order has to be continued from the control.
   *
   * Возвращает фокус на элемент управления, когда Tab покидает тултип.
   * Тултип отрисован в конце страницы, поэтому порядок браузера нужно продолжить от элемента управления.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydownTooltip = (event: KeyboardEvent): void => {
    if (!this.isNotEmbedded() || this.unmounted || !isTab(event)) {
      return
    }

    const control = this.classesData().findFocusableControl(true)

    if (!control) {
      return
    }

    if (event.shiftKey) {
      if (event.target === this.tabIndex().findFirstElement()) {
        event.preventDefault()
        control.focus()
      }
    } else if (event.target === this.tabIndex().findLastElement()) {
      // The default action is kept, so the focus moves to the element after the control
      control.focus()
    }
  }

  /**
   * Element management events on losing focus.
   *
   * События управления элементом при потере фокуса.
   * @param event mouse event / событие мыши
   */
  readonly onMouseout = ({ relatedTarget }: MouseEvent): void => {
    if (
      this.isNotEmbedded()
      && !this.unmounted
      && relatedTarget
    ) {
      this.open().toggle(
        Boolean(this.classesData().findControlByTarget(relatedTarget))
      ).then()
    }
  }

  /**
   * Element management events on receiving focus.
   *
   * События управления элементом при получении фокуса.
   * @param event mouse event / событие мыши
   */
  readonly onMouseover = ({ target }: MouseEvent): void => {
    if (this.isNotEmbedded() && !this.unmounted && isDomRuntime()) {
      this.stopTimeout()
      this.next = true

      const sequence = this.frameSequence

      if (this.frameIdMouseover !== undefined && typeof cancelAnimationFrame !== 'undefined') {
        cancelAnimationFrame(this.frameIdMouseover)
        this.removeAnimationFrame(this.frameIdMouseover)
        this.frameIdMouseover = undefined
      }

      let frameId: number | undefined
      let isCompleted = false
      frameId = requestAnimationFrame(async () => {
        isCompleted = true
        if (frameId !== undefined) {
          this.removeAnimationFrame(frameId)
          frameId = undefined
        }
        this.frameIdMouseover = undefined
        if (sequence !== this.frameSequence || this.unmounted) {
          return
        }

        await this.open().toggle(
          Boolean(this.classesData().findControlByTarget(target))
        )

        if (sequence !== this.frameSequence || this.unmounted) {
          return
        }

        this.startTimeout(() => {
          this.next = false
        }, DELAY_MOUSEOVER_RESET)
      })

      if (!isCompleted) {
        this.frameIdMouseover = frameId
        this.registerAnimationFrame(frameId)
      }
    }
  }

  /**
   * Element management events on receiving focus on the tooltip itself.
   *
   * События управления элементом при получении фокуса на самом тултипе.
   */
  readonly onMouseoverTooltip = (): void => {
    if (!this.unmounted) {
      this.open().noHide()
    }
  }

  /**
   * Event of the end of the transition.
   *
   * Событие окончания трансформации.
   * @param event event data / данные события
   */
  readonly onTransitionend = (event: TransitionEvent): void => {
    if (
      !this.unmounted
      && event.propertyName === 'transform'
      && this.status().open.value
    ) {
      this.style().setMove(true)
    }
  }

  /**
   * Checks whether the target is located inside the tooltip.
   *
   * Проверяет, находится ли цель внутри тултипа.
   * @param target element to check / проверяемый элемент
   * @returns true if the target is inside the tooltip / true, если цель внутри тултипа
   */
  protected isInTooltip(target: EventTarget | null): boolean {
    return target instanceof Node
      && Boolean(document.getElementById(this.classesData().getIdItem())?.contains(target))
  }

  /**
   * Checks if the component is not embedded.
   *
   * Проверяет, не встроен ли компонент.
   * @returns true if not embedded / true, если не встроен
   */
  protected isNotEmbedded(): boolean {
    return !this.props.embedded
  }

  /**
   * Cancels all pending animation frames and timeouts.
   *
   * Отменяет все ожидающие кадры анимации и таймауты.
   */
  protected clearAsync(): void {
    this.frameSequence++
    this.next = false
    this.stopTimeout()

    this.stopAnimationFrame()
    this.frameIdClick = undefined
    this.frameIdMouseover = undefined
  }
}
