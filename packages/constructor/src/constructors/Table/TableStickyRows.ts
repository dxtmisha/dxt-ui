import { type Ref, watch } from 'vue'
import {
  type DesignName,
  EventItem,
  isDomRuntime,
  isWindow
} from '@dxtmisha/functional'

import { FrameAbstract } from '../../classes/FrameAbstract'
import { StickyInclude } from '../../classes/StickyInclude'

import type { TableStickyRowItem, TableStickyRowsMode } from './basicTypes'
import type { TableProps } from './props'

/**
 * Holds the `stickyTop` rows of a table where the sticky rules of its cells are not enough. Under a sticky
 * header the row stays held by CSS sticky of the browser and only gets the height of the header as its offset.
 * In browsers that turn the `overflow-y: clip` of the horizontal scroll container into `hidden` (Safari,
 * Firefox) CSS sticky cannot work: the row is moved by a scroll-driven CSS animation, or by the script where
 * the animation is not available. The horizontal scroll container stays as it is. A sticky header is then
 * held the same way, so it moves together with the rows and stays visible while the page scrolls.
 *
 * Удерживает `stickyTop`-строки таблицы там, где sticky-правил их ячеек не хватает. Под липким заголовком
 * строку по-прежнему держит CSS sticky браузера, она лишь получает высоту заголовка как отступ. В браузерах,
 * превращающих `overflow-y: clip` контейнера горизонтальной прокрутки в `hidden` (Safari, Firefox), CSS sticky
 * работать не может: строка сдвигается CSS-анимацией, привязанной к прокрутке, или скриптом там, где такой
 * анимации нет. Контейнер горизонтальной прокрутки не меняется. Липкий заголовок тогда удерживается так же,
 * поэтому движется вместе со строками и остаётся видимым во время прокрутки страницы.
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

  /** Header held together with the rows / Заголовок, удерживаемый вместе со строками */
  protected header?: HTMLElement

  /** Rows held by this instance / Строки, удерживаемые этим экземпляром */
  protected rows: TableStickyRowItem[] = []

  /** Element the scroll-driven animation is measured against / Элемент, относительно которого измеряется анимация прокрутки */
  protected subject?: HTMLElement

  /** Scroll container of the subject / Контейнер прокрутки этого элемента */
  protected scroller?: HTMLElement | Window

  /** Observer of added and removed rows / Наблюдатель за добавлением и удалением строк */
  protected observer?: MutationObserver

  /** Listener for table resizing / Слушатель изменения размера таблицы */
  protected eventResize?: EventItem<HTMLElement, Event>

  /** Listener for scrolling in the script mode / Слушатель прокрутки в скриптовом режиме */
  protected eventScroll?: EventItem<Window, Event>

  /**
   * Constructor for TableStickyRows.
   *
   * Конструктор для TableStickyRows.
   * @param props table properties / свойства таблицы
   * @param element table element / элемент таблицы
   * @param naming component naming helper / помощник именования компонента
   * @param headerElement table header element / элемент шапки таблицы
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly naming: DesignName,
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

    const rows = this.getRows(element)
    const headerOffset = this.getHeaderOffset()
    const scrollport = StickyInclude.getScrollport(element)
    const blocked = this.isBlocked(element, scrollport)

    // The browser holds the rows by itself
    // Браузер удерживает строки самостоятельно
    if (
      rows.length === 0
      || (!blocked && headerOffset === undefined)
    ) {
      this.restore()
      return
    }

    // CSS sticky works, so the row only has to stop under the header
    // CSS sticky работает, поэтому строке нужно лишь остановиться под заголовком
    if (!blocked) {
      this.holdByBrowser(rows, headerOffset as number)
      return
    }

    const subject = (scrollport as HTMLElement).parentElement ?? element
    const scroller = StickyInclude.getScrollport(subject)
    const mode: TableStickyRowsMode = this.isScriptRequired(scroller) ? 'script' : 'timeline'

    if (
      this.header
      && this.header !== this.headerElement.value
    ) {
      this.releaseHeader()
    }

    // A held header is not let go between measurements: that would restart its animation
    // Удерживаемый заголовок не отпускается между измерениями: это перезапустило бы его анимацию
    this.restore(this.header ? [...rows, this.header] : rows, subject)

    this.subject = subject
    this.scroller = scroller
    subject.dataset[this.getDatasetRowsProperty()] = 'active'

    const subjectOffsetTop = this.getOffsetTop(subject)
    const top = this.getOffsetTop(element) - subjectOffsetTop
    const bottom = top + element.offsetHeight

    // Read layout metrics before mutating DOM styles to avoid layout thrashing
    // Читаем метрики раскладки до изменения DOM-стилей, чтобы избежать layout thrashing
    const measurements = rows.map((row) => {
      const own = this.getOffsetTop(row) - subjectOffsetTop
      const offset = headerOffset ?? (Number.parseFloat(window.getComputedStyle(row).scrollMarginTop) || 0)
      const start = own - offset
      const distance = Math.max(0, bottom - own - row.offsetHeight)

      return { element: row, start, distance }
    })

    const datasetRowProperty = this.getDatasetRowProperty()

    this.rows = measurements.map(({ element: row, start, distance }) => {
      const previousMode = row.dataset[datasetRowProperty]

      if (previousMode === 'native') {
        row.style.removeProperty(this.getCustomProperty('top'))
      } else if (previousMode === 'script' && mode === 'timeline') {
        row.style.removeProperty(this.getCustomProperty('shift'))
      }

      row.dataset[datasetRowProperty] = mode
      row.style.setProperty(this.getCustomProperty('start'), this.getRange(start))
      row.style.setProperty(this.getCustomProperty('end'), this.getRange(start + distance))
      row.style.setProperty(this.getCustomProperty('distance'), `${distance}px`)

      return { element: row, start, distance }
    })

    if (headerOffset !== undefined) {
      this.holdHeader(mode, headerOffset, subjectOffsetTop, bottom)
    } else {
      this.releaseHeader()
    }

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
    const subject = this.subject
    const scroller = this.scroller

    if (subject && scroller) {
      const boundary = isWindow(scroller) ? 0 : scroller.getBoundingClientRect().top
      const passed = boundary - subject.getBoundingClientRect().top

      this.rows.forEach(({ element, start, distance }) => {
        const shift = Math.max(0, Math.min(passed - start, distance))

        element.style.setProperty(this.getCustomProperty('shift'), `${shift}px`)
      })
    }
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
   * Checks whether the horizontal scroll container of the table captures vertical stickiness
   * although it cannot be scrolled vertically.
   *
   * Проверяет, перехватывает ли контейнер горизонтальной прокрутки таблицы вертикальное прилипание,
   * хотя сам по вертикали не прокручивается.
   * @param element table element / элемент таблицы
   * @param scrollport nearest capturing ancestor / ближайший перехватывающий предок
   * @returns true if CSS sticky cannot work / true, если CSS sticky не может работать
   */
  protected isBlocked(element: HTMLElement, scrollport: HTMLElement | Window): boolean {
    return Boolean(this.props.stickyScrollBottom)
      && !isWindow(scrollport)
      && scrollport === element.parentElement
      && !this.isScrollable(scrollport)
  }

  /**
   * Checks whether the scroll-driven animation cannot be used: the browser does not know it,
   * the page is in Quirks Mode, or the scroll container found by CSS is not the one that scrolls.
   *
   * Проверяет, нельзя ли использовать анимацию, привязанную к прокрутке: браузер её не знает,
   * страница в режиме Quirks или контейнер, который найдёт CSS, не тот, что прокручивается.
   * @param scroller scroll container of the subject / контейнер прокрутки элемента
   * @returns true if the script has to move the rows / true, если строки должен сдвигать скрипт
   */
  protected isScriptRequired(scroller: HTMLElement | Window): boolean {
    if (
      !globalThis.CSS?.supports?.('animation-timeline: --a')
      || !globalThis.CSS.supports('animation-range: exit-crossing 1px exit-crossing 2px')
      || document.compatMode === 'BackCompat'
    ) {
      return true
    }

    if (!isWindow(scroller)) {
      return !this.isScrollable(scroller)
    }

    // With overflow on both the root element and the body, the body becomes a container that does not scroll
    // При overflow и у корневого элемента, и у body сам body становится контейнером без прокрутки
    return window.getComputedStyle(document.documentElement).overflowY !== 'visible'
      && ['auto', 'hidden', 'scroll'].includes(window.getComputedStyle(document.body).overflowY)
      && !this.isScrollable(document.body)
  }

  /**
   * Checks whether the content of the element can be scrolled vertically.
   *
   * Проверяет, прокручивается ли содержимое элемента по вертикали.
   * @param element checked element / проверяемый элемент
   * @returns true if there is something to scroll / true, если есть что прокручивать
   */
  protected isScrollable(element: HTMLElement): boolean {
    return element.scrollHeight > element.clientHeight + 1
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
   * Returns the name of a custom CSS property of a sticky row.
   *
   * Возвращает имя пользовательского CSS-свойства липкой строки.
   * @param name property suffix / окончание названия свойства
   * @returns custom CSS property name / имя пользовательского CSS-свойства
   */
  protected getCustomProperty(name: string): string {
    return this.naming.getStyle(`sticky-row-${name}`)
  }

  /**
   * Returns the dataset property name of the held header.
   *
   * Возвращает имя свойства dataset удерживаемого заголовка.
   * @returns dataset property name / имя свойства dataset
   */
  protected getDatasetHeaderProperty(): string {
    return 'stickyHeader'
  }

  /**
   * Returns the dataset property name of a held row.
   *
   * Возвращает имя свойства dataset удерживаемой строки.
   * @returns dataset property name / имя свойства dataset
   */
  protected getDatasetRowProperty(): string {
    return 'stickyRow'
  }

  /**
   * Returns the dataset property name of the element the animation is measured against.
   *
   * Возвращает имя свойства dataset элемента, относительно которого измеряется анимация.
   * @returns dataset property name / имя свойства dataset
   */
  protected getDatasetRowsProperty(): string {
    return 'stickyRows'
  }

  /**
   * Returns how far below the top of the scroll container the sticky header ends.
   *
   * Возвращает, насколько ниже верха контейнера прокрутки заканчивается липкий заголовок.
   * @returns offset in pixels, undefined without a sticky header / отступ в пикселях, undefined без липкого заголовка
   */
  protected getHeaderOffset(): number | undefined {
    const header = this.headerElement.value

    if (!header?.isConnected) {
      return undefined
    }

    const style = window.getComputedStyle(header)
    const held = header === this.header

    // A held header is positioned by this class, its offset stays readable in `scroll-margin-top`
    // Удерживаемый заголовок позиционирует этот класс, его отступ остаётся в `scroll-margin-top`
    if (
      !held
      && style.position !== 'sticky'
    ) {
      return undefined
    }

    return (Number.parseFloat(held ? style.scrollMarginTop : style.top) || 0) + header.offsetHeight
  }

  /**
   * Returns the distance from the top of the document to the element, ignoring transforms.
   *
   * Возвращает расстояние от верха документа до элемента без учёта трансформаций.
   * @param element measured element / измеряемый элемент
   * @returns distance in pixels / расстояние в пикселях
   */
  protected getOffsetTop(element: HTMLElement): number {
    let top = 0
    let current: HTMLElement | null = element

    while (current) {
      top += current.offsetTop
      current = current.offsetParent as HTMLElement | null
    }

    return top
  }

  /**
   * Returns a boundary of the scroll-driven animation: the point where the top of the measured element
   * has passed the top of the scroll container by the given distance.
   *
   * On the page the distance is counted in the `cover` range, after the height of the window (`100dvh`).
   * Safari does not recalculate an `exit-crossing` range when its toolbar collapses or expands: the rows
   * stopped out of place and jumped back on the next scroll. A value that depends on the height of the
   * window is recalculated together with it. A page with a horizontal scrollbar keeps `exit-crossing`,
   * because there `100dvh` is taller than the visible area by that scrollbar.
   *
   * Возвращает границу анимации, привязанной к прокрутке: точку, в которой верх измеряемого элемента
   * ушёл за верх контейнера прокрутки на заданное расстояние.
   *
   * На странице расстояние отсчитывается в диапазоне `cover`, после высоты окна (`100dvh`). Safari не
   * пересчитывает диапазон `exit-crossing`, когда его панель сворачивается или разворачивается: строки
   * останавливались не на месте и рывком возвращались при следующей прокрутке. Значение, зависящее от
   * высоты окна, пересчитывается вместе с ней. Страница с горизонтальной полосой прокрутки остаётся на
   * `exit-crossing`, потому что там `100dvh` выше видимой области на эту полосу.
   * @param offset distance in pixels / расстояние в пикселях
   * @returns boundary for `animation-range` / граница для `animation-range`
   */
  protected getRange(offset: number): string {
    const root = document.documentElement

    if (
      this.scroller
      && isWindow(this.scroller)
      && root.scrollWidth <= root.clientWidth
    ) {
      return `cover calc(100dvh + ${offset}px)`
    }

    return `exit-crossing ${offset}px`
  }

  /**
   * Returns the rows of this table that contain `stickyTop` cells. Rows of nested tables are skipped.
   *
   * Возвращает строки этой таблицы с ячейками `stickyTop`. Строки вложенных таблиц пропускаются.
   * @param element table element / элемент таблицы
   * @returns list of rows / список строк
   */
  protected getRows(element: HTMLElement): HTMLElement[] {
    const table = 'table, [role="table"]'
    const rows = new Set<HTMLElement>()

    element.querySelectorAll('[data-sticky-top]').forEach((cell) => {
      const row = cell.closest<HTMLElement>('tr, [role="row"]')

      if (row?.closest(table) === element) {
        rows.add(row)
      }
    })

    return [...rows]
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

  /**
   * Leaves the rows to CSS sticky of the browser, giving them the offset of the sticky header.
   * The row then moves in step with the header, without the script and without animations.
   *
   * Оставляет строки на CSS sticky браузера, передавая им отступ липкого заголовка.
   * Строка тогда движется вместе с заголовком, без скрипта и без анимаций.
   * @param rows rows of the table with `stickyTop` cells / строки таблицы с ячейками `stickyTop`
   * @param offset where the header ends / где заканчивается заголовок
   */
  protected holdByBrowser(
    rows: readonly HTMLElement[],
    offset: number
  ): void {
    this.restore()

    this.rows = rows.map((row) => {
      row.dataset[this.getDatasetRowProperty()] = 'native'
      row.style.setProperty(this.getCustomProperty('top'), `${offset}px`)

      return { element: row, start: 0, distance: 0 }
    })
  }

  /**
   * Holds the sticky header the same way as the rows, so that they move together.
   *
   * Удерживает липкий заголовок так же, как строки, чтобы они двигались вместе.
   * @param mode how the rows are moved / чем сдвигаются строки
   * @param headerOffset where the header ends / где заканчивается заголовок
   * @param subjectOffsetTop document offset top of the measured element / смещение измеряемого элемента от верха документа
   * @param bottom end of the table inside the subject / конец таблицы внутри этого элемента
   */
  protected holdHeader(
    mode: TableStickyRowsMode,
    headerOffset: number,
    subjectOffsetTop: number,
    bottom: number
  ): void {
    const header = this.headerElement.value as HTMLElement
    const height = header.offsetHeight
    const own = this.getOffsetTop(header) - subjectOffsetTop
    const start = own - (headerOffset - height)
    const distance = Math.max(0, bottom - own - height)
    const datasetHeaderProperty = this.getDatasetHeaderProperty()

    if (
      header.dataset[datasetHeaderProperty] === 'script'
      && mode === 'timeline'
    ) {
      header.style.removeProperty(this.getCustomProperty('shift'))
    }

    header.dataset[datasetHeaderProperty] = mode
    header.style.setProperty(this.getCustomProperty('start'), this.getRange(start))
    header.style.setProperty(this.getCustomProperty('end'), this.getRange(start + distance))
    header.style.setProperty(this.getCustomProperty('distance'), `${distance}px`)

    this.header = header
    this.rows.push({ element: header, start, distance })
  }

  /**
   * Returns the header to the positioning it had before being held.
   *
   * Возвращает заголовку позиционирование, которое было до удержания.
   */
  protected releaseHeader(): void {
    const header = this.header

    if (header) {
      delete header.dataset[this.getDatasetHeaderProperty()]

      for (const name of ['start', 'end', 'distance', 'shift']) {
        header.style.removeProperty(this.getCustomProperty(name))
      }

      this.rows = this.rows.filter(({ element }) => element !== header)
      this.header = undefined
    }
  }

  /**
   * Returns the rows that are no longer held to their places.
   *
   * Возвращает на место строки, которые больше не удерживаются.
   * @param keepRows rows that stay held / строки, которые продолжают удерживаться
   * @param keepSubject element that stays measured / элемент, который продолжает измеряться
   */
  protected restore(
    keepRows: readonly HTMLElement[] = [],
    keepSubject?: HTMLElement
  ): void {
    this.rows.forEach(({ element }) => {
      if (!keepRows.includes(element)) {
        delete element.dataset[this.getDatasetRowProperty()]

        for (const name of ['top', 'start', 'end', 'distance', 'shift']) {
          element.style.removeProperty(this.getCustomProperty(name))
        }
      }
    })

    if (
      this.subject
      && this.subject !== keepSubject
    ) {
      delete this.subject.dataset[this.getDatasetRowsProperty()]
    }

    if (keepRows.length === 0) {
      this.releaseHeader()
      this.rows = []
      this.subject = undefined
      this.scroller = undefined
      this.stopScroll()
    }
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
    this.restore()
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
