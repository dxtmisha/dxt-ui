import { ref, watch, type Ref, type VNode } from 'vue'
import {
  type ConstrBind,
  DesignLifecycleDelayAbstract,
  toNumber
} from '@dxtmisha/functional'

import type { GalleryProps } from './props'

/** Selector of the parts of the interface / Селектор частей интерфейса */
const CONTROL_SELECTOR = '[data-gallery-interface]'

/**
 * Visibility of the interface over the image: it moves away after a time without actions
 * or by the hide button.
 *
 * Видимость интерфейса над изображением: он уезжает после времени без действий
 * или по кнопке скрытия.
 */
export class GalleryInterface extends DesignLifecycleDelayAbstract {
  /** Whether the interface is hidden / Скрыт ли интерфейс */
  readonly hidden: Ref<boolean> = ref<boolean>(false)

  /** Body of the viewer / Содержимое просмотрщика */
  protected body?: HTMLElement

  /** Hidden by the button, so a mouse movement does not bring it back / Скрыт кнопкой, поэтому движение мыши его не возвращает */
  protected manual: boolean = false

  /** Whether a pointer is held down / Удерживается ли указатель */
  protected pressed: boolean = false

  /** Whether the mouse is over a part of the interface / Находится ли мышь над частью интерфейса */
  protected over: boolean = false

  /** Whether the focus is moved by the Tab key / Переносится ли фокус клавишей Tab */
  protected tabbing: boolean = false

  /**
   * Constructor for GalleryInterface.
   *
   * Конструктор для GalleryInterface.
   * @param props component properties / свойства компонента
   * @param open lazy getter of the open state / ленивый геттер состояния открытия
   */
  constructor(
    protected readonly props: Readonly<GalleryProps>,
    protected readonly open: () => boolean
  ) {
    super()
  }

  /**
   * Starts and stops the waiting together with the viewer.
   *
   * Запускает и останавливает ожидание вместе с просмотрщиком.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(this.open, open => open ? this.show() : this.reset(), { immediate: true })
    )
  }

  /**
   * Returns the bindings of the viewer body, which follow the actions of the user.
   *
   * Возвращает привязки содержимого просмотрщика, отслеживающие действия пользователя.
   * @returns body bindings / привязки содержимого
   */
  getBinds(): ConstrBind {
    return {
      'data-gallery-hidden': this.hidden.value ? '' : undefined,
      // The body takes the focus when the focused button moves away
      'tabindex': -1,
      'onVnodeMounted': this.onBody,
      'onPointermove': this.onPointermove,
      'onPointerdown': this.onPointerdown,
      'onPointerup': this.onPointerup,
      'onPointercancel': this.onPointerup,
      'onPointerleave': this.onPointerleave,
      // In the capture phase: the zoomable area does not pass the keys and the wheel it handles further
      'onKeydownCapture': this.onKeydown,
      'onWheelPassiveCapture': this.onActivity,
      'onFocusin': this.onActivity
    }
  }

  /**
   * Shows the interface and starts the waiting again.
   *
   * Показывает интерфейс и начинает ожидание заново.
   */
  readonly show = (): void => {
    this.manual = false
    this.hidden.value = false
    this.wait()
  }

  /**
   * Hides the interface until a click, a tap, or the Tab key.
   *
   * Скрывает интерфейс до клика, касания или клавиши Tab.
   */
  readonly hide = (): void => {
    this.manual = true
    this.hidden.value = true
    this.stopTimeout()
    this.body?.focus({ preventScroll: true })
  }

  /**
   * Shows the interface and stops the waiting.
   *
   * Показывает интерфейс и останавливает ожидание.
   */
  reset(): void {
    this.stopTimeout()
    this.manual = false
    this.pressed = false
    this.over = false
    this.tabbing = false
    this.hidden.value = false
  }

  /**
   * Checks whether the user is busy with the interface, so it must stay.
   *
   * Проверяет, занят ли пользователь интерфейсом, поэтому он должен остаться.
   * @returns true if a pointer is held or over the interface, or it has the keyboard focus /
   * true, если указатель удерживается или над интерфейсом, либо интерфейс в фокусе клавиатуры
   */
  protected isBusy(): boolean {
    if (this.pressed || this.over) {
      return true
    }

    // The focus set on open does not count, only the one the user moves with Tab
    const element = this.tabbing ? this.body?.ownerDocument.activeElement : undefined

    return Boolean(element && this.body?.contains(element) && element.closest(CONTROL_SELECTOR))
  }

  /**
   * Returns the time without actions after which the interface is hidden.
   *
   * Возвращает время без действий, после которого интерфейс скрывается.
   * @returns time in milliseconds, 0 turns hiding off / время в миллисекундах, 0 отключает скрытие
   */
  protected getDelay(): number {
    return Math.max(0, toNumber(this.props.hideDelay ?? 3000))
  }

  /**
   * Starts the waiting for the next hiding.
   *
   * Запускает ожидание следующего скрытия.
   */
  protected wait(): void {
    const delay = this.getDelay()

    this.stopTimeout()

    if (delay > 0 && this.open()) {
      this.startTimeout(this.onTimeout, delay)
    }
  }

  /**
   * Hides the interface when the waiting ends.
   *
   * Скрывает интерфейс по окончании ожидания.
   */
  protected readonly onTimeout = (): void => {
    if (this.isBusy()) {
      this.wait()
    } else {
      this.hidden.value = true
    }
  }

  /**
   * Remembers the body of the viewer.
   *
   * Запоминает содержимое просмотрщика.
   * @param vnode body node / узел содержимого
   */
  protected readonly onBody = (vnode: VNode): void => {
    this.body = vnode.el instanceof HTMLElement ? vnode.el : undefined
  }

  /**
   * Returns the interface after an action, unless it was hidden by the button.
   *
   * Возвращает интерфейс после действия, если он не скрыт кнопкой.
   */
  protected readonly onActivity = (): void => {
    if (!this.manual) {
      this.show()
    }
  }

  /**
   * Follows the mouse and touch movements.
   *
   * Отслеживает движения мыши и касания.
   * @param event pointer event / событие указателя
   */
  protected readonly onPointermove = (event: PointerEvent): void => {
    this.pressed = event.buttons > 0
    this.over = event.pointerType === 'mouse'
      && event.target instanceof Element
      && Boolean(event.target.closest(CONTROL_SELECTOR))

    this.onActivity()
  }

  /**
   * A click or a tap always brings the interface back.
   *
   * Клик или касание всегда возвращают интерфейс.
   */
  protected readonly onPointerdown = (): void => {
    this.pressed = true
    this.tabbing = false
    this.show()
  }

  /**
   * Releases the pointer.
   *
   * Отпускает указатель.
   */
  protected readonly onPointerup = (): void => {
    this.pressed = false
  }

  /**
   * Forgets the pointer that left the viewer.
   *
   * Забывает указатель, покинувший просмотрщик.
   */
  protected readonly onPointerleave = (): void => {
    this.over = false
    this.pressed = false
  }

  /**
   * A key brings the interface back. After the hide button only Tab does, so the arrows
   * switch images without it.
   *
   * Клавиша возвращает интерфейс. После кнопки скрытия — только Tab, поэтому стрелки
   * переключают изображения без него.
   * @param event keyboard event / событие клавиатуры
   */
  protected readonly onKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Tab') {
      this.tabbing = true
    }

    if (!this.manual || event.key === 'Tab') {
      this.show()
    }
  }
}
