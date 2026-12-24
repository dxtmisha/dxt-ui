// ai-none

import { domElementsFromPoint, type ImageCoordinator } from '@dxtmisha/functional-basic'

import type { DraggableWrapperClassesData } from './DraggableWrapperClassesData'
import type { DraggableWrapperClient } from './DraggableWrapperClient'
import type { DraggableWrapperEmit } from './DraggableWrapperEmit'
import type { DraggableWrapperItem } from './DraggableWrapperItem'
import type { DraggableWrapperSquare } from './DraggableWrapperSquare'

/**
 * Class coordinating dragging movement, positions, drop spots, and element reorder.
 *
 * Класс, координирующий движение перетаскивания, позиции, места сброса и изменение порядка элементов.
 */
export class DraggableWrapperPosition {
  /** Whether an active element is currently in return transition / Находится ли активный элемент в фазе возврата */
  protected isReturning = false

  /**
   * Constructor.
   *
   * Конструктор.
   * @param classes classes helper instance factory / фабрика экземпляра помощника по классам
   * @param client client coordinates manager factory / фабрика менеджера клиентских координат
   * @param emit event emit helper class factory / фабрика вспомогательного класса вызова событий
   * @param item item helper instance factory / фабрика экземпляра помощника по элементам
   * @param square square placeholder manager factory / фабрика менеджера элемента-заполнителя
   */
  constructor(
    protected readonly classes: () => DraggableWrapperClassesData,
    protected readonly client: () => DraggableWrapperClient,
    protected readonly emit: () => DraggableWrapperEmit,
    protected readonly item: () => DraggableWrapperItem,
    protected readonly square: () => DraggableWrapperSquare
  ) {
  }

  /**
   * Main coordinate update handler during mouse move.
   *
   * Основной обработчик обновления координат при движении мыши.
   * @param client coordinate tracker / трекер координат
   */
  update(client: ImageCoordinator): void {
    const classes = this.classes()
    const find = this.findTarget(client)

    if (find) {
      this.updateDropTarget(find)

      if (!classes.isDrop(find)) {
        this.updatePositionTarget(find)
      }

      return
    }

    const points = domElementsFromPoint(client)
    const mainElement = classes.getElement()
    const hadDrop = this.client().hasDrop()

    this.resetDrop()

    if (
      hadDrop
      || (mainElement && points.indexOf(mainElement) === -1)
    ) {
      this.resetPosition()
    }
  }

  /**
   * Finishes dragging session and cleans styles.
   *
   * Завершает сессию перетаскивания и очищает стили.
   * @param go force emit reorder logic / принудительно запустить логику изменения порядка
   */
  reset(go = false): void {
    const item = this.item()
    const active = item.getActive().get()
    const classes = this.classes()

    if (
      active
      && (
        classes.isReturn(active)
        || this.isReturning
        || go
      )
    ) {
      this.isReturning = false

      if (item.getGo().is()) {
        this.emit().on()

        if (
          !go
          && !this.client().hasDrop()
        ) {
          this.insert()
        }
      }

      this.square().prepare()

      const list = classes.getList()

      for (const element of item.get()) {
        element.classList.remove(
          list.active,
          list.selection,
          list.selectionMore,
          list.return
        )
      }

      item.reset()
      this.client().reset()
    }
  }

  /**
   * Immediately aborts active drag session without emitting events or starting return transition.
   *
   * Немедленно прерывает активную сессию перетаскивания без генерации событий и анимации возврата.
   */
  abort(): void {
    this.isReturning = false
    const item = this.item()
    const classes = this.classes()

    this.resetDrop()
    this.square()?.reset()

    const list = classes.getList()

    for (const element of item?.get() ?? []) {
      element.classList.remove(
        list.active,
        list.selection,
        list.selectionMore,
        list.return
      )
    }

    item?.reset()
    this.client()?.reset()
  }

  /**
   * Finishes any in-flight return transition and flushes pending drop/position events.
   *
   * Завершает незавершённый переход возврата и немедленно отправляет ожидающие события сброса/позиции.
   */
  finalize(): void {
    if (
      this.isReturning
      || this.item().getActive().is()
    ) {
      this.reset()
    }

    this.emit().flush?.()
  }

  /**
   * Stops drag action and checks drop target or returns item.
   *
   * Останавливает перетаскивание, проверяя цель сброса или возвращая элемент.
   */
  stop(): void {
    const item = this.item()

    if (
      !item.getActive().is()
    ) {
      return
    }

    if (
      !item.getGo().is()
    ) {
      this.returnActive()
      return
    }

    if (this.client().hasDrop()) {
      this.emit().on()
      this.resetDrop()
      this.reset(true)
    } else {
      this.returnActive()
    }
  }

  /**
   * Resolves the effective drop or position target element under coordinates,
   * falling back to an underlying target when an inner item has neither role.
   *
   * Определяет целевой элемент сброса или позиции под координатами,
   * переходя к нижележащей цели, если вложенный элемент не является ни зоной сброса, ни позицией сортировки.
   * @param client coordinate tracker / трекер координат
   * @returns resolved target element or undefined / найденный целевой элемент или undefined
   */
  protected findTarget(client: ImageCoordinator): HTMLElement | undefined {
    const classes = this.classes()
    const find = classes.findItemByPoints(client)

    if (
      !find
      || classes.isDrop(find)
      || classes.isPosition(find)
    ) {
      return find
    }

    const list = classes.getList()
    const id = classes.getId?.()
    const points = domElementsFromPoint(client)

    for (const element of points) {
      if (
        element instanceof HTMLElement
        && (!id || element.classList.contains(id))
        && !element.classList.contains(list.active)
        && (classes.isDrop(element) || classes.isPosition(element))
      ) {
        return element
      }
    }

    return find
  }

  /**
   * Updates drop target area under coordinates.
   *
   * Обновляет целевую область сброса под координатами.
   * @param item HTML element acting as target / HTML-элемент в качестве цели
   */
  protected updateDropTarget(item: HTMLElement): void {
    const itemHelper = this.item()

    if (!itemHelper.getGo().isByItem(item)) {
      return
    }

    this.resetDrop()

    const classes = this.classes()

    if (classes.isDrop(item)) {
      item.classList.add(classes.getList().dropActive)
      this.square().prepare()

      if (itemHelper.getActive().is()) {
        classes.setBlockSelection?.(true)
      }

      itemHelper.getGo().set(item)
      this.client().setDrop(true)
    }
  }

  /**
   * Updates placeholder insertion position target.
   *
   * Обновляет позицию вставки элемента-заполнителя.
   * @param item HTML element defining the position / HTML-элемент, определяющий позицию
   */
  protected updatePositionTarget(item: HTMLElement): void {
    if (this.classes().isPosition(item)) {
      this.square().prepare(item)
      this.item().getGo().set(item)

      return
    }

    this.resetPosition()
  }

  /**
   * Resets active target drop area status and styles.
   *
   * Сбрасывает статус и стили активной целевой области сброса.
   */
  protected resetDrop(): void {
    const itemHelper = this.item()
    const goElement = itemHelper?.getGo()?.get()
    const classes = this.classes()

    if (
      goElement
      && classes.isDrop(goElement)
    ) {
      goElement.classList.remove(classes.getList().dropActive)

      itemHelper.getGo().reset()
      this.client()?.setDrop(false)
    }
  }

  /**
   * Resets placeholder position indicator status.
   *
   * Сбрасывает состояние индикатора позиции элемента-заполнителя.
   */
  protected resetPosition(): void {
    const itemHelper = this.item()
    const activeElement = itemHelper.getActive().get()

    this.square().prepare(activeElement, true)

    if (!this.client().hasDrop()) {
      itemHelper.getGo().reset()
    }
  }

  /**
   * Inserts dragged items before placeholder spacer element in DOM.
   *
   * Вставляет перетаскиваемые элементы перед элементом-заполнителем в DOM.
   */
  protected insert(): void {
    const squareElement = this.square().getElement()
    const parentElement = squareElement?.parentElement

    if (
      squareElement
      && parentElement
    ) {
      for (const item of this.item().get()) {
        parentElement.insertBefore(item, squareElement)
      }
    }
  }

  /**
   * Starts item return back transition.
   *
   * Запускает переход возврата элемента на место.
   */
  protected returnActive(): void {
    const classes = this.classes()
    const element = classes.getElement()
    const activeElement = this.item().getActive().get()
    const squareElement = this.square().getElement()

    if (
      element
      && activeElement
      && squareElement
    ) {
      const rectElement = element.getBoundingClientRect()
      const rectSquare = squareElement.getBoundingClientRect()

      this.client()
        .set(0, 0)
        .update(
          rectSquare.left - rectElement.left,
          rectSquare.top - rectElement.top
        )

      this.isReturning = true
      activeElement.classList.add(classes.getList().return)
    }
  }
}
