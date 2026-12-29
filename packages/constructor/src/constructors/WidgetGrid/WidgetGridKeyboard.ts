import { nextTick } from 'vue'
import { getKey } from '@dxtmisha/functional-basic'

import type { WidgetGridEdit } from './WidgetGridEdit'
import type { WidgetGridGeometry } from './WidgetGridGeometry'

/** Directions of the arrow keys / Направления клавиш со стрелками */
const DIRECTIONS: Record<string, readonly [number, number]> = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0]
}

/**
 * Keyboard control of the widget grid: arrows move the focused widget, arrows with Shift resize it.
 *
 * Управление сеткой виджетов с клавиатуры: стрелки перемещают виджет в фокусе, стрелки с Shift изменяют его размер.
 */
export class WidgetGridKeyboard {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param edit getter returning the editing session / функция, возвращающая сессию редактирования
   * @param geometry getter returning the geometry helper / функция, возвращающая помощника геометрии
   */
  constructor(
    protected readonly edit: () => WidgetGridEdit,
    protected readonly geometry: () => WidgetGridGeometry
  ) {
  }

  /**
   * Handles the keys pressed on a widget or on its resize handle: Enter and Space on the handle choose the widget.
   * Keys of the content inside a widget are not intercepted.
   *
   * Обрабатывает клавиши, нажатые на виджете или на его маркере размера: Enter и пробел на маркере выбирают виджет.
   * Клавиши содержимого внутри виджета не перехватываются.
   * @param event keyboard event / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    const edit = this.edit()

    if (!edit.isEditable() || event.isComposing) {
      return
    }

    if (event.key === 'Escape' && edit.getPicked()) {
      event.preventDefault()
      event.stopPropagation()
      edit.pick()
      return
    }

    const target = event.target as HTMLElement
    const element = this.geometry().getWidgetByTarget(target)
    const value = element?.dataset.value
    const isHandle = target.dataset?.handle === 'resize' && target.parentElement === element

    if (
      value === undefined
      || (target !== element && !isHandle)
      || event.altKey
      || event.ctrlKey
      || event.metaKey
    ) {
      return
    }

    if (isHandle && (event.key === 'Enter' || event.key === ' ')) {
      // Without it the button would also get a click
      // Без этого кнопка получила бы ещё и клик
      event.preventDefault()

      if (!event.repeat) {
        edit.toggleResize(value)
      }

      return
    }

    const direction = DIRECTIONS[String(getKey(event))]
    const type = isHandle || event.shiftKey ? 'resize' : 'move'

    // A forbidden change leaves the key to the browser, so the page can be scrolled
    // Запрещённое изменение оставляет клавишу браузеру, чтобы страницу можно было прокрутить
    if (!direction || !edit.isAllowed(value, type)) {
      return
    }

    event.preventDefault()

    const isRtl = this.geometry().getMetrics()?.isRtl
    const [deltaX, deltaY] = direction
    const isChanged = edit.step(
      value,
      type,
      isRtl ? -deltaX : deltaX,
      deltaY
    )

    if (isChanged) {
      this.focus(value, isHandle)
    }
  }

  /**
   * Returns the focus after the widgets have been reordered in the DOM.
   *
   * Возвращает фокус после изменения порядка виджетов в DOM.
   * @param value identifier of the widget / идентификатор виджета
   * @param isHandle the focus was on the resize handle / фокус был на маркере размера
   */
  protected focus(value: string, isHandle: boolean): void {
    nextTick().then(() => {
      const element = this.geometry().getWidget(value)
      const target = isHandle
        ? element?.querySelector<HTMLElement>(':scope > [data-handle="resize"]')
        : element

      target?.focus()
    })
  }
}
