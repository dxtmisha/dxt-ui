import type { Ref } from 'vue'
import {
  DesignLifecycleAbstract,
  type DesignName,
  isWindow
} from '@dxtmisha/functional'

import type { TableStickyRowsLayout } from './TableStickyRowsLayout'

import type { TableStickyRowItem, TableStickyRowsMode } from './basicTypes'

/**
 * Manages DOM state, dataset markers, CSS custom properties, and script-mode scroll shifts
 * for sticky rows and headers held by TableStickyRows.
 *
 * Управляет состоянием DOM, dataset-маркерами, пользовательскими CSS-свойствами и скриптовым
 * сдвигом при прокрутке для липких строк и заголовков, удерживаемых TableStickyRows.
 */
export class TableStickyRowsHolder extends DesignLifecycleAbstract {
  /** Header held together with the rows / Заголовок, удерживаемый вместе со строками */
  protected header?: HTMLElement

  /** Rows held by this instance / Строки, удерживаемые этим экземпляром */
  protected rows: TableStickyRowItem[] = []

  /** Scroll container of the subject / Контейнер прокрутки этого элемента */
  protected scroller?: HTMLElement | Window

  /** Element the scroll-driven animation is measured against / Элемент, относительно которого измеряется анимация прокрутки */
  protected subject?: HTMLElement

  /**
   * Constructor for TableStickyRowsHolder.
   *
   * Конструктор для TableStickyRowsHolder.
   * @param naming component naming helper / помощник именования компонента
   * @param stickyRowsLayout lazy getter for TableStickyRowsLayout helper / ленивый геттер помощника геометрии TableStickyRowsLayout
   * @param headerElement table header element reference / ссылка на элемент шапки таблицы
   */
  constructor(
    protected readonly naming: DesignName,
    protected readonly stickyRowsLayout: () => TableStickyRowsLayout | undefined,
    protected readonly headerElement: Ref<HTMLElement | undefined>
  ) {
    super()
  }

  /**
   * Returns the currently held header element, if any.
   *
   * Возвращает текущий удерживаемый элемент заголовка, если он есть.
   * @returns held header element or undefined / удерживаемый элемент заголовка или undefined
   */
  getHeader(): HTMLElement | undefined {
    return this.header
  }

  /**
   * Updates CSS shift custom properties for all held rows and header in script mode.
   *
   * Обновляет пользовательские CSS-свойства сдвига для всех удерживаемых строк и заголовка в скриптовом режиме.
   */
  updateShift(): void {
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
   * Leaves the rows to CSS sticky of the browser, giving them the offset of the sticky header.
   * The row then moves in step with the header, without the script and without animations.
   *
   * Оставляет строки на CSS sticky браузера, передавая им отступ липкого заголовка.
   * Строка тогда движется вместе с заголовком, без скрипта и без анимаций.
   * @param rows rows of the table with `stickyTop` cells / строки таблицы с ячейками `stickyTop`
   * @param offset where the header ends / где заканчивается заголовок
   */
  holdByBrowser(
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
   * Applies timeline or script mode sticky positioning to the measured rows and optional sticky header.
   *
   * Применяет позиционирование липких строк и опционального липкого заголовка в режиме timeline или script.
   * @param mode holding mode (`timeline` or `script`) / режим удержания (`timeline` или `script`)
   * @param rows sticky row elements / элементы липких строк
   * @param subject element the scroll-driven animation is measured against / элемент, относительно которого измеряется анимация
   * @param scroller active scroll container / активный контейнер прокрутки
   * @param element table element / элемент таблицы
   * @param headerOffset sticky header bottom offset, if present / нижний отступ липкого заголовка, если есть
   */
  holdRows(
    mode: TableStickyRowsMode,
    rows: readonly HTMLElement[],
    subject: HTMLElement,
    scroller: HTMLElement | Window,
    element: HTMLElement,
    headerOffset?: number
  ): void {
    const layout = this.stickyRowsLayout()

    if (!layout) {
      return
    }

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

    const subjectOffsetTop = layout.getOffsetTop(subject)
    const top = layout.getOffsetTop(element) - subjectOffsetTop
    const bottom = top + element.offsetHeight
    const measurements = layout.measureRows(rows, subjectOffsetTop, bottom, headerOffset)
    const datasetRowProperty = this.getDatasetRowProperty()

    this.rows = measurements.map(({ element: row, start, distance }) => {
      const previousMode = row.dataset[datasetRowProperty]

      if (previousMode === 'native') {
        row.style.removeProperty(this.getCustomProperty('top'))
      } else if (previousMode === 'script' && mode === 'timeline') {
        row.style.removeProperty(this.getCustomProperty('shift'))
      }

      row.dataset[datasetRowProperty] = mode
      row.style.setProperty(this.getCustomProperty('start'), layout.getRange(start, scroller))
      row.style.setProperty(this.getCustomProperty('end'), layout.getRange(start + distance, scroller))
      row.style.setProperty(this.getCustomProperty('distance'), `${distance}px`)

      return { element: row, start, distance }
    })

    if (headerOffset !== undefined) {
      this.holdHeader(mode, headerOffset, subjectOffsetTop, bottom)
    } else {
      this.releaseHeader()
    }
  }

  /**
   * Restores all held rows and header on unmount.
   *
   * Возвращает на место все удерживаемые строки и заголовок при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.restore()
  }

  /**
   * Returns the rows that are no longer held to their places.
   *
   * Возвращает на место строки, которые больше не удерживаются.
   * @param keepRows rows that stay held / строки, которые продолжают удерживаться
   * @param keepSubject element that stays measured / элемент, который продолжает измеряться
   */
  restore(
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
    }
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
    const layout = this.stickyRowsLayout()
    const header = this.headerElement.value

    if (!layout || !header) {
      return
    }

    const height = header.offsetHeight
    const own = layout.getOffsetTop(header) - subjectOffsetTop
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
    header.style.setProperty(this.getCustomProperty('start'), layout.getRange(start, this.scroller))
    header.style.setProperty(this.getCustomProperty('end'), layout.getRange(start + distance, this.scroller))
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
}
