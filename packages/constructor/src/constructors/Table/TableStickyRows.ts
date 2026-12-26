import { type Ref, watch } from 'vue'
import { EventItem, isDomRuntime } from '@dxtmisha/functional'

import { FrameAbstract } from '../../classes/FrameAbstract'
import { StickyInclude } from '../../classes/StickyInclude'

import type { TableStickyRowsHolder } from './TableStickyRowsHolder'
import type { TableStickyRowsLayout } from './TableStickyRowsLayout'

import type { TableStickyRowsMode } from './basicTypes'
import type { TableProps } from './props'

/**
 * Coordinates observers, resize/scroll listeners, and lifecycle updates for holding `stickyTop` rows
 * and sticky headers of a table, delegating DOM geometry checks to `TableStickyRowsLayout` and
 * DOM state mutations/restoration to `TableStickyRowsHolder`.
 *
 * Координирует наблюдатели, слушатели ресайза/прокрутки и обновления жизненного цикла для удержания
 * `stickyTop`-строк и липкого заголовка таблицы, делегируя геометрию DOM в `TableStickyRowsLayout`,
 * а управление состоянием DOM и его восстановление — в `TableStickyRowsHolder`.
 */
export class TableStickyRows extends FrameAbstract {
  /**
   * Checks whether the rows of the table can need help to stick.
   *
   * Проверяет, может ли строкам таблицы потребоваться помощь для прилипания.
   * @param props table properties / свойства таблицы
   * @returns true with the bottom scrollbar or a sticky header / true при нижнем скроллбаре или липком заголовке
   */
  static is(props: Readonly<TableProps>): boolean {
    return Boolean(props.stickyScrollBottom || props.headerTop)
  }

  /** Listener for table resizing / Слушатель изменения размера таблицы */
  protected eventResize?: EventItem<HTMLElement, Event>

  /** Listener for scrolling in the script mode / Слушатель прокрутки в скриптовом режиме */
  protected eventScroll?: EventItem<Window, Event>

  /** Observer of added and removed rows / Наблюдатель за добавлением и удалением строк */
  protected observer?: MutationObserver

  /**
   * Constructor for TableStickyRows.
   *
   * Конструктор для TableStickyRows.
   * @param props table properties / свойства таблицы
   * @param element table element / элемент таблицы
   * @param stickyRowsHolder lazy getter for TableStickyRowsHolder helper / ленивый геттер помощника состояния TableStickyRowsHolder
   * @param stickyRowsLayout lazy getter for TableStickyRowsLayout helper / ленивый геттер помощника геометрии TableStickyRowsLayout
   * @param headerElement table header element / элемент шапки таблицы
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly stickyRowsHolder: () => TableStickyRowsHolder | undefined,
    protected readonly stickyRowsLayout: () => TableStickyRowsLayout | undefined,
    protected readonly headerElement: Ref<HTMLElement | undefined>
  ) {
    super()
  }

  /**
   * Measures the table again and applies the required mode to its sticky rows.
   *
   * Заново измеряет таблицу и применяет нужный режим к её липким строкам.
   */
  readonly update = (): void => {
    const element = this.element.value

    if (
      !isDomRuntime()
      || !element?.isConnected
    ) {
      return
    }

    const layout = this.stickyRowsLayout()
    const holder = this.stickyRowsHolder()

    if (!layout || !holder) {
      return
    }

    const rows = layout.getRows(element)
    const headerOffset = layout.getHeaderOffset(holder.getHeader())
    const scrollport = StickyInclude.getScrollport(element)
    const blocked = layout.isBlocked(element, scrollport)

    // The browser holds the rows by itself
    // Браузер удерживает строки самостоятельно
    if (
      rows.length === 0
      || (!blocked && headerOffset === undefined)
    ) {
      holder.restore()
      this.stopScroll()
      return
    }

    // CSS sticky works, so the row only has to stop under the header
    // CSS sticky работает, поэтому строке нужно лишь остановиться под заголовком
    if (!blocked) {
      holder.holdByBrowser(rows, headerOffset as number)
      this.stopScroll()
      return
    }

    const subject = (scrollport as HTMLElement).parentElement ?? element
    const scroller = StickyInclude.getScrollport(subject)
    const mode: TableStickyRowsMode = layout.isScriptRequired(scroller) ? 'script' : 'timeline'

    holder.holdRows(mode, rows, subject, scroller, element, headerOffset)

    if (mode === 'script') {
      this.startScroll()
      this.onScroll()
    } else {
      this.stopScroll()
    }
  }

  /**
   * Registers reactive watchers and starts tracking on mount.
   *
   * Регистрирует реактивные наблюдатели и начинает отслеживание при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        [
          this.element,
          this.headerElement,
          () => this.props.headerTop,
          () => this.props.stickyScrollBottom
        ],
        () => this.reset(),
        // The classes that make the header and the rows sticky are applied by the same update
        // Классы, делающие заголовок и строки липкими, применяются тем же обновлением
        { flush: 'post' }
      )
    )

    this.reset()
  }

  /**
   * Moves the rows for the current scroll position, used where the scroll-driven animation is not available.
   *
   * Сдвигает строки под текущее положение прокрутки; нужно там, где нет анимации, привязанной к прокрутке.
   */
  readonly onScroll = (): void => {
    this.stickyRowsHolder()?.updateShift()
  }

  /**
   * Stops tracking and returns the rows to their places on unmount.
   *
   * Останавливает отслеживание и возвращает строки на место при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.stop()
  }

  /**
   * Checks whether a DOM mutation affects stickyTop cells or held sticky rows.
   * Ignores virtual scroll row and spacer replacements that carry no stickyTop markers.
   *
   * Проверяет, затрагивает ли мутация DOM ячейки stickyTop или удерживаемые липкие строки.
   * Игнорирует замену обычных строк и распорок при виртуальном скролле без маркеров stickyTop.
   * @param mutation observed DOM mutation record / запись наблюдаемой мутации DOM
   * @returns true when sticky row state must be re-evaluated / true, если нужно пересчитать липкие строки
   */
  protected isStickyMutation(mutation: MutationRecord): boolean {
    if (mutation.type === 'attributes') {
      return true
    }

    for (let index = 0; index < mutation.addedNodes.length; index++) {
      if (this.isStickyNode(mutation.addedNodes[index])) {
        return true
      }
    }

    for (let index = 0; index < mutation.removedNodes.length; index++) {
      if (this.isStickyNode(mutation.removedNodes[index])) {
        return true
      }
    }

    return false
  }

  /**
   * Checks whether a DOM node is or contains a `stickyTop` cell or held sticky row/header.
   *
   * Проверяет, является ли узел DOM (или содержит ли он) ячейкой `stickyTop` либо удерживаемой строкой/шапкой.
   * @param node added or removed DOM node / добавленный или удалённый узел DOM
   * @returns true if sticky markers are present / true, если присутствуют маркеры липкости
   */
  protected isStickyNode(node?: Node): boolean {
    if (!(node instanceof Element)) {
      return false
    }

    return node.hasAttribute('data-sticky-top')
      || node.hasAttribute('data-sticky-row')
      || node.hasAttribute('data-sticky-header')
      || node.querySelector('[data-sticky-top]') !== null
  }

  /**
   * Restores tracking: stops everything and starts it again if the table needs it.
   *
   * Перезапускает отслеживание: всё останавливает и запускает заново, если это нужно таблице.
   */
  protected reset(): void {
    this.stop()
    this.start()
  }

  /** Filters DOM mutations before scheduling a layout measurement / Фильтрует мутации DOM перед планированием измерения раскладки */
  protected readonly onMutation = (mutations: MutationRecord[]): void => {
    if (mutations.some(mutation => this.isStickyMutation(mutation))) {
      this.schedule()
    }
  }

  /** Measures the table on the next animation frame / Измеряет таблицу на следующем кадре анимации */
  protected readonly schedule = (): void => {
    this.startFrame(this.update)
  }

  /**
   * Starts observing the rows of the table.
   *
   * Начинает наблюдение за строками таблицы.
   */
  protected start(): void {
    const element = this.element.value

    if (
      !isDomRuntime()
      || !element
      || !TableStickyRows.is(this.props)
    ) {
      return
    }

    this.observer = new MutationObserver(this.onMutation)
    this.observer.observe(element, {
      childList: true,
      subtree: true,
      attributeFilter: ['data-sticky-top']
    })

    this.eventResize = new EventItem(element, 'resize', this.schedule)
      .start()

    this.update()
  }

  /**
   * Starts following the scroll position in the script mode. Scrolling of any container counts.
   *
   * Начинает следить за прокруткой в скриптовом режиме. Учитывается прокрутка любого контейнера.
   */
  protected startScroll(): void {
    if (!this.eventScroll) {
      this.eventScroll = new EventItem(
        window,
        'scroll',
        this.onScroll,
        { capture: true, passive: true }
      )
        .start()
    }
  }

  /**
   * Stops observing and returns the rows to their places.
   *
   * Прекращает наблюдение и возвращает строки на место.
   */
  protected stop(): void {
    this.stopFrame()
    this.observer?.disconnect()
    this.observer = undefined
    this.eventResize?.stop()
    this.eventResize = undefined
    this.stickyRowsHolder()?.restore()
    this.stopScroll()
  }

  /**
   * Stops following the scroll position.
   *
   * Прекращает следить за прокруткой.
   */
  protected stopScroll(): void {
    this.eventScroll?.stop()
    this.eventScroll = undefined
  }
}
