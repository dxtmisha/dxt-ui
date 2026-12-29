import { nextTick, shallowRef } from 'vue'
import { applyTemplate } from '@dxtmisha/functional-basic'

import type { TextInclude } from '../../classes/TextInclude'
import { WidgetGridLayout } from './WidgetGridLayout'
import type { WidgetGridGeometry } from './WidgetGridGeometry'
import type { WidgetGridItems } from './WidgetGridItems'

import type { WidgetPlacement } from '../Widget'
import type {
  WidgetGridAction,
  WidgetGridBox,
  WidgetGridCell,
  WidgetGridDragStyle,
  WidgetGridItem,
  WidgetGridPreview
} from './basicTypes'
import type { WidgetGridProps } from './props'

/**
 * Editing session of the widget grid: preview of moving and resizing, and saving of the result.
 *
 * Сессия редактирования сетки виджетов: предпросмотр перемещения и изменения размера и сохранение результата.
 */
export class WidgetGridEdit {
  /** Widget dragged by the pointer / Виджет, перетаскиваемый указателем */
  readonly drag = shallowRef<{ value: string, style: WidgetGridDragStyle }>()

  /** Widget chosen by a tap, waiting for the target cell / Виджет, выбранный нажатием и ожидающий целевую ячейку */
  readonly picked = shallowRef<{ value: string, type: WidgetGridAction }>()

  /** Previewed state of the grid / Предпросматриваемое состояние сетки */
  readonly preview = shallowRef<WidgetGridPreview>()

  /** Text announced by screen readers / Текст, озвучиваемый программами чтения с экрана */
  readonly status = shallowRef('')

  /** State before the editing / Состояние до редактирования */
  protected origin?: WidgetGridPreview

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param geometry getter returning the geometry helper / функция, возвращающая помощника геометрии
   * @param items getter returning the list helper / функция, возвращающая помощника списка
   * @param text getter returning the text helper / функция, возвращающая помощника текстов
   */
  constructor(
    protected readonly props: Readonly<WidgetGridProps>,
    protected readonly geometry: () => WidgetGridGeometry,
    protected readonly items: () => WidgetGridItems,
    protected readonly text: () => TextInclude
  ) {
  }

  /**
   * Checks whether the preview differs from the state before editing.
   *
   * Проверяет, отличается ли предпросмотр от состояния до редактирования.
   * @returns true if changed / true, если изменён
   */
  isChanged(): boolean {
    const origin = this.origin
    const preview = this.preview.value

    if (!origin || !preview) {
      return false
    }

    return preview.list.some((item, index) => item !== origin.list[index])
      || [...preview.placements]
        .some(([value, placement]) => !this.isSamePlacement(placement, origin.placements.get(value)))
  }

  /**
   * Returns the chosen widget while the chosen change is still allowed: the parent could remove or restrict it.
   *
   * Возвращает выбранный виджет, пока выбранное изменение разрешено: родитель мог удалить или ограничить виджет.
   * @returns choice, or undefined / выбор или undefined
   */
  getPicked(): { value: string, type: WidgetGridAction } | undefined {
    const picked = this.picked.value

    return picked && this.isAllowed(picked.value, picked.type) ? picked : undefined
  }

  /**
   * Checks whether the user can make the change to the widget.
   *
   * Проверяет, может ли пользователь выполнить изменение виджета.
   * @param value identifier of the widget / идентификатор виджета
   * @param type kind of the change / вид изменения
   * @returns true if allowed / true, если разрешено
   */
  isAllowed(value: string, type: WidgetGridAction): boolean {
    const item = this.items().getItem(value)

    return Boolean(item && !item.static && !(type === 'move' ? item.noMove : item.noResize))
  }

  /**
   * Checks whether the user can edit the grid.
   *
   * Проверяет, может ли пользователь редактировать сетку.
   * @returns true if editable / true, если редактируемая
   */
  isEditable(): boolean {
    return Boolean(this.props.editable && this.props.list)
  }

  /**
   * Drops the preview.
   *
   * Отменяет предпросмотр.
   */
  cancel(): void {
    this.origin = undefined
    this.preview.value = undefined
    this.drag.value = undefined
  }

  /**
   * Saves the preview if something has changed.
   *
   * Сохраняет предпросмотр, если что-то изменилось.
   * @returns true if the list has been changed / true, если список изменён
   */
  commit(): boolean {
    const origin = this.origin
    const preview = this.preview.value
    const isChanged = this.isChanged()

    this.cancel()

    // The edited widget could be removed from the list during the editing
    // Во время редактирования виджет могли удалить из списка
    if (!origin || !preview || !isChanged || !this.items().getItem(preview.value)) {
      return false
    }

    this.items().save(this.getActual(origin, preview))
    this.announce(preview.value)

    return true
  }

  /**
   * Previews moving the edited widget into a cell. Works in the manual modes.
   *
   * Предпросмотр перемещения редактируемого виджета в ячейку. Работает в ручных режимах.
   * @param cell target cell / целевая ячейка
   * @returns true if the preview has changed / true, если предпросмотр изменился
   */
  move(cell: WidgetGridCell): boolean {
    const origin = this.origin

    if (!origin || !this.items().isManual()) {
      return false
    }

    const rules = this.items().getRules(origin.level)

    return this.setBoxes(
      rules && WidgetGridLayout.move(this.getBoxes(origin), origin.value, cell, rules)
    )
  }

  /**
   * Moves a widget from the code.
   *
   * Перемещает виджет из кода.
   * @param value identifier of the widget / идентификатор виджета
   * @param x column, or the index in the list in the automatic modes / колонка или индекс в списке в автоматических режимах
   * @param y row / строка
   * @returns true if the list has been changed / true, если список изменён
   */
  moveTo(value: string, x: number, y: number = 0): boolean {
    if (!this.start(value, 'move', false)) {
      return false
    }

    if (this.items().isManual()) {
      this.move({ x, y })
    } else {
      const list = this.origin?.list ?? []
      // A pinned widget keeps its place, so the nearest movable one is taken instead
      // Закреплённый виджет сохраняет место, поэтому вместо него берётся ближайший подвижный
      const over = list[x]?.static
        ? list.slice(x).find(item => !item.static) ?? list.slice(0, x).reverse().find(item => !item.static)
        : list[x]

      if (over) {
        this.reorder(over.value)
      }
    }

    return this.commit()
  }

  /**
   * Chooses a widget for moving or resizing by a tap on the target cell, or drops the choice.
   *
   * Выбирает виджет для перемещения или изменения размера нажатием на целевую ячейку либо снимает выбор.
   * @param value identifier of the widget / идентификатор виджета
   * @param type kind of the change / вид изменения
   */
  pick(value?: string, type: WidgetGridAction = 'move'): void {
    this.picked.value = value !== undefined && this.isAllowed(value, type)
      ? { value, type }
      : undefined
  }

  /**
   * Chooses a widget for resizing by its handle, or drops this choice.
   *
   * Выбирает виджет для изменения размера его маркером или снимает этот выбор.
   * @param value identifier of the widget / идентификатор виджета
   */
  toggleResize(value?: string): void {
    const picked = this.getPicked()

    this.pick(picked?.value === value && picked?.type === 'resize' ? undefined : value, 'resize')
    this.status.value = this.picked.value ? this.text().widgetResizeHint ?? '' : ''
  }

  /**
   * Applies the choice to the tapped cell.
   *
   * Применяет выбор к нажатой ячейке.
   * @param cell tapped cell / нажатая ячейка
   * @param over identifier of the tapped widget / идентификатор нажатого виджета
   */
  place(cell: WidgetGridCell, over?: string): void {
    const picked = this.getPicked()

    this.picked.value = undefined

    if (!picked || !this.start(picked.value, picked.type)) {
      return
    }

    if (picked.type === 'resize') {
      const metrics = this.geometry().getMetrics()
      const element = this.geometry().getWidget(picked.value)

      if (metrics && element) {
        const box = this.geometry().getBox(metrics, element)

        this.resize(cell.x - box.x + 1, cell.y - box.y + 1)
      }
    } else if (this.items().isManual()) {
      this.move(cell)
    } else {
      // A tap on an empty cell moves the widget to the end of the list
      // Нажатие на пустую ячейку переносит виджет в конец списка
      const target = over ?? this.origin?.list.filter(item => !item.static).pop()?.value

      if (target !== undefined) {
        this.reorder(target)
      }
    }

    this.commit()
  }

  /**
   * Previews the new position of the edited widget in the list. Works in the automatic modes.
   *
   * Предпросмотр нового положения редактируемого виджета в списке. Работает в автоматических режимах.
   * @param over identifier of the widget whose place is taken / идентификатор виджета, чьё место занимается
   * @returns true if the preview has changed / true, если предпросмотр изменился
   */
  reorder(over: string): boolean {
    const preview = this.preview.value

    if (!preview || this.items().isManual()) {
      return false
    }

    // Pinned widgets keep their place in the list, the others are reordered around them
    // Закреплённые виджеты сохраняют место в списке, остальные переставляются вокруг них
    const movable = preview.list.filter(item => !item.static)
    const from = movable.findIndex(item => item.value === preview.value)
    const to = movable.findIndex(item => item.value === over)

    if (from < 0 || to < 0 || from === to) {
      return false
    }

    movable.splice(to, 0, ...movable.splice(from, 1))

    let index = 0

    this.preview.value = {
      ...preview,
      list: preview.list.map(item => item.static ? item : movable[index++] as WidgetGridItem)
    }

    return true
  }

  /**
   * Previews the new size of the edited widget.
   *
   * Предпросмотр нового размера редактируемого виджета.
   * @param width number of columns / количество колонок
   * @param height number of rows / количество строк
   * @returns true if the preview has changed / true, если предпросмотр изменился
   */
  resize(width: number, height: number): boolean {
    const origin = this.origin
    const preview = this.preview.value
    const item = origin && this.items().getItem(origin.value)

    if (!origin || !preview || !item) {
      return false
    }

    const rules = this.items().getRules(origin.level)

    if (this.items().isManual()) {
      return this.setBoxes(
        rules && WidgetGridLayout.resize(this.getBoxes(origin), item, width, height, rules)
      )
    }

    const next = {
      width: WidgetGridLayout.limit(width, item.minWidth, item.maxWidth, rules?.columns),
      height: WidgetGridLayout.limit(height, item.minHeight, item.maxHeight)
    }
    const former = preview.placements.get(origin.value)

    if (former?.width === next.width && former?.height === next.height) {
      return false
    }

    this.preview.value = {
      ...preview,
      placements: new Map(preview.placements).set(origin.value, next)
    }

    return true
  }

  /**
   * Changes the size of a widget from the code.
   *
   * Изменяет размер виджета из кода.
   * @param value identifier of the widget / идентификатор виджета
   * @param width number of columns / количество колонок
   * @param height number of rows / количество строк
   * @returns true if the list has been changed / true, если список изменён
   */
  resizeTo(value: string, width: number, height: number): boolean {
    if (!this.start(value, 'resize', false)) {
      return false
    }

    this.resize(width, height)

    return this.commit()
  }

  /**
   * Starts editing a widget.
   *
   * Начинает редактирование виджета.
   * @param value identifier of the widget / идентификатор виджета
   * @param type kind of the change / вид изменения
   * @param isUser the change is made by the user and obeys the bans of the widget / изменение делает пользователь и подчиняется запретам виджета
   * @returns true if editing has started / true, если редактирование началось
   */
  start(value: string, type: WidgetGridAction, isUser: boolean = true): boolean {
    const item = this.items().getItem(value)

    if (
      !item
      || item.static
      || (isUser && !this.isAllowed(value, type))
    ) {
      return false
    }

    const level = this.items().getLevel(this.geometry().getLevel())

    // Manual layouts cannot be calculated until the automatic columns are measured
    // Ручные раскладки нельзя рассчитать, пока автоматические колонки не измерены
    if (this.items().isManual() && !this.items().getRules(level)) {
      return false
    }

    this.origin = {
      value,
      type,
      level,
      list: [...this.items().list],
      placements: this.items().getPlacements(level)
    }
    this.preview.value = this.origin

    return true
  }

  /**
   * Moves or resizes a widget by one step, as the arrow keys do.
   * The step grows while the arrangement mode returns the widget to its place.
   *
   * Перемещает виджет или изменяет его размер на один шаг, как клавиши со стрелками.
   * Шаг увеличивается, пока режим расположения возвращает виджет на место.
   * @param value identifier of the widget / идентификатор виджета
   * @param type kind of the change / вид изменения
   * @param deltaX horizontal direction / горизонтальное направление
   * @param deltaY vertical direction / вертикальное направление
   * @returns true if the list has been changed / true, если список изменён
   */
  step(value: string, type: WidgetGridAction, deltaX: number, deltaY: number): boolean {
    if (!this.start(value, type) || !this.origin) {
      return false
    }

    const origin = this.origin

    if (!this.items().isManual()) {
      if (type === 'move') {
        const movable = origin.list.filter(item => !item.static)
        const index = movable.findIndex(item => item.value === value)
        const over = movable[index + deltaX + deltaY]

        if (over) {
          this.reorder(over.value)
        }
      } else {
        const placement = origin.placements.get(value)

        this.resize(
          (WidgetGridLayout.toNumber(placement?.width) ?? 1) + deltaX,
          (WidgetGridLayout.toNumber(placement?.height) ?? 1) + deltaY
        )
      }

      return this.commit()
    }

    const boxes = this.getBoxes(origin)
    const box = boxes.find(item => item.value === value)

    if (box && type === 'resize') {
      this.resize(box.width + deltaX, box.height + deltaY)
    } else if (box) {
      const limit = WidgetGridLayout.getRows(boxes) + (this.items().getRules(origin.level)?.columns ?? 0)

      for (let distance = 1; distance <= limit && !this.isChanged(); distance++) {
        this.move({ x: box.x + deltaX * distance, y: box.y + deltaY * distance })
      }
    }

    return this.commit()
  }

  /**
   * Adapts the preview to the current list, which the parent could replace during the editing:
   * removed widgets stay removed, added ones go to the end, and the new values of other widgets are not overwritten.
   *
   * Приводит предпросмотр к текущему списку, который родитель мог заменить во время редактирования:
   * удалённые виджеты остаются удалёнными, добавленные идут в конец, а новые значения других виджетов не перезаписываются.
   * @param origin state before the editing / состояние до редактирования
   * @param preview result of editing / результат редактирования
   * @returns preview with the current widgets / предпросмотр с актуальными виджетами
   */
  protected getActual(origin: WidgetGridPreview, preview: WidgetGridPreview): WidgetGridPreview {
    const list = this.items().list
    const current = new Map(list.map(item => [item.value, item]))
    const placements = new Map(preview.placements)
    const known = new Set<string>()

    for (const item of origin.list) {
      known.add(item.value)

      if (item.value !== preview.value && current.get(item.value) !== item) {
        placements.delete(item.value)
      }
    }

    return {
      ...preview,
      placements,
      list: [
        ...preview.list.flatMap(item => current.get(item.value) ?? []),
        ...list.filter(item => !known.has(item.value))
      ]
    }
  }

  /**
   * Converts the placements of a state into boxes.
   *
   * Преобразует положения состояния в прямоугольники.
   * @param state state of the grid / состояние сетки
   * @returns boxes of the widgets / прямоугольники виджетов
   */
  protected getBoxes(state: WidgetGridPreview): WidgetGridBox[] {
    return state.list.map((item) => {
      const placement: WidgetPlacement = state.placements.get(item.value) ?? {}

      return {
        value: item.value,
        x: WidgetGridLayout.toNumber(placement.x) ?? 0,
        y: WidgetGridLayout.toNumber(placement.y) ?? 0,
        width: WidgetGridLayout.toNumber(placement.width) ?? 1,
        height: WidgetGridLayout.toNumber(placement.height) ?? 1,
        static: Boolean(item.static)
      }
    })
  }

  /**
   * Writes the calculated boxes into the preview.
   *
   * Записывает вычисленные прямоугольники в предпросмотр.
   * @param boxes new layout / новая раскладка
   * @returns true if the preview has changed / true, если предпросмотр изменился
   */
  protected setBoxes(boxes: WidgetGridBox[] | undefined): boolean {
    const preview = this.preview.value

    if (!boxes || !preview) {
      return false
    }

    if (boxes.every(box => this.isSamePlacement(box, preview.placements.get(box.value)))) {
      return false
    }

    this.preview.value = {
      ...preview,
      placements: new Map(
        boxes.map(box => [box.value, { x: box.x, y: box.y, width: box.width, height: box.height }])
      )
    }

    return true
  }

  /**
   * Announces the new place of a widget after the render.
   *
   * Озвучивает новое место виджета после отрисовки.
   * @param value identifier of the widget / идентификатор виджета
   */
  protected announce(value: string): void {
    nextTick().then(() => {
      const metrics = this.geometry().getMetrics()
      const element = this.geometry().getWidget(value)

      if (metrics && element) {
        const box = this.geometry().getBox(metrics, element)

        this.status.value = applyTemplate(this.text().widgetPosition ?? '', {
          column: box.x + 1,
          row: box.y + 1,
          width: box.width,
          height: box.height
        })
      }
    })
  }

  /**
   * Compares two placements.
   *
   * Сравнивает два положения.
   * @param first first placement / первое положение
   * @param second second placement / второе положение
   * @returns true if all values are equal / true, если все значения равны
   */
  private isSamePlacement(first: WidgetPlacement, second: WidgetPlacement | undefined): boolean {
    return first.x === second?.x
      && first.y === second?.y
      && first.width === second?.width
      && first.height === second?.height
  }
}
