import { ref, type Ref } from 'vue'
import { DesignLifecycleAbstract, EventItem } from '@dxtmisha/functional'

import { type ResizeObserverBatchItem, ResizeObserverInstance } from '../../classes/ResizeObserverInstance'

import type { ImageZoomPoint } from './basicTypes'
import type { ImageZoomProps } from './props'
import type { ImageZoomState } from './ImageZoomState'

/** Movement in pixels after which a press stops being a tap / Смещение в пикселях, после которого нажатие перестаёт быть касанием */
const TAP_MOVE_LIMIT = 8

/** Longest press in milliseconds counted as a tap / Самое долгое нажатие в миллисекундах, считающееся касанием */
const TAP_DURATION_LIMIT = 300

/** Longest pause between the taps of a double tap / Самая долгая пауза между касаниями двойного касания */
const DOUBLE_TAP_INTERVAL = 300

/** Largest distance between the taps of a double tap / Наибольшее расстояние между касаниями двойного касания */
const DOUBLE_TAP_DISTANCE = 30

/** Wheel sensitivity of a mouse wheel and trackpad scroll / Чувствительность прокрутки колесом и трекпадом */
const WHEEL_SENSITIVITY = 0.002

/** Wheel sensitivity of a trackpad pinch, reported with the Ctrl key / Чувствительность щипка трекпада, передаваемого с клавишей Ctrl */
const PINCH_SENSITIVITY = 0.01

/** Pixel height of one wheel line / Высота одной строки колеса в пикселях */
const WHEEL_LINE_HEIGHT = 16

/** Elements inside the viewport that keep their own pointer behavior / Элементы области, сохраняющие собственное поведение указателя */
const INTERACTIVE_SELECTOR = 'a[href], button, input, select, textarea, [role="button"]'

/**
 * Handles pointer, touch, and wheel gestures of the zoomable image:
 * pinch, drag panning, double tap, and wheel zooming.
 *
 * Обрабатывает жесты указателя, касаний и колеса увеличиваемого изображения:
 * щипок, перемещение, двойное касание и масштабирование колесом.
 */
export class ImageZoomEvents extends DesignLifecycleAbstract implements ResizeObserverBatchItem {
  /** Whether the image is being dragged or pinched / Выполняется ли перемещение или щипок */
  readonly isDragging = ref<boolean>(false)

  /** Elements observed for size changes / Элементы, отслеживаемые на изменение размеров */
  protected readonly observed = new Set<Element>()

  /** Active pointers with their last positions / Активные указатели с последними позициями */
  protected readonly pointers = new Map<number, ImageZoomPoint>()

  /** Previous completed tap / Предыдущее завершённое касание */
  protected lastTap?: { point: ImageZoomPoint, time: number }

  /** Start of the press that may become a tap / Начало нажатия, которое может стать касанием */
  protected press?: { point: ImageZoomPoint, time: number }

  /**
   * Constructor for ImageZoomEvents.
   *
   * Конструктор для ImageZoomEvents.
   * @param props component properties / свойства компонента
   * @param viewport ref to the visible area element / ссылка на элемент видимой области
   * @param state lazy getter of the zoom state / ленивый геттер состояния масштаба
   */
  constructor(
    protected readonly props: Readonly<ImageZoomProps>,
    protected readonly viewport: Ref<HTMLDivElement | undefined>,
    protected readonly state: () => ImageZoomState
  ) {
    super()
  }

  /**
   * Returns whether the offset needs recalculation after a resize.
   *
   * Возвращает, нужно ли пересчитать смещение после изменения размеров.
   * @returns true if the image can be moved / true, если изображение можно перемещать
   */
  measure(): boolean {
    return this.state().isPannable()
  }

  /**
   * Recalculates the offset after a resize.
   *
   * Пересчитывает смещение после изменения размеров.
   */
  apply(): void {
    this.state().update()
  }

  /**
   * Attaches the gesture listeners on mount.
   *
   * Подключает слушатели жестов при монтировании.
   */
  override readonly onMounted = (): void => {
    const viewport = this.viewport.value

    if (!viewport) {
      return
    }

    this.registerEventItem('pointerdown', () => new EventItem(viewport, 'pointerdown', this.onPointerDown), true)
    this.registerEventItem('pointermove', () => new EventItem(viewport, 'pointermove', this.onPointerMove), true)
    this.registerEventItem('pointerup', () => new EventItem(viewport, 'pointerup', this.onPointerUp), true)
    this.registerEventItem('pointercancel', () => new EventItem(viewport, 'pointercancel', this.onPointerCancel), true)
    this.registerEventItem('lostpointercapture', () => new EventItem(viewport, 'lostpointercapture', this.onLostCapture), true)
    this.registerEventItem('blur', () => new EventItem(window, 'blur', this.onWindowBlur), true)
    this.registerEventItem('wheel', () => new EventItem(viewport, 'wheel', this.onWheel, { passive: false }), true)
    this.registerEventItem('touchmove', () => new EventItem(viewport, 'touchmove', this.onTouchMove, { passive: false }), true)
    this.registerEventItem('dragstart', () => new EventItem(viewport, 'dragstart', this.onDragStart), true)

    ResizeObserverInstance.getInstance().sync(this.observed, new Set([viewport]), this)
  }

  /**
   * Releases the size observer and pointer state on unmount.
   *
   * Освобождает наблюдатель размеров и состояние указателей при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    ResizeObserverInstance.getInstance().unobserveAll(this.observed, this)
    this.pointers.clear()
    this.isDragging.value = false
  }

  /**
   * Starts tracking a pointer.
   *
   * Начинает отслеживание указателя.
   * @param event native pointer event / нативное событие указателя
   */
  protected readonly onPointerDown = (event: PointerEvent): void => {
    if (
      this.props.disabled
      || event.button !== 0
      || this.isInteractive(event.target)
    ) {
      return
    }

    const point = { x: event.clientX, y: event.clientY }

    this.pointers.set(event.pointerId, point)
    this.press = this.pointers.size === 1
      ? { point, time: event.timeStamp }
      : undefined

    this.viewport.value?.setPointerCapture?.(event.pointerId)
  }

  /**
   * Pans with one pointer and zooms with two pointers.
   *
   * Перемещает одним указателем и масштабирует двумя.
   * @param event native pointer event / нативное событие указателя
   */
  protected readonly onPointerMove = (event: PointerEvent): void => {
    const previous = this.pointers.get(event.pointerId)

    if (!previous) {
      return
    }

    const current = { x: event.clientX, y: event.clientY }
    this.pointers.set(event.pointerId, current)

    if (this.pointers.size > 1) {
      this.pinch(event.pointerId, previous, current)
      this.isDragging.value = true
      event.stopPropagation()
      return
    }

    if (this.press && this.getDistance(this.press.point, current) > TAP_MOVE_LIMIT) {
      this.press = undefined
    }

    if (!this.state().isPannable()) {
      return
    }

    this.state().pan({
      x: current.x - previous.x,
      y: current.y - previous.y
    })
    this.isDragging.value = true
    event.stopPropagation()
  }

  /**
   * Finishes a gesture and detects a double tap.
   *
   * Завершает жест и определяет двойное касание.
   * @param event native pointer event / нативное событие указателя
   */
  protected readonly onPointerUp = (event: PointerEvent): void => {
    if (!this.pointers.has(event.pointerId)) {
      return
    }

    const press = this.press

    this.release(event.pointerId)

    if (!press || event.timeStamp - press.time > TAP_DURATION_LIMIT) {
      return
    }

    const point = { x: event.clientX, y: event.clientY }

    if (
      this.lastTap
      && event.timeStamp - this.lastTap.time <= DOUBLE_TAP_INTERVAL
      && this.getDistance(this.lastTap.point, point) <= DOUBLE_TAP_DISTANCE
    ) {
      this.lastTap = undefined
      this.state().toggle(this.toCenterPoint(point))
      return
    }

    this.lastTap = { point, time: event.timeStamp }
  }

  /**
   * Drops a gesture interrupted by the browser.
   *
   * Отменяет жест, прерванный браузером.
   * @param event native pointer event / нативное событие указателя
   */
  protected readonly onPointerCancel = (event: PointerEvent): void => {
    this.press = undefined
    this.release(event.pointerId)
  }

  /**
   * Releases a pointer whose capture was lost without `pointerup`.
   * The event bubbling from a child reports its implicit touch capture, not the loss of ours.
   *
   * Освобождает указатель, захват которого потерян без `pointerup`.
   * Всплывающее от дочернего элемента событие сообщает о его неявном захвате касания, а не о потере нашего.
   * @param event native pointer event / нативное событие указателя
   */
  protected readonly onLostCapture = (event: PointerEvent): void => {
    if (event.target === this.viewport.value) {
      this.release(event.pointerId)
    }
  }

  /**
   * Drops all gestures when the window loses focus.
   *
   * Отменяет все жесты, когда окно теряет фокус.
   */
  protected readonly onWindowBlur = (): void => {
    this.press = undefined
    this.pointers.clear()
    this.isDragging.value = false
  }

  /**
   * Zooms with the wheel, or pans a zoomed image on horizontal scrolling.
   *
   * Масштабирует колесом или перемещает увеличенное изображение при горизонтальной прокрутке.
   * @param event native wheel event / нативное событие колеса
   */
  protected readonly onWheel = (event: WheelEvent): void => {
    if (this.props.disabled || this.props.wheel === false) {
      return
    }

    const factor = this.getWheelFactor(event.deltaMode)
    const deltaX = event.deltaX * factor
    const deltaY = event.deltaY * factor

    if (!event.ctrlKey && Math.abs(deltaX) > Math.abs(deltaY)) {
      // Horizontal scrolling of the parent stays available while the image cannot be moved
      if (this.state().isPannable()) {
        event.preventDefault()
        event.stopPropagation()
        this.state().pan({ x: -deltaX, y: -deltaY })
      }

      return
    }

    // At the minimum scale zooming out keeps the page scroll available
    if (!event.ctrlKey && deltaY >= 0 && !this.state().isZoomed()) {
      return
    }

    event.preventDefault()
    event.stopPropagation()

    const sensitivity = event.ctrlKey ? PINCH_SENSITIVITY : WHEEL_SENSITIVITY

    this.state().set(
      this.state().get() * Math.exp(-deltaY * sensitivity),
      this.toCenterPoint({ x: event.clientX, y: event.clientY })
    )
  }

  /**
   * Prevents native scrolling while pinching or panning a zoomed image.
   *
   * Запрещает нативную прокрутку во время щипка или перемещения увеличенного изображения.
   * @param event native touch event / нативное событие касания
   */
  protected readonly onTouchMove = (event: TouchEvent): void => {
    if (
      !this.props.disabled
      && event.cancelable
      && (event.touches.length > 1 || this.state().isPannable())
    ) {
      event.preventDefault()
    }
  }

  /**
   * Disables the native drag of the image.
   *
   * Отключает нативное перетаскивание изображения.
   * @param event native drag event / нативное событие перетаскивания
   */
  protected readonly onDragStart = (event: DragEvent): void => {
    event.preventDefault()
  }

  /**
   * Checks whether the event target is an interactive element inside the viewport.
   *
   * Проверяет, является ли цель события интерактивным элементом внутри области.
   * @param target event target / цель события
   * @returns true if the element is interactive / true, если элемент интерактивный
   */
  protected isInteractive(target: EventTarget | null): boolean {
    if (!(target instanceof Element) || target === this.viewport.value) {
      return false
    }

    // A link or a button around the whole component must not turn the gestures off
    const element = target.closest(INTERACTIVE_SELECTOR)

    return Boolean(element && this.viewport.value?.contains(element))
  }

  /**
   * Returns the distance between two points.
   *
   * Возвращает расстояние между двумя точками.
   * @param first first point / первая точка
   * @param second second point / вторая точка
   * @returns distance in pixels / расстояние в пикселях
   */
  protected getDistance(first: ImageZoomPoint, second: ImageZoomPoint): number {
    return Math.hypot(second.x - first.x, second.y - first.y)
  }

  /**
   * Returns the pixel multiplier of the wheel delta.
   *
   * Возвращает множитель перевода значения колеса в пиксели.
   * @param deltaMode wheel delta unit / единица значения колеса
   * @returns pixel multiplier / множитель в пикселях
   */
  protected getWheelFactor(deltaMode: number): number {
    switch (deltaMode) {
      case 1:
        return WHEEL_LINE_HEIGHT
      case 2:
        return this.viewport.value?.clientHeight ?? 1
      default:
        return 1
    }
  }

  /**
   * Converts client coordinates to coordinates relative to the viewport center.
   *
   * Преобразует координаты окна в координаты относительно центра области.
   * @param point client coordinates / координаты окна
   * @returns point relative to the center / точка относительно центра
   */
  protected toCenterPoint(point: ImageZoomPoint): ImageZoomPoint {
    const bounds = this.viewport.value?.getBoundingClientRect()

    if (!bounds) {
      return { x: 0, y: 0 }
    }

    return {
      x: point.x - bounds.left - bounds.width / 2,
      y: point.y - bounds.top - bounds.height / 2
    }
  }

  /**
   * Applies the scale and movement of two pointers.
   *
   * Применяет масштаб и перемещение двух указателей.
   * @param pointerId identifier of the moved pointer / идентификатор переместившегося указателя
   * @param previous previous position of the moved pointer / предыдущая позиция переместившегося указателя
   * @param current current position of the moved pointer / текущая позиция переместившегося указателя
   */
  protected pinch(
    pointerId: number,
    previous: ImageZoomPoint,
    current: ImageZoomPoint
  ): void {
    const other = Array.from(this.pointers).find(([id]) => id !== pointerId)?.[1]

    if (!other) {
      return
    }

    this.press = undefined

    const previousDistance = this.getDistance(previous, other)
    const previousCenter = { x: (previous.x + other.x) / 2, y: (previous.y + other.y) / 2 }
    const currentCenter = { x: (current.x + other.x) / 2, y: (current.y + other.y) / 2 }

    if (previousDistance > 0) {
      this.state().set(
        this.state().get() * this.getDistance(current, other) / previousDistance,
        this.toCenterPoint(previousCenter)
      )
    }

    this.state().pan({
      x: currentCenter.x - previousCenter.x,
      y: currentCenter.y - previousCenter.y
    })
  }

  /**
   * Stops tracking a pointer.
   *
   * Прекращает отслеживание указателя.
   * @param pointerId pointer identifier / идентификатор указателя
   */
  protected release(pointerId: number): void {
    this.pointers.delete(pointerId)

    if (this.pointers.size === 0) {
      this.isDragging.value = false
    }
  }
}
