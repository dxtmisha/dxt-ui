// ai-none

import { ref, type Ref } from 'vue'
import { DesignLifecycleAbstract, EventItem } from '@dxtmisha/functional'

import type { CarouselProps } from './props'

/** Minimum pointer movement in pixels required to enter drag mode / Минимальное смещение указателя в пикселях для начала перетаскивания */
const DRAG_THRESHOLD = 6

/** Interactive controls selector ignored when initiating pointer drag / Селектор интерактивных элементов, игнорируемых при начале перетаскивания */
const INTERACTIVE_SELECTOR = /* #__PURE__ */ [
  'a[href]',
  'button',
  'input',
  'select',
  'textarea',
  '[contenteditable]:not([contenteditable="false"])',
  '[role="button"]'
].join(', ')

/**
 * Adds optional desktop mouse pointer drag-to-scroll support directly on the native scroll track.
 * Touch devices continue using native browser scrolling and inertia without interference.
 *
 * Добавляет опциональное перетаскивание мышью для прокрутки нативной дорожки на десктопе.
 * Сенсорные устройства продолжают использовать нативную прокрутку браузера.
 */
export class CarouselDrag extends DesignLifecycleAbstract {
  /**
   * Checks whether pointer dragging is enabled for the given properties.
   *
   * Проверяет, включено ли перетаскивание указателем для переданных свойств.
   * @param props component properties / свойства компонента
   * @returns true if drag mode is enabled / true, если режим перетаскивания включён
   */
  static is(props?: Readonly<CarouselProps>): boolean {
    return Boolean(props?.drag)
  }

  /** Whether an active mouse drag gesture has passed the threshold / Активен ли жест перетаскивания мышью */
  readonly isDragging = ref<boolean>(false)

  /** Active pointer identifier / Идентификатор активного указателя */
  protected pointerId?: number
  /** Starting pointer coordinate on the active axis / Начальная координата указателя по активной оси */
  protected startCoordinate: number = 0
  /** Starting scroll offset when pointer pressed / Начальное смещение прокрутки при нажатии */
  protected startScrollOffset: number = 0
  /** Whether the click following drag release should be suppressed / Нужно ли подавить событие click после перетаскивания */
  protected suppressClick: boolean = false
  /** Pending timer clearing suppressClick when pointerup occurs outside track / Таймер сброса suppressClick при отпускании вне дорожки */
  protected suppressClickTimer?: ReturnType<typeof setTimeout>

  /**
   * Constructor for CarouselDrag.
   *
   * Конструктор для CarouselDrag.
   * @param props component properties / свойства компонента
   * @param trackElement ref to the scrollable track element / ссылка на прокручиваемый элемент дорожки
   * @param onDragEnd optional callback invoked after drag finishes / необязательный колбэк после завершения перетаскивания
   */
  constructor(
    protected readonly props: Readonly<CarouselProps>,
    protected readonly trackElement: Ref<HTMLDivElement | undefined>,
    protected readonly onDragEnd?: () => void
  ) {
    super()
  }

  /**
   * Attaches pointerdown and capture-phase click listeners on mount.
   *
   * Подключает слушатели pointerdown и click в фазе захвата при монтировании.
   */
  override readonly onMounted = (): void => {
    const track = this.trackElement.value

    if (!track || !CarouselDrag.is(this.props)) {
      return
    }

    this.registerEventItem(
      'pointerdown',
      () => new EventItem(track, 'pointerdown', this.onPointerDown),
      true
    )
    this.registerEventItem(
      'click',
      () => new EventItem(track, 'click', this.onClickCapture, { capture: true }),
      true
    )
    this.registerEventItem(
      'dragstart',
      () => new EventItem(track, 'dragstart', this.onDragStart),
      true
    )
  }

  /**
   * Clears active drag state on unmount.
   *
   * Сбрасывает активное состояние перетаскивания при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.resetDrag()
    this.clearSuppressClick()
  }

  /**
   * Checks whether the pointer event target belongs to an interactive nested control.
   *
   * Проверяет, принадлежит ли цель события вложенному интерактивному элементу.
   * @param target event target / цель события
   * @param track track container element / элемент контейнера дорожки
   * @returns true if drag should be ignored / true, если перетаскивание следует проигнорировать
   */
  protected isInteractiveTarget(target: EventTarget | null, track: HTMLElement): boolean {
    if (!(target instanceof Element)) {
      return false
    }

    const control = target.closest(INTERACTIVE_SELECTOR)
    return Boolean(control && control !== track && track.contains(control))
  }

  /**
   * Resets active drag tracking state.
   *
   * Сбрасывает активное состояние отслеживания перетаскивания.
   */
  protected resetDrag(): void {
    this.pointerId = undefined
    this.isDragging.value = false
    this.removeEventItem('pointermove', 'pointerup', 'pointercancel', 'lostpointercapture', 'blur')
  }

  /**
   * Clears pending click suppression state and timer.
   *
   * Сбрасывает состояние и таймер подавления синтетического клика.
   */
  protected clearSuppressClick(): void {
    if (this.suppressClickTimer !== undefined) {
      clearTimeout(this.suppressClickTimer)
      this.suppressClickTimer = undefined
    }

    this.suppressClick = false
  }

  /**
   * Suppresses the synthetic click emitted right after a completed mouse drag.
   *
   * Подавляет синтетический клик сразу после завершённого перетаскивания мышью.
   * @param event native mouse event / нативное событие мыши
   */
  protected readonly onClickCapture = (event: MouseEvent): void => {
    if (this.suppressClick) {
      this.clearSuppressClick()
      event.preventDefault()
      event.stopPropagation()
    }
  }

  /**
   * Prevents native browser HTML5 image and link dragging while drag-to-scroll is active.
   *
   * Отменяет нативное перетаскивание картинок и ссылок браузером при активном drag-to-scroll.
   * @param event native drag event / нативное событие перетаскивания
   */
  protected readonly onDragStart = (event: DragEvent): void => {
    if (CarouselDrag.is(this.props)) {
      event.preventDefault()
    }
  }

  /**
   * Handles pointer press to initiate desktop mouse drag tracking.
   *
   * Обрабатывает нажатие указателя для начала отслеживания перетаскивания мышью.
   * @param event native pointer event / нативное событие указателя
   */
  protected readonly onPointerDown = (event: PointerEvent): void => {
    this.clearSuppressClick()

    const track = this.trackElement.value

    if (
      !track
      || !CarouselDrag.is(this.props)
      || event.pointerType !== 'mouse'
      || event.button !== 0
      || this.isInteractiveTarget(event.target, track)
    ) {
      return
    }

    if (event.target instanceof HTMLImageElement) {
      event.preventDefault()
    }

    this.pointerId = event.pointerId
    this.startCoordinate = this.props.vertical ? event.clientY : event.clientX
    this.startScrollOffset = this.props.vertical ? track.scrollTop : track.scrollLeft

    this.registerEventItem(
      'pointermove',
      () => new EventItem(window, 'pointermove', this.onPointerMove),
      true
    )
    this.registerEventItem(
      'pointerup',
      () => new EventItem(window, 'pointerup', this.onPointerUp),
      true
    )
    this.registerEventItem(
      'pointercancel',
      () => new EventItem(window, 'pointercancel', this.onPointerUp),
      true
    )
    this.registerEventItem(
      'lostpointercapture',
      () => new EventItem(track, 'lostpointercapture', this.onPointerUp),
      true
    )
    this.registerEventItem(
      'blur',
      () => new EventItem(window, 'blur', this.onWindowBlur),
      true
    )
  }

  /**
   * Translates pointer movement into 1:1 scroll offset updates.
   *
   * Преобразует движение указателя в прямое обновление смещения прокрутки.
   * @param event native pointer event / нативное событие указателя
   */
  protected readonly onPointerMove = (event: PointerEvent): void => {
    const track = this.trackElement.value

    if (!track || event.pointerId !== this.pointerId) {
      return
    }

    const currentCoordinate = this.props.vertical ? event.clientY : event.clientX
    const delta = currentCoordinate - this.startCoordinate

    if (!this.isDragging.value) {
      if (Math.abs(delta) < DRAG_THRESHOLD) {
        return
      }

      this.isDragging.value = true
      this.suppressClick = true
    }

    if (this.props.vertical) {
      track.scrollTop = this.startScrollOffset - delta
    } else {
      track.scrollLeft = this.startScrollOffset - delta
    }
  }

  /**
   * Ends pointer drag gesture and removes window-level listeners.
   *
   * Завершает жест перетаскивания и удаляет глобальные слушатели.
   * @param event native pointer event / нативное событие указателя
   */
  protected readonly onPointerUp = (event: PointerEvent): void => {
    if (event.pointerId !== this.pointerId) {
      return
    }

    const wasDragging = this.isDragging.value
    this.resetDrag()

    if (wasDragging) {
      this.scheduleSuppressClickReset()
      this.onDragEnd?.()
    }
  }

  /**
   * Cancels active drag gesture if the browser window loses focus.
   *
   * Отменяет активное перетаскивание при потере фокуса окном браузера.
   */
  protected readonly onWindowBlur = (): void => {
    if (this.pointerId === undefined) {
      return
    }

    const wasDragging = this.isDragging.value
    this.resetDrag()

    if (wasDragging) {
      this.scheduleSuppressClickReset()
      this.onDragEnd?.()
    }
  }

  /**
   * Schedules clearing suppressClick on the next macrotask so releasing outside the track never blocks future clicks.
   *
   * Планирует сброс suppressClick на следующий макротаск, чтобы отпускание вне дорожки не блокировало последующие клики.
   */
  protected scheduleSuppressClickReset(): void {
    if (this.suppressClickTimer !== undefined) {
      clearTimeout(this.suppressClickTimer)
    }

    this.suppressClickTimer = setTimeout(() => {
      this.suppressClick = false
      this.suppressClickTimer = undefined
    }, 0)
  }
}
