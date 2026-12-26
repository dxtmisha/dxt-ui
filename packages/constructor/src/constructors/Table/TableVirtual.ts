import { computed, type Ref, shallowRef, watch } from 'vue'
import {
  EventItem,
  executeFunction,
  isArray,
  isDomRuntime,
  isObjectNotArray,
  isString,
  isWindow
} from '@dxtmisha/functional'

import { FrameAbstract } from '../../classes/FrameAbstract'
import type { PaginationInclude } from '../../classes/PaginationInclude'
import { StickyInclude } from '../../classes/StickyInclude'

import type { TableRecordInclude } from '../TableRecord'
import type { TableColumns } from './TableColumns'

import type { TableVirtualAnchor, TableVirtualBlock } from './basicTypes'
import type { TableProps } from './props'

/**
 * Manages viewport windowing (virtualization) for large Table and TableFlex lists.
 * Maintains an O(log N) Fenwick tree of measured and estimated row heights, compensates upward scroll
 * drift on variable-height rows in engines without CSS `overflow-anchor` (Safari / WebKit), recalibrates
 * heights on container width changes, keeps `stickyTop` rows mounted, and stabilizes table column widths.
 *
 * Управляет оконной виртуализацией строк для больших списков Table и TableFlex.
 * Поддерживает дерево Фенвика O(log N) для измеренных и оценочных высот строк, компенсирует сдвиг скролла
 * на строках разной высоты в движках без CSS `overflow-anchor` (Safari / WebKit), перекалибровывает
 * высоты при ресайзе ширины контейнера, удерживает `stickyTop`-строки и стабилизирует ширину колонок.
 */
export class TableVirtual extends FrameAbstract {
  /** Row step quantization to avoid re-rendering on tiny scroll deltas / Шаг квантования строк для исключения перерисовки при малых сдвигах скролла */
  static readonly CHUNK_SIZE = 6

  /** Fallback estimated row height in pixels / Резервная оценочная высота строки в пикселях */
  static readonly DEFAULT_ROW_HEIGHT = 48

  /** Initial rendered row window before real DOM heights are measured / Начальное окно рендеринга строк до измерения реальных высот в DOM */
  static readonly INITIAL_COUNT = 40

  /** Minimum rendered row window once variable row heights are measured / Минимальное окно строк после измерения реальных высот */
  static readonly MIN_MOUNTED_COUNT = 12

  /** Vertical overscan buffer in pixels above and below viewport / Вертикальный буфер предзагрузки в пикселях сверху и снизу вьюпорта */
  static readonly OVERSCAN_PX = 640

  /** Minimum row count required to activate windowing / Минимальное число строк для активации виртуализации */
  static readonly THRESHOLD = 64

  /**
   * Checks whether row windowing should be active for the given table properties and item count.
   *
   * Проверяет, должна ли быть активна оконная виртуализация строк для заданных свойств и числа записей.
   * @param props table properties / свойства таблицы
   * @param totalCount item count or getter returning item count / количество записей или геттер количества записей
   * @returns true when windowing is enabled and item count exceeds threshold / true, если виртуализация разрешена и число строк превышает порог
   */
  static is(
    props?: Readonly<TableProps>,
    totalCount?: number | (() => number)
  ): boolean {
    if (props?.lazy === false) {
      return false
    }

    const count = executeFunction(totalCount) ?? 0

    return count > TableVirtual.getThreshold(props)
  }

  /**
   * Resolves the active row count threshold above which virtualization activates.
   * Accepts finite non-negative numbers (floored); invalid or negative values fall back to `TableVirtual.THRESHOLD`.
   *
   * Определяет порог количества строк, выше которого активируется виртуализация.
   * Принимает конечные неотрицательные числа (округляются вниз); некорректные или отрицательные значения возвращают `TableVirtual.THRESHOLD`.
   * @param props table properties / свойства таблицы
   * @returns resolved row count threshold / вычисленный порог количества строк
   */
  static getThreshold(props?: Readonly<TableProps>): number {
    const value = props?.virtualThreshold

    if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
      return Math.floor(value)
    }

    return TableVirtual.THRESHOLD
  }

  /**
   * Parses an explicit positive pixel height from `defaultHeight` when provided in `px` or numeric form.
   *
   * Извлекает явную положительную высоту в пикселях из `defaultHeight`, если она задана числом или в `px`.
   * @param defaultHeight configured default row height / заданная высота строки по умолчанию
   * @returns positive pixel height or undefined / положительная высота в пикселях или undefined
   */
  static parsePixelHeight(defaultHeight?: string | number): number | undefined {
    if (typeof defaultHeight === 'number') {
      return Number.isFinite(defaultHeight) && defaultHeight > 0
        ? defaultHeight
        : undefined
    }

    if (!isString(defaultHeight)) {
      return undefined
    }

    const normalized = defaultHeight.trim()

    if (!normalized) {
      return undefined
    }

    const rawCandidate = normalized.endsWith('px')
      ? normalized.slice(0, -2).trim()
      : normalized

    if (!rawCandidate) {
      return undefined
    }

    const parsedPixels = Number(rawCandidate)

    return Number.isFinite(parsedPixels) && parsedPixels > 0
      ? parsedPixels
      : undefined
  }

  /** Last list reference used to build the height index / Последняя ссылка на список, использованная для индекса высот */
  protected cachedList?: readonly unknown[]

  /** Auto-stabilized widths by column key for native HTML tables / Авто-стабилизированные ширины по ключу колонки для нативных HTML-таблиц */
  protected readonly columnWidths = new Map<string, string>()

  /** Active estimated height for unmeasured rows / Текущая оценочная высота для неизмеренных строк */
  protected defaultRowHeight: number = TableVirtual.DEFAULT_ROW_HEIGHT

  /** Resize listener on the table host container element / Слушатель изменения размера родительского контейнера таблицы */
  protected eventResizeContainer?: EventItem<HTMLElement, Event>

  /** Resize listener on the table element / Слушатель изменения размера элемента таблицы */
  protected eventResizeElement?: EventItem<HTMLElement, Event>

  /** Resize listener on window / Слушатель изменения размера окна */
  protected eventResizeWindow?: EventItem<Window, Event>

  /** Passive scroll listeners on vertical scroll containers / Пассивные слушатели прокрутки на вертикальных контейнерах */
  protected eventScroll: EventItem<HTMLElement | Window, Event>[] = []

  /** 1-indexed Binary Indexed Tree (Fenwick tree) of row heights / 1-индексированное дерево Фенвика высот строк */
  protected fenwick: Float64Array = new Float64Array(0)

  /** Whether default row height has been calibrated from real DOM rows / Была ли откалибрована высота строки по реальным DOM-строкам */
  protected hasCalibratedDefault: boolean = false

  /** Whether at least one row height has been measured from the live DOM / Была ли измерена хотя бы одна реальная высота строки в DOM */
  protected hasMeasuredRows: boolean = false

  /** Per-row height cache in pixels / Построчный кэш высот в пикселях */
  protected heights: Float64Array = new Float64Array(0)

  /** Last measured container clientWidth for responsive height and colgroup reset / Последняя измеренная ширина контейнера для адаптивного сброса высот и colgroup */
  protected lastContainerWidth: number = 0

  /** Last settled visible non-sticky row anchor before any browser resize reflow / Последний зафиксированный якорь видимой не-липкой строки до ресайз-рефлоу браузера */
  protected lastVisibleAnchor?: TableVirtualAnchor

  /** Reactive version counter incremented when spacer heights change / Реактивный счётчик версий, увеличиваемый при изменении высот распорок */
  protected readonly layoutVersion = shallowRef<number>(0)

  /** Flags marking which row indices have real DOM measurements / Флаги строк с реальными DOM-измерениями */
  protected measuredFlags: Uint8Array = new Uint8Array(0)

  /** Flag requesting DOM row & column measurement on next animation frame / Флаг запроса измерения строк и колонок в следующем кадре */
  protected needsMeasure: boolean = false

  /** Flag requesting visible window recalculation on next animation frame / Флаг запроса пересчёта видимого окна в следующем кадре */
  protected needsWindowUpdate: boolean = false

  /** Pending visible row anchor snapshot for post-patch scroll drift compensation / Ожидающий снимок якоря видимой строки для компенсации сдвига скролла после патча DOM */
  protected pendingAnchor?: TableVirtualAnchor

  /** Total number of rows currently indexed in the Fenwick tree / Общее количество строк в текущем дереве Фенвика */
  protected rowCount: number = 0

  /** Discovered scrollable ancestor elements and window / Обнаруженные прокручиваемые контейнеры-предки и window */
  protected scrollContainers: (HTMLElement | Window)[] = []

  /** Whether scroll and resize listeners are currently active / Активны ли сейчас слушатели прокрутки и изменения размеров */
  protected trackingActive: boolean = false

  /** Cleanup callback for visualViewport resize listener on mobile devices / Функция очистки слушателя visualViewport на мобильных устройствах */
  protected visualViewportCleanup?: () => void

  /** Inclusive end index of the active rendered row window / Конечный индекс (включительно) активного окна рендеринга строк */
  protected readonly windowEnd = shallowRef<number>(TableVirtual.INITIAL_COUNT - 1)

  /** Inclusive start index of the active rendered row window / Начальный индекс (включительно) активного окна рендеринга строк */
  protected readonly windowStart = shallowRef<number>(0)

  /**
   * Constructor for TableVirtual.
   *
   * Конструктор для TableVirtual.
   * @param props input table properties / входные свойства таблицы
   * @param element table root element reference / ссылка на элемент таблицы
   * @param columns lazy getter for TableColumns helper / ленивый геттер помощника колонок TableColumns
   * @param pagination lazy getter for PaginationInclude helper / ленивый геттер помощника пагинации PaginationInclude
   * @param tableRecord lazy getter for TableRecordInclude helper / ленивый геттер помощника строк TableRecordInclude
   * @param itemsElement items section container element reference / ссылка на контейнер секции строк
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly columns: () => TableColumns | undefined,
    protected readonly pagination: () => PaginationInclude | undefined,
    protected readonly tableRecord: () => TableRecordInclude | undefined,
    protected readonly itemsElement: Ref<HTMLElement | undefined>
  ) {
    super()
    this.windowEnd.value = this.getInitialCount() - 1
  }

  /** Sorted indices of rows that must remain mounted for stickyTop positioning / Отсортированные индексы строк, которые должны оставаться в DOM для stickyTop */
  protected readonly stickyIndices = computed<number[]>(() => {
    const list = this.pagination()?.list ?? []

    if (!this.isActive(list.length)) {
      return []
    }

    const columnList = this.columns()?.list ?? []
    const stickyTopKeys = isArray(this.props.stickyTop) && this.props.stickyTop.length > 0
      ? new Set(this.props.stickyTop)
      : undefined
    const result: number[] = []

    for (let rowIndex = 0; rowIndex < list.length; rowIndex++) {
      const row = list[rowIndex]

      if (
        (stickyTopKeys && stickyTopKeys.has(this.getRowKey(rowIndex, row)))
        || this.isCellStickyTop(row, columnList)
      ) {
        result.push(rowIndex)
      }
    }

    return result
  })

  /** Set lookup of stickyTop row indices for O(1) membership checks / Набор индексов строк stickyTop для проверок за O(1) */
  protected readonly stickyIndexSet = computed<Set<number>>(() => new Set(this.stickyIndices.value))

  /**
   * Checks whether row windowing is currently active.
   *
   * Проверяет, активна ли сейчас оконная виртуализация строк.
   * @param totalCount optional explicit list length / необязательная явная длина списка
   * @returns true when windowing should slice rows / true, если виртуализация должна нарезать строки
   */
  isActive(totalCount?: number): boolean {
    const count = totalCount ?? (this.pagination()?.list.length ?? 0)

    return TableVirtual.is(this.props, count)
  }

  /**
   * Builds the ordered list of virtual spacer and row render blocks for the active viewport window.
   * Returns `undefined` when windowing is inactive so callers can render rows directly without overhead.
   *
   * Формирует упорядоченный список блоков распорок и строк для активного окна видимости.
   * Возвращает `undefined`, когда виртуализация неактивна, чтобы строки рендерились напрямую без накладных расходов.
   * @param list paginated data rows / пагинированный список строк данных
   * @param columns resolved column keys / разрешённые ключи колонок
   * @returns ordered virtual render blocks or undefined / упорядоченные блоки рендеринга или undefined
   */
  getBlocks(
    list: readonly unknown[],
    columns: readonly string[]
  ): TableVirtualBlock[] | undefined {
    const totalCount = list.length

    if (
      !this.isActive(totalCount)
      || columns.length === 0
    ) {
      return undefined
    }

    this.ensureHeights(list)

    // Subscribe render pass to height calibrations and active window bounds
    void this.layoutVersion.value
    const rawStart = this.windowStart.value
    const rawEnd = this.windowEnd.value

    const isMeasured = this.trackingActive && this.hasMeasuredRows
    const minCount = isMeasured
      ? this.getMinMountedCount()
      : this.getInitialCount()
    const minSpan = Math.min(minCount - 1, totalCount - 1)
    const end = isMeasured
      ? Math.min(Math.max(rawEnd, minSpan), totalCount - 1)
      : Math.min(Math.max(rawStart + minSpan, minSpan), totalCount - 1)
    const start = Math.max(0, Math.min(rawStart, end - minSpan))

    const stickyRows = this.stickyIndices.value
    const blocks: TableVirtualBlock[] = []
    let cursor = 0
    let stickyCursor = 0

    while (
      stickyCursor < stickyRows.length
      && (stickyRows[stickyCursor] ?? totalCount) < start
    ) {
      const stickyIndex = stickyRows[stickyCursor] as number

      if (stickyIndex > cursor) {
        const spacerHeight = Math.round(this.getRangeHeight(cursor, stickyIndex))

        if (spacerHeight > 0) {
          blocks.push({
            type: 'spacer',
            key: `spacer-${cursor}`,
            position: cursor === 0 ? 'top' : 'middle',
            height: spacerHeight
          })
        }
      }

      blocks.push({
        type: 'row',
        index: stickyIndex,
        item: list[stickyIndex]
      })

      cursor = stickyIndex + 1
      stickyCursor += 1
    }

    if (start > cursor) {
      const topHeight = Math.round(this.getRangeHeight(cursor, start))

      if (topHeight > 0) {
        blocks.push({
          type: 'spacer',
          key: 'spacer-top',
          position: cursor === 0 ? 'top' : 'middle',
          height: topHeight
        })
      }
    }

    const windowFirst = Math.max(cursor, start)

    for (let rowIndex = windowFirst; rowIndex <= end; rowIndex++) {
      blocks.push({
        type: 'row',
        index: rowIndex,
        item: list[rowIndex]
      })
    }

    cursor = Math.max(cursor, end + 1)

    while (
      stickyCursor < stickyRows.length
      && (stickyRows[stickyCursor] ?? -1) < cursor
    ) {
      stickyCursor += 1
    }

    while (stickyCursor < stickyRows.length) {
      const stickyIndex = stickyRows[stickyCursor] as number

      if (stickyIndex > cursor) {
        const middleHeight = Math.round(this.getRangeHeight(cursor, stickyIndex))

        if (middleHeight > 0) {
          blocks.push({
            type: 'spacer',
            key: `spacer-${cursor}`,
            position: 'middle',
            height: middleHeight
          })
        }
      }

      blocks.push({
        type: 'row',
        index: stickyIndex,
        item: list[stickyIndex]
      })

      cursor = stickyIndex + 1
      stickyCursor += 1
    }

    if (totalCount > cursor) {
      const bottomHeight = Math.round(this.getRangeHeight(cursor, totalCount))

      if (bottomHeight > 0) {
        blocks.push({
          type: 'spacer',
          key: 'spacer-bottom',
          position: 'bottom',
          height: bottomHeight
        })
      }
    }

    return blocks
  }

  /**
   * Returns the auto-stabilized CSS width for a column when virtualization is active.
   *
   * Возвращает авто-стабилизированную CSS-ширину колонки при активной виртуализации.
   * @param column column key name / имя ключа колонки
   * @returns stabilized CSS width (e.g. `'160px'`) or undefined / стабилизированная ширина или undefined
   */
  getColumnWidth(column: string): string | undefined {
    if (!this.isActive()) {
      return undefined
    }

    return this.columnWidths.get(column)
  }

  /**
   * Synchronously checks container width changes, measures rendered DOM rows, and updates the visible window.
   *
   * Синхронно проверяет ресайз ширины контейнера, измеряет DOM-строки и обновляет видимое окно.
   */
  update(): void {
    if (!isDomRuntime() || !this.isActive()) {
      return
    }

    if (this.updateContainerWidth()) {
      return
    }

    this.updateMeasuredHeights()
    this.updateColumnWidths()
    this.updateWindow()
  }

  /**
   * Recalculates `[windowStart, windowEnd]` from the current intersection of all scroll containers.
   * Captures a visible row anchor when revealing unmeasured rows above the viewport so engines without
   * CSS `overflow-anchor` (Safari / WebKit) stay visually locked without scroll jumps.
   *
   * Пересчитывает `[windowStart, windowEnd]` по текущему пересечению всех контейнеров прокрутки.
   * Сохраняет якорь видимой строки при подгрузке неизмеренных строк сверху, чтобы движки без
   * CSS `overflow-anchor` (Safari / WebKit) удерживали экран без скачков прокрутки.
   */
  updateWindow(): void {
    const list = this.pagination()?.list ?? []
    const totalCount = list.length

    if (!this.isActive(totalCount)) {
      const initialEnd = this.getInitialCount() - 1

      if (this.windowStart.value !== 0 || this.windowEnd.value !== initialEnd) {
        this.windowStart.value = 0
        this.windowEnd.value = initialEnd
      }
      return
    }

    this.ensureHeights(list)

    const itemsContainer = this.itemsElement.value

    if (!isDomRuntime() || !itemsContainer?.isConnected) {
      return
    }

    const { visibleTop, visibleBottom } = this.getVisibleBounds()
    const itemsRect = itemsContainer.getBoundingClientRect()
    const relativeTop = visibleTop - itemsRect.top
    const relativeBottom = visibleBottom - itemsRect.top

    const overscan = this.getOverscanPixels()
    const rangeStartPx = Math.max(0, relativeTop - overscan)
    const rangeEndPx = Math.max(rangeStartPx, relativeBottom + overscan)

    const minCount = this.hasMeasuredRows
      ? this.getMinMountedCount()
      : this.getInitialCount()
    const rawStart = this.findIndexByOffset(rangeStartPx)
    const rawEnd = Math.max(
      rawStart + Math.min(minCount - 1, totalCount - 1 - rawStart),
      this.findIndexByOffset(rangeEndPx)
    )

    const chunkSize = this.getChunkSize()
    const quantizedStart = Math.floor(rawStart / chunkSize) * chunkSize
    const quantizedEnd = Math.min(
      totalCount - 1,
      Math.ceil((rawEnd + 1) / chunkSize) * chunkSize - 1
    )

    const minSpan = Math.min(minCount - 1, totalCount - 1)
    const nextEnd = Math.min(totalCount - 1, Math.max(quantizedEnd, quantizedStart + minSpan))
    const nextStart = Math.max(0, Math.min(quantizedStart, nextEnd - minSpan))

    const previousStart = this.windowStart.value

    if (
      nextStart !== previousStart
      || nextEnd !== this.windowEnd.value
    ) {
      if (
        nextStart < previousStart
        && this.isUnmeasuredInRange(nextStart, previousStart)
      ) {
        this.pendingAnchor = this.captureAnchor(visibleTop, visibleBottom)
      }

      this.windowStart.value = nextStart
      this.windowEnd.value = nextEnd
    }

    if (!this.pendingAnchor) {
      this.lastVisibleAnchor = this.captureAnchor(visibleTop, visibleBottom)
    }
  }

  /**
   * Resets cached heights, stabilized column widths, pending anchor, and scroll listeners.
   *
   * Сбрасывает кэшированные высоты, стабилизированную ширину колонок, якорь и слушатели прокрутки.
   */
  reset(): void {
    this.stopTracking()
    this.resetColumnWidths()
    this.lastVisibleAnchor = undefined
    this.pendingAnchor = undefined
    this.hasCalibratedDefault = false
    this.hasMeasuredRows = false
    this.resetHeights()
    this.windowStart.value = 0
    this.windowEnd.value = this.getInitialCount() - 1
  }

  /**
   * Registers reactive post-flush watchers and starts viewport tracking on mount.
   *
   * Регистрирует реактивные post-flush наблюдатели и запускает отслеживание вьюпорта при монтировании.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        [
          this.element,
          this.itemsElement,
          () => this.props.lazy,
          () => this.props.virtualThreshold,
          () => this.pagination()?.list.length ?? 0
        ],
        () => this.resetTracking(),
        { flush: 'post' }
      ),
      watch(
        [
          () => this.props.virtualInitialCount,
          () => this.props.virtualMinCount,
          () => this.props.virtualOverscan,
          () => this.props.virtualChunkSize
        ],
        () => {
          if (this.isActive()) {
            if (!this.hasMeasuredRows) {
              this.windowEnd.value = this.getInitialCount() - 1
            }

            this.updateWindow()
            this.scheduleMeasure()
          }
        },
        { flush: 'post' }
      ),
      watch(
        () => this.pagination()?.list,
        () => {
          this.lastVisibleAnchor = undefined
          this.pendingAnchor = undefined
          this.hasCalibratedDefault = false
          this.resetHeights()

          if (this.isActive()) {
            this.updateWindow()
            this.scheduleMeasure()
          }
        },
        { flush: 'post' }
      ),
      watch(
        () => this.props.defaultHeight,
        () => {
          this.lastVisibleAnchor = undefined
          this.pendingAnchor = undefined
          this.hasCalibratedDefault = false
          this.hasMeasuredRows = false
          this.resetHeights()

          if (this.isActive()) {
            this.updateWindow()
            this.scheduleMeasure()
          }
        },
        { flush: 'post' }
      ),
      watch(
        [
          () => this.props.columns,
          () => this.props.columnsWidth
        ],
        () => {
          const anchor = this.isActive()
            ? (this.pendingAnchor ?? this.lastVisibleAnchor ?? this.captureAnchor())
            : undefined

          this.resetColumnWidths()

          if (this.rowCount > 0) {
            this.measuredFlags.fill(0)
            this.hasCalibratedDefault = false
          }

          if (this.isActive()) {
            if (anchor) {
              this.pendingAnchor = anchor
            }

            this.scheduleMeasure()
          }
        },
        { flush: 'post' }
      ),
      watch(
        [this.windowStart, this.windowEnd, this.layoutVersion],
        () => {
          if (!this.isActive()) {
            this.pendingAnchor = undefined
            return
          }

          if (this.pendingAnchor) {
            const anchor = this.pendingAnchor
            this.pendingAnchor = undefined
            this.restoreAnchor(anchor)
          }

          this.scheduleMeasure()
        },
        { flush: 'post' }
      )
    )

    this.resetTracking()
  }

  /**
   * Stops watchers, cancels pending frames, and cleans up DOM listeners and column styles on unmount.
   *
   * Останавливает наблюдатели, отменяет кадры анимации и очищает слушатели DOM и стили колонок при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.stopWatch()
    this.stopTracking()
    this.lastVisibleAnchor = undefined
    this.pendingAnchor = undefined
    this.resetColumnWidths()
  }

  /**
   * Checks whether any own cell object in the row specifies `stickyTop: true`.
   *
   * Проверяет, задаёт ли какая-либо собственная ячейка строки свойство `stickyTop: true`.
   * @param row row record object / объект записи строки
   * @param columns active column keys / активные ключи колонок
   * @returns true when at least one column cell has `stickyTop` enabled / true, если хотя бы одна ячейка имеет `stickyTop`
   */
  protected isCellStickyTop(
    row: unknown,
    columns: readonly string[]
  ): boolean {
    if (!isObjectNotArray(row)) {
      return false
    }

    for (let columnIndex = 0; columnIndex < columns.length; columnIndex++) {
      const column = columns[columnIndex]

      if (
        column !== undefined
        && (column in row)
        && Object.hasOwn(row, column)
      ) {
        const cell = row[column]

        if (
          isObjectNotArray(cell)
          && ('stickyTop' in cell)
          && Object.hasOwn(cell, 'stickyTop')
          && Boolean(cell.stickyTop)
        ) {
          return true
        }
      }
    }

    return false
  }

  /**
   * Checks whether an ancestor element is a vertical scroll container.
   *
   * Проверяет, является ли элемент-предок контейнером вертикальной прокрутки.
   * @param candidate inspected ancestor element / проверяемый элемент-предок
   * @returns true when vertical overflow is scrollable / true, если вертикальное переполнение прокручиваемо
   */
  protected isScrollableContainer(candidate: HTMLElement): boolean {
    const style = window.getComputedStyle(candidate)

    return style.overflowY === 'auto'
      || style.overflowY === 'scroll'
      || style.overflow === 'auto'
      || style.overflow === 'scroll'
  }

  /**
   * Checks whether at least one row in `[startRow .. endRowExclusive)` has not been measured in DOM yet.
   *
   * Проверяет, есть ли в полуинтервале `[startRow .. endRowExclusive)` хотя бы одна ещё не измеренная в DOM строка.
   * @param startRow inclusive start row index / начальный индекс строки (включительно)
   * @param endRowExclusive exclusive end row index / конечный индекс строки (не включительно)
   * @returns true when any row in the slice lacks a DOM height measurement / true, если есть неизмеренная строка
   */
  protected isUnmeasuredInRange(
    startRow: number,
    endRowExclusive: number
  ): boolean {
    const upperBound = Math.min(endRowExclusive, this.rowCount)

    for (let rowIndex = Math.max(0, startRow); rowIndex < upperBound; rowIndex++) {
      if (this.measuredFlags[rowIndex] === 0) {
        return true
      }
    }

    return false
  }

  /**
   * Returns the innermost active vertical scroll container or `window`.
   *
   * Возвращает ближайший активный вертикальный контейнер прокрутки или `window`.
   * @returns active scroll container element or window / активный контейнер прокрутки или window
   */
  protected getActiveScroller(): HTMLElement | Window {
    for (const container of this.scrollContainers) {
      if (
        !isWindow(container)
        && !StickyInclude.isPage(container)
        && container.scrollHeight > container.clientHeight + 1
      ) {
        return container
      }
    }

    return window
  }

  /**
   * Resolves the row step quantization size for virtual scroll window updates.
   *
   * Возвращает шаг квантования строк при обновлении окна виртуализации.
   * @returns positive integer chunk size / положительный целый шаг квантования
   */
  protected getChunkSize(): number {
    const value = this.props.virtualChunkSize

    if (typeof value === 'number' && Number.isFinite(value) && value >= 1) {
      return Math.floor(value)
    }

    return TableVirtual.CHUNK_SIZE
  }

  /**
   * Reads the current layout width of the table's host container in pixels.
   *
   * Считывает текущую ширину родительского контейнера таблицы в пикселях.
   * @returns container width in pixels or 0 when unavailable / ширина контейнера в пикселях или 0
   */
  protected getContainerWidth(): number {
    const tableElement = this.element.value

    if (!isDomRuntime() || !tableElement?.isConnected) {
      return 0
    }

    return Math.round((tableElement.parentElement ?? tableElement).clientWidth)
  }

  /**
   * Resolves the estimated row height in pixels from `props.defaultHeight` or calibrated measurement.
   *
   * Определяет оценочную высоту строки в пикселях из `props.defaultHeight` или калиброванного измерения.
   * @returns estimated positive row height in pixels / положительная оценочная высота строки в пикселях
   */
  protected getDefaultHeight(): number {
    if (this.hasCalibratedDefault || this.hasMeasuredRows) {
      return this.defaultRowHeight
    }

    return TableVirtual.parsePixelHeight(this.props.defaultHeight)
      ?? TableVirtual.DEFAULT_ROW_HEIGHT
  }

  /**
   * Resolves the initial row count rendered during SSR and before first DOM measurement.
   *
   * Возвращает начальное количество строк для SSR и первого рендера до замера DOM.
   * @returns positive integer initial row count / положительное целое начальное количество строк
   */
  protected getInitialCount(): number {
    const value = this.props.virtualInitialCount

    if (typeof value === 'number' && Number.isFinite(value) && value >= 1) {
      return Math.floor(value)
    }

    return TableVirtual.INITIAL_COUNT
  }

  /**
   * Resolves the minimum number of mounted rows after real heights are measured.
   *
   * Возвращает минимальное число смонтированных строк после измерения реальных высот.
   * @returns positive integer minimum mounted row count / положительное целое минимальное количество строк
   */
  protected getMinMountedCount(): number {
    const value = this.props.virtualMinCount

    if (typeof value === 'number' && Number.isFinite(value) && value >= 1) {
      return Math.floor(value)
    }

    return TableVirtual.MIN_MOUNTED_COUNT
  }

  /**
   * Computes the top viewport coordinate below any pinned sticky header and sticky top rows.
   *
   * Вычисляет верхнюю координату видимой области под закреплённой шапкой и липкими верхними строками.
   * @param visibleTop raw top boundary of the scroll viewport / исходная верхняя граница области прокрутки
   * @param visibleBottom bottom boundary of the scroll viewport / нижняя граница области прокрутки
   * @returns unoccluded top viewport coordinate / неперекрытая верхняя координата видимой области
   */
  protected getOccludedTop(
    visibleTop: number,
    visibleBottom: number
  ): number {
    const itemsContainer = this.itemsElement.value

    if (!isDomRuntime() || !itemsContainer?.isConnected) {
      return visibleTop
    }

    let occludedTop = visibleTop

    if (this.props.headerTop) {
      const headerSection = itemsContainer.previousElementSibling

      if (headerSection) {
        const headerRect = headerSection.getBoundingClientRect()

        if (
          headerRect.top <= occludedTop + 4
          && headerRect.bottom > occludedTop
          && headerRect.bottom < visibleBottom
        ) {
          occludedTop = headerRect.bottom
        }
      }
    }

    const stickyLookup = this.stickyIndexSet.value

    if (stickyLookup.size > 0) {
      const children = itemsContainer.children

      for (let childIndex = 0; childIndex < children.length; childIndex++) {
        const rowElement = children[childIndex] as HTMLElement
        const indexAttribute = rowElement.dataset.virtualIndex
        const rowIndex = indexAttribute !== undefined ? Number(indexAttribute) : -1
        const isStickyRow = rowElement.hasAttribute('data-sticky-row')
          || (Number.isInteger(rowIndex) && stickyLookup.has(rowIndex))

        if (!isStickyRow) {
          continue
        }

        const stickyRect = rowElement.getBoundingClientRect()

        if (
          stickyRect.top <= occludedTop + 4
          && stickyRect.bottom > occludedTop
          && stickyRect.bottom < visibleBottom
        ) {
          occludedTop = stickyRect.bottom
        }
      }
    }

    return occludedTop < visibleBottom - 24
      ? occludedTop
      : visibleTop
  }

  /**
   * Resolves the vertical overscan buffer in pixels above and below the viewport.
   *
   * Возвращает вертикальный буфер предзагрузки в пикселях сверху и снизу вьюпорта.
   * @returns non-negative overscan buffer in pixels / неотрицательный буфер предзагрузки в пикселях
   */
  protected getOverscanPixels(): number {
    const value = this.props.virtualOverscan

    if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
      return value
    }

    return TableVirtual.OVERSCAN_PX
  }

  /**
   * Computes the cumulative height of rows `[0 .. count - 1]` in `O(log N)` using the Fenwick tree.
   *
   * Вычисляет суммарную высоту строк `[0 .. count - 1]` за `O(log N)` по дереву Фенвика.
   * @param count number of leading rows / количество начальных строк
   * @returns cumulative height in pixels / суммарная высота в пикселях
   */
  protected getPrefixSum(count: number): number {
    let sum = 0
    let cursor = Math.min(Math.max(0, count), this.rowCount)

    while (cursor > 0) {
      sum += this.fenwick[cursor] ?? 0
      cursor -= cursor & -cursor
    }

    return sum
  }

  /**
   * Computes the pixel height of the half-open row slice `[startRow .. endRowExclusive)` in `O(log N)`.
   *
   * Вычисляет высоту полуинтервала строк `[startRow .. endRowExclusive)` в пикселях за `O(log N)`.
   * @param startRow inclusive start row index / начальный индекс строки (включительно)
   * @param endRowExclusive exclusive end row index / конечный индекс строки (не включительно)
   * @returns slice height in pixels / высота диапазона в пикселях
   */
  protected getRangeHeight(
    startRow: number,
    endRowExclusive: number
  ): number {
    if (endRowExclusive <= startRow) {
      return 0
    }

    return Math.max(0, this.getPrefixSum(endRowExclusive) - this.getPrefixSum(startRow))
  }

  /**
   * Resolves the unique row key matching `TableRecordInclude.getKey`.
   *
   * Разрешает уникальный ключ строки идентично `TableRecordInclude.getKey`.
   * @param rowIndex zero-based row index / индекс строки с нуля
   * @param row row record item / данные записи строки
   * @returns resolved string key / разрешённый строковый ключ
   */
  protected getRowKey(
    rowIndex: number,
    row: unknown
  ): string {
    const recordInclude = this.tableRecord()

    if (recordInclude) {
      return recordInclude.getKey(`item-${rowIndex}`, row)
    }

    return `item-${rowIndex}`
  }

  /**
   * Discovers all vertically scrollable ancestor elements plus `window`.
   *
   * Находит все вертикально прокручиваемые элементы-предки и `window`.
   * @returns list of scroll targets / список целей прокрутки
   */
  protected getScrollContainers(): (HTMLElement | Window)[] {
    if (!isDomRuntime()) {
      return []
    }

    const containers: (HTMLElement | Window)[] = []
    let parentElement = this.element.value?.parentElement

    while (parentElement && !StickyInclude.isPage(parentElement)) {
      if (this.isScrollableContainer(parentElement)) {
        containers.push(parentElement)
      }

      parentElement = parentElement.parentElement
    }

    containers.push(window)

    return containers
  }

  /**
   * Computes the visible vertical viewport band `[visibleTop, visibleBottom]` clipped by scroll containers.
   *
   * Вычисляет видимый вертикальный диапазон вьюпорта `[visibleTop, visibleBottom]` с учётом контейнеров прокрутки.
   * @returns visible top and bottom client coordinates / верхняя и нижняя клиентские координаты видимой области
   */
  protected getVisibleBounds(): { visibleTop: number, visibleBottom: number } {
    const viewportHeight = window.visualViewport?.height
      || window.innerHeight
      || document.documentElement.clientHeight
      || 800

    let visibleTop = 0
    let visibleBottom = viewportHeight

    for (const container of this.scrollContainers) {
      if (!isWindow(container) && !StickyInclude.isPage(container)) {
        const containerRect = container.getBoundingClientRect()
        visibleTop = Math.max(visibleTop, containerRect.top)
        visibleBottom = Math.min(visibleBottom, containerRect.bottom)
      }
    }

    if (visibleBottom <= visibleTop) {
      visibleBottom = visibleTop + Math.min(viewportHeight, this.defaultRowHeight * this.getInitialCount())
    }

    return {
      visibleTop,
      visibleBottom
    }
  }

  /**
   * Initializes the height array and Fenwick tree for `count` rows in `O(N)` linear time.
   *
   * Инициализирует массив высот и дерево Фенвика для `count` строк за линейное время `O(N)`.
   * @param count number of rows / количество строк
   * @param rowHeight initial height per row in pixels / начальная высота каждой строки в пикселях
   */
  protected setAllHeights(
    count: number,
    rowHeight: number
  ): void {
    this.rowCount = count
    this.defaultRowHeight = rowHeight
    this.heights = new Float64Array(count)
    this.heights.fill(rowHeight)
    this.measuredFlags = new Uint8Array(count)
    this.fenwick = new Float64Array(count + 1)

    for (let index = 1; index <= count; index++) {
      const currentValue = (this.fenwick[index] ?? 0) + rowHeight
      this.fenwick[index] = currentValue

      const parentIndex = index + (index & -index)

      if (parentIndex <= count) {
        this.fenwick[parentIndex] = (this.fenwick[parentIndex] ?? 0) + currentValue
      }
    }
  }

  /**
   * Updates a single row's measured height in the Fenwick tree in `O(log N)`.
   *
   * Обновляет измеренную высоту одной строки в дереве Фенвика за `O(log N)`.
   * @param rowIndex zero-based row index / индекс строки с нуля
   * @param rowHeight measured height in pixels / измеренная высота в пикселях
   * @returns true if height changed materially / true, если высота существенно изменилась
   */
  protected setRowHeight(
    rowIndex: number,
    rowHeight: number
  ): boolean {
    if (
      rowIndex < 0
      || rowIndex >= this.rowCount
      || rowHeight <= 0
    ) {
      return false
    }

    const previousHeight = this.heights[rowIndex] ?? this.defaultRowHeight
    const delta = rowHeight - previousHeight

    this.measuredFlags[rowIndex] = 1

    if (Math.abs(delta) <= 0.5) {
      return false
    }

    this.heights[rowIndex] = rowHeight

    let cursor = rowIndex + 1

    while (cursor <= this.rowCount) {
      this.fenwick[cursor] = (this.fenwick[cursor] ?? 0) + delta
      cursor += cursor & -cursor
    }

    return true
  }

  /**
   * Stabilizes auto-sized `<colgroup><col>` widths on native HTML `<table>` elements during virtual scroll
   * so column boundaries never jitter horizontally.
   *
   * Стабилизирует авто-ширину `<colgroup><col>` в нативных HTML-таблицах `<table>` при виртуальном скролле,
   * исключая горизонтальное дрожание границ колонок.
   */
  protected updateColumnWidths(): void {
    const tableElement = this.element.value

    if (
      !isDomRuntime()
      || !tableElement?.isConnected
      || tableElement.tagName !== 'TABLE'
    ) {
      return
    }

    const colgroup = tableElement.querySelector<HTMLElement>(':scope > colgroup')

    if (!colgroup) {
      return
    }

    const colElements = Array.from(colgroup.children).filter(
      (child): child is HTMLElement => child.tagName === 'COL'
    )

    if (colElements.length === 0) {
      return
    }

    let referenceRow: Element | undefined
    const itemsContainer = this.itemsElement.value

    if (itemsContainer) {
      for (let childIndex = 0; childIndex < itemsContainer.children.length; childIndex++) {
        const candidateRow = itemsContainer.children[childIndex] as HTMLElement

        if (
          candidateRow.dataset.virtualIndex !== undefined
          && candidateRow.children.length === colElements.length
          && Array.from(candidateRow.children).every(
            cell => !cell.hasAttribute('colspan') && !(cell as HTMLElement).className.includes('--none')
          )
        ) {
          referenceRow = candidateRow
          break
        }
      }
    }

    if (!referenceRow) {
      return
    }

    const measuredWidths = Array.from(referenceRow.children).map(
      cell => Math.ceil(cell.getBoundingClientRect().width)
    )

    const explicitWidths = this.props.columnsWidth

    for (let columnIndex = 0; columnIndex < colElements.length; columnIndex++) {
      const colElement = colElements[columnIndex]
      const measuredWidth = measuredWidths[columnIndex] ?? 0

      if (!colElement || measuredWidth <= 0) {
        continue
      }

      const columnName = colElement.dataset.col
      const hasExplicitWidth = Boolean(
        columnName
        && explicitWidths
        && Object.hasOwn(explicitWidths, columnName)
        && explicitWidths[columnName] !== undefined
        && String(explicitWidths[columnName]).trim() !== ''
      )

      if (hasExplicitWidth) {
        continue
      }

      const previousEntry = columnName ? this.columnWidths.get(columnName) : undefined
      const previousWidth = previousEntry
        ? (Number.parseFloat(previousEntry) || 0)
        : (colElement.dataset.virtualWidth ? (Number.parseFloat(colElement.style.width) || 0) : 0)

      if (measuredWidth > previousWidth + 1) {
        const nextWidth = `${measuredWidth}px`

        if (columnName) {
          this.columnWidths.set(columnName, nextWidth)
        }

        colElement.dataset.virtualWidth = 'auto'
        colElement.style.width = nextWidth
      }
    }
  }

  /**
   * Detects container width changes across both `Table` and `TableFlex`, clearing stabilized column widths,
   * invalidating stale wrapped row heights, and preserving the visible row anchor across the reflow.
   *
   * Отслеживает изменение ширины контейнера для `Table` и `TableFlex`, сбрасывая авто-ширину колонок,
   * инвалидируя устаревшие высоты перенесённых строк и сохраняя якорь видимой строки.
   * @returns true when a width change triggered a reset and scheduled a fresh measurement frame / true, если ширина изменилась
   */
  protected updateContainerWidth(): boolean {
    const containerWidth = this.getContainerWidth()

    if (containerWidth <= 0) {
      return false
    }

    if (
      this.lastContainerWidth > 0
      && Math.abs(containerWidth - this.lastContainerWidth) > 1
    ) {
      const anchor = this.pendingAnchor ?? this.lastVisibleAnchor ?? this.captureAnchor()

      this.resetColumnWidths()
      this.lastContainerWidth = containerWidth
      this.measuredFlags.fill(0)
      this.hasCalibratedDefault = false

      if (anchor) {
        this.pendingAnchor = anchor
      }

      this.scheduleMeasure()
      return true
    }

    this.lastContainerWidth = containerWidth
    return false
  }

  /**
   * Measures all currently mounted rows inside `itemsElement` in a single read pass and updates the Fenwick tree.
   *
   * Измеряет все смонтированные строки внутри `itemsElement` за один проход чтения и обновляет дерево Фенвика.
   */
  protected updateMeasuredHeights(): void {
    const itemsContainer = this.itemsElement.value

    if (!isDomRuntime() || !itemsContainer?.isConnected || this.rowCount <= 0) {
      return
    }

    const measurements: Array<[number, number]> = []
    const children = itemsContainer.children

    for (let childIndex = 0; childIndex < children.length; childIndex++) {
      const rowElement = children[childIndex] as HTMLElement
      const indexAttribute = rowElement.dataset.virtualIndex

      if (indexAttribute !== undefined) {
        const rowIndex = Number(indexAttribute)
        const measuredHeight = rowElement.offsetHeight

        if (Number.isInteger(rowIndex) && measuredHeight > 0) {
          measurements.push([rowIndex, measuredHeight])
        }
      }
    }

    if (measurements.length === 0) {
      return
    }

    this.hasMeasuredRows = true
    let hasChanged = false

    if (!this.hasCalibratedDefault) {
      let totalMeasured = 0

      for (const [, height] of measurements) {
        totalMeasured += height
      }

      const calibratedHeight = Math.max(1, Math.round(totalMeasured / measurements.length))
      this.hasCalibratedDefault = true

      if (Math.abs(calibratedHeight - this.defaultRowHeight) > 0.5) {
        this.defaultRowHeight = calibratedHeight
        this.fenwick.fill(0)

        for (let rowIndex = 0; rowIndex < this.rowCount; rowIndex++) {
          const nextRowHeight = this.measuredFlags[rowIndex]
            ? (this.heights[rowIndex] ?? calibratedHeight)
            : calibratedHeight
          this.heights[rowIndex] = nextRowHeight

          const treeIndex = rowIndex + 1
          const currentValue = (this.fenwick[treeIndex] ?? 0) + nextRowHeight
          this.fenwick[treeIndex] = currentValue

          const parentIndex = treeIndex + (treeIndex & -treeIndex)

          if (parentIndex <= this.rowCount) {
            this.fenwick[parentIndex] = (this.fenwick[parentIndex] ?? 0) + currentValue
          }
        }

        hasChanged = true
      }
    }

    for (const [rowIndex, measuredHeight] of measurements) {
      if (this.setRowHeight(rowIndex, measuredHeight)) {
        hasChanged = true
      }
    }

    if (hasChanged) {
      this.layoutVersion.value += 1
    }
  }

  /**
   * Clears auto-stabilized inline widths from `<colgroup><col>` elements.
   *
   * Очищает автоматически стабилизированные inline-ширины у элементов `<colgroup><col>`.
   */
  protected resetColumnWidths(): void {
    this.lastContainerWidth = 0
    this.columnWidths.clear()
    const tableElement = this.element.value

    if (!isDomRuntime() || !tableElement || tableElement.tagName !== 'TABLE') {
      return
    }

    tableElement.querySelectorAll<HTMLElement>(':scope > colgroup > col[data-virtual-width]').forEach((colElement) => {
      delete colElement.dataset.virtualWidth
      colElement.style.removeProperty('width')
    })
  }

  /**
   * Clears the cached Fenwick tree so the next render rebuilds heights cleanly.
   *
   * Очищает кэшированное дерево Фенвика для чистого перестроения высот при следующем рендере.
   */
  protected resetHeights(): void {
    this.cachedList = undefined
    this.rowCount = 0
    this.heights = new Float64Array(0)
    this.measuredFlags = new Uint8Array(0)
    this.fenwick = new Float64Array(0)
  }

  /**
   * Synchronizes scroll/resize listeners with the current active state and DOM elements.
   *
   * Синхронизирует слушатели прокрутки и ресайза с текущим состоянием активности и DOM-элементами.
   */
  protected resetTracking(): void {
    this.stopTracking()

    if (
      isDomRuntime()
      && this.isActive()
      && this.element.value?.isConnected
      && this.itemsElement.value?.isConnected
    ) {
      this.startTracking()
      this.updateWindow()
      this.scheduleMeasure()
    } else if (!this.isActive()) {
      this.lastVisibleAnchor = undefined
      this.pendingAnchor = undefined
      this.resetColumnWidths()
      this.windowStart.value = 0
      this.windowEnd.value = this.getInitialCount() - 1
    }
  }

  /**
   * Captures the viewport client `top` of the first visible non-sticky data row for scroll drift restoration.
   *
   * Снимает клиентскую координату `top` первой видимой не-липкой строки данных для восстановления позиции скролла.
   * @param boundTop optional precomputed visible top bound / необязательная верхняя граница видимой области
   * @param boundBottom optional precomputed visible bottom bound / необязательная нижняя граница видимой области
   * @returns captured row anchor or undefined / снимок якоря строки или undefined
   */
  protected captureAnchor(
    boundTop?: number,
    boundBottom?: number
  ): TableVirtualAnchor | undefined {
    const itemsContainer = this.itemsElement.value

    if (!isDomRuntime() || !itemsContainer?.isConnected) {
      return undefined
    }

    const bounds = boundTop !== undefined && boundBottom !== undefined
      ? { visibleTop: boundTop, visibleBottom: boundBottom }
      : this.getVisibleBounds()
    const occludedTop = this.getOccludedTop(bounds.visibleTop, bounds.visibleBottom)
    const stickyLookup = this.stickyIndexSet.value
    const hasSticky = stickyLookup.size > 0
    const children = itemsContainer.children
    let fallbackAnchor: TableVirtualAnchor | undefined

    for (let childIndex = 0; childIndex < children.length; childIndex++) {
      const rowElement = children[childIndex] as HTMLElement
      const indexAttribute = rowElement.dataset.virtualIndex

      if (indexAttribute === undefined || rowElement.hasAttribute('data-sticky-row')) {
        continue
      }

      const rowIndex = Number(indexAttribute)

      if (!Number.isInteger(rowIndex) || (hasSticky && stickyLookup.has(rowIndex))) {
        continue
      }

      const rowRect = rowElement.getBoundingClientRect()

      if (!fallbackAnchor && rowRect.bottom > bounds.visibleTop + 4 && rowRect.top < bounds.visibleBottom) {
        fallbackAnchor = {
          occludedTop: bounds.visibleTop,
          rowIndex,
          top: rowRect.top
        }
      }

      if (rowRect.bottom > occludedTop + 4 && rowRect.top < bounds.visibleBottom) {
        return {
          occludedTop,
          rowIndex,
          top: rowRect.top
        }
      }
    }

    return fallbackAnchor
  }

  /**
   * Ensures the Fenwick tree matches the current `list` reference and length without mutating Vue refs.
   *
   * Гарантирует соответствие дерева Фенвика текущему списку `list` и его длине без мутации Vue-рефов.
   * @param list active paginated list / активный пагинированный список
   */
  protected ensureHeights(list: readonly unknown[]): void {
    if (
      this.cachedList !== list
      || this.rowCount !== list.length
    ) {
      this.cachedList = list
      this.setAllHeights(list.length, this.getDefaultHeight())
    }
  }

  /**
   * Finds the zero-based row index containing `targetOffset` pixels in `O(log N)` via Fenwick binary lifting.
   *
   * Находит индекс строки (с нуля), содержащей смещение `targetOffset` пикселей, за `O(log N)` двоичным подъёмом по дереву Фенвика.
   * @param targetOffset vertical pixel offset from top of items container / вертикальное смещение в пикселях от верха контейнера строк
   * @returns zero-based row index / индекс строки с нуля
   */
  protected findIndexByOffset(targetOffset: number): number {
    if (this.rowCount <= 0 || targetOffset <= 0) {
      return 0
    }

    let index = 0
    let accumulated = 0
    let bitMask = 1

    while (bitMask <= this.rowCount) {
      bitMask <<= 1
    }

    bitMask >>= 1

    while (bitMask > 0) {
      const candidate = index + bitMask

      if (candidate <= this.rowCount) {
        const candidateSum = accumulated + (this.fenwick[candidate] ?? 0)

        if (candidateSum <= targetOffset) {
          index = candidate
          accumulated = candidateSum
        }
      }

      bitMask >>= 1
    }

    return Math.min(index, this.rowCount - 1)
  }

  /**
   * Batched animation-frame callback running container width checks and DOM measurements before window updates.
   *
   * Пакетный обработчик кадра анимации, проверяющий ресайз ширины и измерения DOM перед обновлением окна.
   */
  protected readonly flush = (): void => {
    const shouldMeasure = this.needsMeasure
    const shouldUpdateWindow = this.needsWindowUpdate

    this.needsMeasure = false
    this.needsWindowUpdate = false

    if (shouldMeasure) {
      if (this.updateContainerWidth()) {
        return
      }

      const previousVersion = this.layoutVersion.value
      this.updateMeasuredHeights()
      this.updateColumnWidths()

      if (this.pendingAnchor) {
        if (this.layoutVersion.value !== previousVersion) {
          return
        }

        const anchor = this.pendingAnchor
        this.pendingAnchor = undefined
        this.restoreAnchor(anchor)
      }
    }

    if (shouldUpdateWindow || shouldMeasure) {
      this.updateWindow()
    }
  }

  /**
   * Restores the active scroll container offset when newly mounted variable-height rows above the viewport
   * shifted the visible anchor row (for example in Safari / WebKit where CSS `overflow-anchor` is absent).
   *
   * Компенсирует смещение активного контейнера прокрутки, если новые строки разной высоты выше вьюпорта
   * сдвинули видимую якорную строку (например, в Safari / WebKit, где отсутствует CSS `overflow-anchor`).
   * @param anchor previously captured row anchor / сохранённый снимок якоря видимой строки
   */
  protected restoreAnchor(anchor: TableVirtualAnchor): void {
    const itemsContainer = this.itemsElement.value

    if (!isDomRuntime() || !itemsContainer?.isConnected) {
      return
    }

    const targetIndex = String(anchor.rowIndex)
    const children = itemsContainer.children
    let anchorElement: HTMLElement | undefined

    for (let childIndex = 0; childIndex < children.length; childIndex++) {
      const candidate = children[childIndex] as HTMLElement

      if (candidate.dataset.virtualIndex === targetIndex) {
        anchorElement = candidate
        break
      }
    }

    if (!anchorElement) {
      return
    }

    let targetTop = anchor.top

    if (anchor.occludedTop !== undefined) {
      const bounds = this.getVisibleBounds()
      const currentOccludedTop = this.getOccludedTop(bounds.visibleTop, bounds.visibleBottom)
      targetTop = currentOccludedTop + (anchor.top - anchor.occludedTop)
    }

    const drift = anchorElement.getBoundingClientRect().top - targetTop

    if (Number.isFinite(drift) && Math.abs(drift) >= 1) {
      const scroller = this.getActiveScroller()

      if (isWindow(scroller)) {
        window.scrollBy(0, drift)
      } else {
        scroller.scrollTop += drift
      }
    }

    this.lastVisibleAnchor = this.captureAnchor()
  }

  /**
   * Schedules a coalesced viewport window recalculation on the next animation frame.
   *
   * Планирует объединённый пересчёт видимого окна на следующем кадре анимации.
   */
  protected readonly schedule = (): void => {
    this.needsWindowUpdate = true
    this.startFrame(this.flush)
  }

  /**
   * Schedules a coalesced row height and column width measurement on the next animation frame.
   *
   * Планирует объединённое измерение высот строк и ширин колонок на следующем кадре анимации.
   */
  protected readonly scheduleMeasure = (): void => {
    this.needsMeasure = true
    this.startFrame(this.flush)
  }

  /**
   * Attaches passive scroll and resize listeners to all vertical scroll containers, window, and mobile visualViewport.
   *
   * Подключает пассивные слушатели прокрутки и изменения размеров ко всем вертикальным контейнерам, window и мобильному visualViewport.
   */
  protected startTracking(): void {
    if (!isDomRuntime() || this.trackingActive) {
      return
    }

    this.trackingActive = true
    this.scrollContainers = this.getScrollContainers()

    for (const container of this.scrollContainers) {
      const scrollEvent = new EventItem(
        container,
        'scroll',
        this.schedule,
        { passive: true }
      )
      scrollEvent.start()
      this.eventScroll.push(scrollEvent)
    }

    this.eventResizeWindow = new EventItem(
      window,
      'resize',
      this.scheduleMeasure,
      { passive: true }
    ).start()

    if (this.element.value) {
      this.eventResizeElement = new EventItem(
        this.element.value,
        'resize',
        this.scheduleMeasure
      ).start()

      const containerElement = this.element.value.parentElement

      if (containerElement && containerElement !== this.element.value) {
        this.eventResizeContainer = new EventItem(
          containerElement,
          'resize',
          this.scheduleMeasure
        ).start()
      }
    }

    const viewport = window.visualViewport

    if (viewport) {
      const listener = (): void => this.scheduleMeasure()
      viewport.addEventListener('resize', listener, { passive: true })
      this.visualViewportCleanup = () => {
        viewport.removeEventListener('resize', listener)
      }
    }
  }

  /**
   * Stops all active scroll and resize listeners and cancels pending animation frames.
   *
   * Останавливает все активные слушатели прокрутки и ресайза и отменяет ожидающие кадры анимации.
   */
  protected stopTracking(): void {
    this.stopFrame()
    this.needsMeasure = false
    this.needsWindowUpdate = false

    for (const scrollEvent of this.eventScroll) {
      scrollEvent.stop()
    }

    this.eventScroll = []
    this.scrollContainers = []

    this.eventResizeWindow?.stop()
    this.eventResizeWindow = undefined

    this.eventResizeContainer?.stop()
    this.eventResizeContainer = undefined

    this.eventResizeElement?.stop()
    this.eventResizeElement = undefined

    this.visualViewportCleanup?.()
    this.visualViewportCleanup = undefined

    this.trackingActive = false
  }
}
