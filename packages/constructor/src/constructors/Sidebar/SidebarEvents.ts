import { watch } from 'vue'
import { DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { TabIndexInclude } from '../../classes/TabIndexInclude'

import { SidebarInert } from './SidebarInert'
import type { SidebarState } from './SidebarState'

/**
 * Events of the panel over the page: focus and closing by the keyboard.
 *
 * События панели поверх страницы: фокус и закрытие с клавиатуры.
 */
export class SidebarEvents extends DesignLifecycleAbstract {
  /** Panel which made the page around inert / Панель, сделавшая страницу вокруг инертной */
  protected panel?: HTMLElement

  /** Whether the panel is being closed because of the screen / Закрывается ли панель из-за экрана */
  protected closingByScreen = false

  /**
   * Constructor
   *
   * Конструктор
   * @param state panel state getter / геттер состояния панели
   * @param tabIndex focus management getter / геттер управления фокусом
   * @param element root element of the panel / корневой элемент панели
   */
  constructor(
    protected readonly state: () => SidebarState,
    protected readonly tabIndex: () => TabIndexInclude,
    protected readonly element: () => HTMLElement | undefined
  ) {
    super()
  }

  /**
   * Moves the focus into the panel which covers the page and returns it after closing.
   *
   * Переносит фокус в панель, перекрывающую страницу, и возвращает его после закрытия.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(() => this.state().isStatic(), this.updateScreen),
      watch(() => this.state().isOpen(), this.updateAnimation, { flush: 'sync' }),
      watch(() => this.state().isModal(), this.update, { immediate: true, flush: 'post' })
    )
  }

  /**
   * Stops tracking the panel.
   *
   * Прекращает слежение за панелью.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.release()
  }

  /**
   * Closes the panel over the page by Escape. The key which an inner element has already handled is left to it.
   *
   * Закрывает панель поверх страницы по Escape. Клавиша, уже обработанная внутренним элементом, остаётся за ним.
   * @param event keyboard event / событие клавиатуры
   */
  readonly closeByKey = (event: KeyboardEvent): void => {
    if (
      event.key !== 'Escape'
      || event.defaultPrevented
      || event.isComposing
      || !this.state().isModal()
    ) {
      return
    }

    event.preventDefault()
    event.stopPropagation()
    this.state().close()
  }

  /**
   * Traps or releases the focus.
   *
   * Захватывает или освобождает фокус.
   * @param modal whether the panel covers the page / перекрывает ли панель страницу
   * @param previous previous value / предыдущее значение
   */
  protected readonly update = (modal: boolean, previous?: boolean): void => {
    if (modal) {
      this.tabIndex().updateOldElement()
      this.block()
      this.tabIndex().goTo()
    } else if (previous) {
      this.release()
      // The panel which stays open became a part of the page, the focus stays in it
      this.tabIndex().reset(!this.state().isOpen())
    }
  }

  /**
   * Keeps the page still under a finger while the panel covers it. iOS Safari ignores the overflow
   * of the page, so the gesture is canceled wherever the panel has nothing to scroll.
   *
   * Удерживает страницу под пальцем на месте, пока панель перекрывает её. iOS Safari игнорирует overflow
   * страницы, поэтому жест отменяется везде, где в панели нечего прокручивать.
   * @param event touch move event / событие движения пальца
   */
  readonly holdPage = (event: TouchEvent): void => {
    if (
      this.state().isModal()
      && event.cancelable
      && event.touches.length === 1
      && !this.isScrollable(event.target, event.currentTarget)
    ) {
      event.preventDefault()
    }
  }

  /**
   * The open panel which stops being static would cover the page unexpectedly, so it asks to be closed.
   *
   * Открытая панель, переставшая быть постоянной, неожиданно накрыла бы страницу, поэтому просит её закрыть.
   * @param isStatic whether the panel is always visible / видна ли панель всегда
   */
  protected readonly updateScreen = (isStatic: boolean): void => {
    this.state().animate(false)

    if (!isStatic && this.state().isOpen()) {
      this.closingByScreen = true
      this.state().close()
    }
  }

  /**
   * Animates opening and closing, except closing caused by the screen.
   *
   * Анимирует открытие и закрытие, кроме закрытия из-за экрана.
   * @param open whether the panel is open / открыта ли панель
   */
  protected readonly updateAnimation = (open: boolean): void => {
    const byScreen = this.closingByScreen && !open

    this.closingByScreen = false

    if (!byScreen) {
      this.state().animate(!this.state().isStatic())
    }
  }

  /**
   * Checks whether the touched place handles the gesture itself: a field or a scrollable block.
   *
   * Проверяет, обрабатывает ли место касания жест само: поле ввода или прокручиваемый блок.
   * @param target touched element / элемент касания
   * @param root root element of the panel / корневой элемент панели
   * @returns true if the gesture must not be canceled / true, если жест нельзя отменять
   */
  protected isScrollable(target: EventTarget | null, root: EventTarget | null): boolean {
    let node = target instanceof Element ? target : null

    if (node?.matches('input,textarea')) {
      return true
    }

    while (node && node !== root) {
      const { overflowX, overflowY } = getComputedStyle(node)

      if (
        (node.scrollHeight > node.clientHeight && /auto|scroll/.test(overflowY))
        || (node.scrollWidth > node.clientWidth && /auto|scroll/.test(overflowX))
      ) {
        return true
      }

      node = node.parentElement
    }

    return false
  }

  /** Makes the page around the panel inert / Делает страницу вокруг панели инертной */
  protected block(): void {
    this.panel = this.element()

    if (this.panel) {
      SidebarInert.add(this.panel)
    }
  }

  /** Returns the page around the panel / Возвращает страницу вокруг панели */
  protected release(): void {
    if (this.panel) {
      SidebarInert.remove(this.panel)
      this.panel = undefined
    }
  }
}
