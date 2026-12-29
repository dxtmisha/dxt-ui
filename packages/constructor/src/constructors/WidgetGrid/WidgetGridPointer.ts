import { nextTick, watch } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional-basic'
import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

import type { WidgetGridEdit } from './WidgetGridEdit'
import type { WidgetGridGeometry } from './WidgetGridGeometry'
import type { WidgetGridItems } from './WidgetGridItems'

import type { WidgetGridAction } from './basicTypes'
import type { WidgetGridProps } from './props'

/** Distance in pixels after which a press becomes dragging / Расстояние в пикселях, после которого нажатие становится перетаскиванием */
const DRAG_DISTANCE = 4

/** Duration of a long press which starts dragging by touch / Длительность долгого нажатия, начинающего перетаскивание касанием */
const TOUCH_DELAY = 250

/** Distance in pixels after which a touch is treated as scrolling / Расстояние в пикселях, после которого касание считается прокруткой */
const TOUCH_DISTANCE = 8

/** Elements inside a widget which never start dragging / Элементы внутри виджета, никогда не начинающие перетаскивание */
const IGNORE_SELECTOR = 'a,button,input,select,textarea,label,[contenteditable],[data-widget-cancel]'

/** Presses already taken by a grid, so that an outer grid does not drag together with a nested one / Нажатия, уже занятые сеткой, чтобы внешняя сетка не тащила виджет вместе с вложенной */
const TAKEN_PRESSES = /* #__PURE__ */ new WeakSet<Event>()

/** Press of the pointer on the grid / Нажатие указателя на сетке */
type WidgetGridSession = {
  pointerId: number
  isTouch: boolean
  /** Identifier of the pressed widget; not set for a press on an empty cell / Идентификатор нажатого виджета; не задан для нажатия на пустую ячейку */
  value?: string
  type: WidgetGridAction
  startX: number
  startY: number
  /** Position of the widget at the moment of the press / Положение виджета в момент нажатия */
  rect?: DOMRect
  /** Dragging has started / Перетаскивание началось */
  active: boolean
  /** Identifier of the widget under the pointer / Идентификатор виджета под указателем */
  over?: string
}

/**
 * Pointer control of the widget grid: dragging by mouse, pen and touch, and choosing by a tap.
 *
 * Управление сеткой виджетов указателем: перетаскивание мышью, пером и касанием и выбор нажатием.
 */
export class WidgetGridPointer extends DesignLifecycleDelayAbstract {
  /** Current press / Текущее нажатие */
  protected session?: WidgetGridSession

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param edit getter returning the editing session / функция, возвращающая сессию редактирования
   * @param geometry getter returning the geometry helper / функция, возвращающая помощника геометрии
   * @param items getter returning the list helper / функция, возвращающая помощника списка
   */
  constructor(
    protected readonly props: Readonly<WidgetGridProps>,
    protected readonly edit: () => WidgetGridEdit,
    protected readonly geometry: () => WidgetGridGeometry,
    protected readonly items: () => WidgetGridItems
  ) {
    super()
  }

  /**
   * Remembers the press on a widget or on an empty cell.
   *
   * Запоминает нажатие на виджет или на пустую ячейку.
   * @param event pointer event / событие указателя
   */
  readonly onPointerdown = (event: PointerEvent): void => {
    if (
      !this.edit().isEditable()
      || this.session
      || TAKEN_PRESSES.has(event)
      || event.isPrimary === false
      || (event.pointerType === 'mouse' && event.button !== 0)
    ) {
      return
    }

    const target = event.target as Element
    const element = this.geometry().getWidgetByTarget(target)
    // Only the own handle of the widget, not the handle of a widget of a nested grid
    // Только собственный маркер виджета, а не маркер виджета вложенной сетки
    const isHandle = Boolean(element && target.closest('[data-handle="resize"]')?.parentElement === element)

    if (
      (!element && target !== this.geometry().getBody())
      || (element && !isHandle && !this.isDragTarget(target, element))
    ) {
      return
    }

    this.session = {
      pointerId: event.pointerId,
      isTouch: event.pointerType === 'touch',
      value: element?.dataset.value,
      type: isHandle ? 'resize' : 'move',
      startX: event.clientX,
      startY: event.clientY,
      rect: element?.getBoundingClientRect(),
      active: false
    }

    TAKEN_PRESSES.add(event)
    this.addListeners()

    if (this.session.isTouch && element && !isHandle) {
      this.startTimeout(() => this.activate(), TOUCH_DELAY)
    }
  }

  /**
   * Starts watching whether the grid can be edited: the unfinished changes are dropped when it cannot.
   *
   * Начинает следить, можно ли редактировать сетку: когда нельзя, незавершённые изменения отменяются.
   */
  override readonly onMounted = (): void => {
    this.registerWatch(
      watch(
        () => this.edit().isEditable(),
        (isEditable) => {
          if (!isEditable) {
            this.stop()
            this.edit().cancel()
            this.edit().pick()
          }
        }
      )
    )
  }

  /**
   * Cancels the active dragging and removes the listeners when the component unmounts.
   *
   * Отменяет активное перетаскивание и удаляет слушатели при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stop()
  }

  /**
   * Checks whether the press on the element can start dragging the widget.
   *
   * Проверяет, может ли нажатие на элемент начать перетаскивание виджета.
   * @param target pressed element / нажатый элемент
   * @param element widget element / элемент виджета
   * @returns true if dragging is allowed / true, если перетаскивание разрешено
   */
  protected isDragTarget(target: Element, element: Element): boolean {
    const ignore = target.closest(IGNORE_SELECTOR)

    if (ignore && ignore !== element && element.contains(ignore)) {
      return false
    }

    if (this.props.dragHandle) {
      const handle = target.closest(this.props.dragHandle)

      return Boolean(handle && element.contains(handle))
    }

    return true
  }

  /**
   * Adds global event listeners.
   *
   * Добавляет глобальные слушатели событий.
   */
  protected addListeners(): void {
    if (isDomRuntime()) {
      window.addEventListener('pointermove', this.onPointermove)
      window.addEventListener('pointerup', this.onPointerup)
      window.addEventListener('pointercancel', this.onPointercancel)
      // In the capture phase, so that Escape is handled before a dialog which contains the grid
      // В фазе перехвата, чтобы Escape обрабатывался раньше диалога, содержащего сетку
      window.addEventListener('keydown', this.onKeydown, true)
      window.addEventListener('blur', this.onBlur)
      window.addEventListener('contextmenu', this.onContextmenu)
      // Added at the press, so that the scrolling can be stopped after the long press
      // Добавляется при нажатии, чтобы прокрутку можно было остановить после долгого нажатия
      window.addEventListener('touchmove', this.onTouchmove, { passive: false })
    }
  }

  /**
   * Removes global event listeners.
   *
   * Удаляет глобальные слушатели событий.
   */
  protected removeListeners(): void {
    if (isDomRuntime()) {
      window.removeEventListener('pointermove', this.onPointermove)
      window.removeEventListener('pointerup', this.onPointerup)
      window.removeEventListener('pointercancel', this.onPointercancel)
      window.removeEventListener('keydown', this.onKeydown, true)
      window.removeEventListener('blur', this.onBlur)
      window.removeEventListener('contextmenu', this.onContextmenu)
      window.removeEventListener('touchmove', this.onTouchmove)
    }
  }

  /**
   * Previews the change for the current position of the pointer.
   *
   * Предпросмотр изменения для текущего положения указателя.
   * @param clientX horizontal position in the window / горизонтальное положение в окне
   * @param clientY vertical position in the window / вертикальное положение в окне
   */
  protected update(clientX: number, clientY: number): void {
    const session = this.session
    const geometry = this.geometry()
    const metrics = geometry.getMetrics()

    if (!session?.value || !session.rect || !metrics) {
      return
    }

    const edit = this.edit()
    const rect = session.rect

    if (session.type === 'resize') {
      // The start corner of the widget moves together with the scrolling of the grid
      // Начальный угол виджета смещается вместе с прокруткой сетки
      const element = geometry.getWidget(session.value)

      if (element) {
        const current = element.getBoundingClientRect()
        const width = metrics.isRtl ? current.right - clientX : clientX - current.left
        const height = clientY - current.top

        const size = geometry.getSize(metrics, width, height)

        edit.resize(size.x, size.y)
      }

      return
    }

    const left = clientX - (session.startX - rect.left) - metrics.rect.left
    const top = clientY - (session.startY - rect.top) - metrics.rect.top

    edit.drag.value = {
      value: session.value,
      style: { left, top, width: rect.width, height: rect.height }
    }

    let isChanged = false

    if (this.items().isManual()) {
      const start = metrics.isRtl ? metrics.rect.width - left - rect.width : left

      isChanged = edit.move(geometry.getNearestCell(metrics, start, top))
    } else {
      const over = geometry.getWidgetByTarget(document.elementFromPoint?.(clientX, clientY))?.dataset.value

      if (over !== session.over) {
        session.over = over

        if (over && over !== session.value) {
          isChanged = edit.reorder(over)
        }
      }
    }

    if (isChanged) {
      this.scroll()
    }
  }

  /**
   * Turns the press into dragging.
   *
   * Превращает нажатие в перетаскивание.
   * @returns true if dragging has started / true, если перетаскивание началось
   */
  protected activate(): boolean {
    const session = this.session

    if (!session?.value || !this.edit().start(session.value, session.type)) {
      return false
    }

    this.stopTimeout()
    this.edit().pick()
    session.active = true

    if (session.type === 'move') {
      this.update(session.startX, session.startY)
    }

    return true
  }

  /**
   * Keeps the target place of the dragged widget visible.
   *
   * Удерживает целевое место перетаскиваемого виджета в области видимости.
   */
  protected scroll(): void {
    nextTick().then(() => {
      const element = this.geometry().getBody()?.querySelector(':scope > [data-placeholder]')

      element?.scrollIntoView?.({ block: 'nearest', inline: 'nearest' })
    })
  }

  /**
   * Forgets the press and releases the listeners.
   *
   * Забывает нажатие и освобождает слушатели.
   */
  protected stop(): void {
    this.stopTimeout()
    this.removeListeners()
    this.session = undefined
  }

  /**
   * Handles a press and release without dragging: choosing a widget or the target cell.
   *
   * Обрабатывает нажатие и отпускание без перетаскивания: выбор виджета или целевой ячейки.
   * @param session finished press / завершённое нажатие
   * @param clientX horizontal position in the window / горизонтальное положение в окне
   * @param clientY vertical position in the window / вертикальное положение в окне
   */
  protected tap(session: WidgetGridSession, clientX: number, clientY: number): void {
    const edit = this.edit()
    const picked = edit.getPicked()

    if (session.type === 'resize') {
      edit.toggleResize(session.value)
    } else if (!picked) {
      edit.pick(session.value)
    } else if (picked.type === 'move' && picked.value === session.value) {
      edit.pick()
    } else {
      const metrics = this.geometry().getMetrics()

      if (metrics) {
        edit.place(this.geometry().getCell(metrics, clientX, clientY), session.value)
      }
    }
  }

  /**
   * Cancels dragging by the Escape key.
   *
   * Отменяет перетаскивание клавишей Escape.
   * @param event keyboard event / событие клавиатуры
   */
  protected readonly onKeydown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && !event.isComposing) {
      // Escape cancels only the dragging and does not close a dialog around the grid
      // Escape отменяет только перетаскивание и не закрывает диалог вокруг сетки
      if (this.session?.active) {
        event.stopPropagation()
      }

      event.preventDefault()
      this.stop()
      this.edit().cancel()
    }
  }

  /**
   * Cancels dragging when the window loses the focus, because the release of the pointer can be lost.
   *
   * Отменяет перетаскивание, когда окно теряет фокус, так как отпускание указателя может быть потеряно.
   */
  protected readonly onBlur = (): void => {
    this.stop()
    this.edit().cancel()
  }

  /**
   * Hides the context menu which a long press opens.
   *
   * Скрывает контекстное меню, открываемое долгим нажатием.
   * @param event mouse event / событие мыши
   */
  protected readonly onContextmenu = (event: Event): void => {
    if (this.session?.isTouch) {
      event.preventDefault()
    }
  }

  /**
   * Cancels dragging when the browser takes the pointer for itself.
   *
   * Отменяет перетаскивание, когда браузер забирает указатель себе.
   * @param event pointer event / событие указателя
   */
  protected readonly onPointercancel = (event: PointerEvent): void => {
    if (event.pointerId === this.session?.pointerId) {
      this.stop()
      this.edit().cancel()
    }
  }

  /**
   * Starts and continues dragging.
   *
   * Начинает и продолжает перетаскивание.
   * @param event pointer event / событие указателя
   */
  protected readonly onPointermove = (event: PointerEvent): void => {
    const session = this.session

    if (!session || event.pointerId !== session.pointerId) {
      return
    }

    if (!session.active) {
      const distance = Math.hypot(event.clientX - session.startX, event.clientY - session.startY)

      if (session.isTouch && session.type === 'move') {
        if (distance > TOUCH_DISTANCE) {
          this.stop()
        }

        return
      }

      if (distance <= DRAG_DISTANCE || !this.activate()) {
        return
      }
    }

    event.preventDefault()
    this.update(event.clientX, event.clientY)
  }

  /**
   * Saves the result of dragging, or handles a tap.
   *
   * Сохраняет результат перетаскивания или обрабатывает нажатие.
   * @param event pointer event / событие указателя
   */
  protected readonly onPointerup = (event: PointerEvent): void => {
    const session = this.session

    if (!session || event.pointerId !== session.pointerId) {
      return
    }

    this.stop()

    if (!this.edit().isEditable()) {
      this.edit().cancel()
    } else if (session.active) {
      this.edit().commit()
    } else {
      this.tap(session, event.clientX, event.clientY)
    }
  }

  /**
   * Stops the scrolling of the page while a widget is dragged by touch.
   *
   * Останавливает прокрутку страницы, пока виджет перетаскивается касанием.
   * @param event touch event / событие касания
   */
  protected readonly onTouchmove = (event: Event): void => {
    if (this.session?.active && event.cancelable) {
      event.preventDefault()
    }
  }
}
