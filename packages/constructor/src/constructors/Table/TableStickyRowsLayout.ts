import type { Ref } from 'vue'
import { isWindow } from '@dxtmisha/functional'

import type { TableStickyRowItem } from './basicTypes'
import type { TableProps } from './props'

/**
 * Stateless DOM geometry and browser capability detector for TableStickyRows.
 * Determines whether CSS sticky positioning is blocked, whether scroll-driven animations
 * require script fallback, calculates header and row offsets, and collects sticky row elements.
 *
 * Не имеющий состояния детектор геометрии DOM и возможностей браузера для TableStickyRows.
 * Определяет, заблокировано ли позиционирование CSS sticky, нужен ли скриптовый фолбэк для
 * анимаций по прокрутке, вычисляет отступы шапки и строк и собирает элементы липких строк.
 */
export class TableStickyRowsLayout {
  /**
   * Constructor for TableStickyRowsLayout.
   *
   * Конструктор для TableStickyRowsLayout.
   * @param props table properties / свойства таблицы
   * @param headerElement table header element reference / ссылка на элемент шапки таблицы
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly headerElement: Ref<HTMLElement | undefined>
  ) {}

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
  isBlocked(
    element: HTMLElement,
    scrollport: HTMLElement | Window
  ): boolean {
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
  isScriptRequired(scroller: HTMLElement | Window): boolean {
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
  isScrollable(element: HTMLElement): boolean {
    return element.scrollHeight > element.clientHeight + 1
  }

  /**
   * Returns how far below the top of the scroll container the sticky header ends.
   *
   * Возвращает, насколько ниже верха контейнера прокрутки заканчивается липкий заголовок.
   * @param heldHeader currently held header element, if any / текущий удерживаемый элемент заголовка, если есть
   * @returns offset in pixels, undefined without a sticky header / отступ в пикселях, undefined без липкого заголовка
   */
  getHeaderOffset(heldHeader?: HTMLElement): number | undefined {
    const header = this.headerElement.value

    if (!header?.isConnected) {
      return undefined
    }

    const style = window.getComputedStyle(header)
    const held = header === heldHeader

    // A held header is positioned by TableStickyRowsHolder, its offset stays readable in `scroll-margin-top`
    // Удерживаемый заголовок позиционирует TableStickyRowsHolder, его отступ остаётся в `scroll-margin-top`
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
  getOffsetTop(element: HTMLElement): number {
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
   * @param scroller active scroll container / активный контейнер прокрутки
   * @returns boundary for `animation-range` / граница для `animation-range`
   */
  getRange(
    offset: number,
    scroller?: HTMLElement | Window
  ): string {
    const root = document.documentElement

    if (
      scroller
      && isWindow(scroller)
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
  getRows(element: HTMLElement): HTMLElement[] {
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
   * Batch-reads layout metrics for sticky rows before DOM style mutations to avoid layout thrashing.
   *
   * Пакетно считывает метрики раскладки липких строк до изменения DOM-стилей, чтобы избежать layout thrashing.
   * @param rows sticky row elements / элементы липких строк
   * @param subjectOffsetTop document offset top of the measured subject / смещение измеряемого элемента от верха документа
   * @param bottom end of the table inside the subject / конец таблицы внутри измеряемого элемента
   * @param headerOffset sticky header bottom offset, if present / нижний отступ липкого заголовка, если есть
   * @returns measured sticky row items / измеренные элементы липких строк
   */
  measureRows(
    rows: readonly HTMLElement[],
    subjectOffsetTop: number,
    bottom: number,
    headerOffset?: number
  ): TableStickyRowItem[] {
    return rows.map((row) => {
      const own = this.getOffsetTop(row) - subjectOffsetTop
      const offset = headerOffset ?? (Number.parseFloat(window.getComputedStyle(row).scrollMarginTop) || 0)
      const start = own - offset
      const distance = Math.max(0, bottom - own - row.offsetHeight)

      return { element: row, start, distance }
    })
  }
}
