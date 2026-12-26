import { type Ref, shallowRef } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional'

import type { PaginationInclude } from '../../classes/PaginationInclude'

import type { TableVirtualGroups } from './TableVirtualGroups'
import type { TableVirtualHeights } from './TableVirtualHeights'
import type { TableVirtualScrollAnchor } from './TableVirtualScrollAnchor'
import type { TableVirtualViewport } from './TableVirtualViewport'

import type { TableProps } from './props'

/**
 * Owns the active virtual scroll row window (`start`, `end`), configuration normalization
 * (chunk size, initial count, minimum mounted count, overscan buffer), and quantized
 * window recalculation with upward scroll anchor capture.
 *
 * Управляет активным окном строк виртуальной прокрутки (`start`, `end`), нормализацией конфигурации
 * (шаг квантования, начальное и минимальное число строк, буфер предзагрузки) и квантованным
 * пересчётом окна с захватом якоря при прокрутке вверх.
 */
export class TableVirtualWindow {
  /** Row step quantization to avoid re-rendering on tiny scroll deltas / Шаг квантования строк для исключения перерисовки при малых сдвигах скролла */
  static readonly CHUNK_SIZE = 6

  /** Initial rendered row window before real DOM heights are measured / Начальное окно рендеринга строк до измерения реальных высот в DOM */
  static readonly INITIAL_COUNT = 40

  /** Minimum rendered row window once variable row heights are measured / Минимальное окно строк после измерения реальных высот */
  static readonly MIN_MOUNTED_COUNT = 12

  /** Vertical overscan buffer in pixels above and below viewport / Вертикальный буфер предзагрузки в пикселях сверху и снизу вьюпорта */
  static readonly OVERSCAN_PX = 640

  /** Inclusive end index of the active rendered row window / Конечный индекс (включительно) активного окна рендеринга строк */
  readonly end = shallowRef<number>(TableVirtualWindow.INITIAL_COUNT - 1)

  /** Inclusive start index of the active rendered row window / Начальный индекс (включительно) активного окна рендеринга строк */
  readonly start = shallowRef<number>(0)

  /**
   * Constructor for TableVirtualWindow.
   *
   * Конструктор для TableVirtualWindow.
   * @param props table properties / свойства таблицы
   * @param pagination lazy getter for PaginationInclude helper / ленивый геттер помощника пагинации PaginationInclude
   * @param virtualGroups lazy getter for TableVirtualGroups helper / ленивый геттер помощника групп строк TableVirtualGroups
   * @param virtualHeights lazy getter for TableVirtualHeights helper / ленивый геттер помощника высот строк TableVirtualHeights
   * @param virtualScrollAnchor lazy getter for TableVirtualScrollAnchor helper / ленивый геттер помощника якоря прокрутки TableVirtualScrollAnchor
   * @param virtualViewport lazy getter for TableVirtualViewport helper / ленивый геттер помощника вьюпорта TableVirtualViewport
   * @param itemsElement items section container element reference / ссылка на контейнер секции строк
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly pagination: () => PaginationInclude | undefined,
    protected readonly virtualGroups: () => TableVirtualGroups | undefined,
    protected readonly virtualHeights: () => TableVirtualHeights | undefined,
    protected readonly virtualScrollAnchor: () => TableVirtualScrollAnchor | undefined,
    protected readonly virtualViewport: () => TableVirtualViewport | undefined,
    protected readonly itemsElement: Ref<HTMLElement | undefined>
  ) {
    this.end.value = this.getInitialCount() - 1
  }

  /**
   * Clamps the active `[start, end]` row window to list bounds and minimum window size,
   * then widens it to whole `rowspan` groups.
   *
   * Ограничивает активное окно строк `[start, end]` границами списка и минимальным размером окна,
   * затем расширяет его до целых групп `rowspan`.
   * @param totalCount total row count in the paginated list / общее количество строк в пагинированном списке
   * @param isMeasured whether real DOM row heights have been measured while tracking / измерены ли реальные высоты строк в DOM при активном отслеживании
   * @returns clamped inclusive start and end indices / ограниченные включительные индексы начала и конца
   */
  getBounds(
    totalCount: number,
    isMeasured: boolean
  ): { start: number, end: number } {
    const rawStart = this.start.value
    const rawEnd = this.end.value
    const minCount = isMeasured
      ? this.getMinMountedCount()
      : this.getInitialCount()
    const minSpan = Math.min(minCount - 1, totalCount - 1)
    const end = isMeasured
      ? Math.min(Math.max(rawEnd, minSpan), totalCount - 1)
      : Math.min(Math.max(rawStart + minSpan, minSpan), totalCount - 1)
    const start = Math.max(0, Math.min(rawStart, end - minSpan))

    return this.getGroupBounds(start, end)
  }

  /**
   * Resolves the row step quantization size for virtual scroll window updates.
   *
   * Возвращает шаг квантования строк при обновлении окна виртуализации.
   * @returns positive integer chunk size / положительный целый шаг квантования
   */
  getChunkSize(): number {
    const value = this.props.virtualChunkSize

    if (typeof value === 'number' && Number.isFinite(value) && value >= 1) {
      return Math.floor(value)
    }

    return TableVirtualWindow.CHUNK_SIZE
  }

  /**
   * Resolves the initial row count rendered during SSR and before first DOM measurement.
   *
   * Возвращает начальное количество строк для SSR и первого рендера до замера DOM.
   * @returns positive integer initial row count / положительное целое начальное количество строк
   */
  getInitialCount(): number {
    const value = this.props.virtualInitialCount

    if (typeof value === 'number' && Number.isFinite(value) && value >= 1) {
      return Math.floor(value)
    }

    return TableVirtualWindow.INITIAL_COUNT
  }

  /**
   * Resolves the minimum number of mounted rows after real heights are measured.
   *
   * Возвращает минимальное число смонтированных строк после измерения реальных высот.
   * @returns positive integer minimum mounted row count / положительное целое минимальное количество строк
   */
  getMinMountedCount(): number {
    const value = this.props.virtualMinCount

    if (typeof value === 'number' && Number.isFinite(value) && value >= 1) {
      return Math.floor(value)
    }

    return TableVirtualWindow.MIN_MOUNTED_COUNT
  }

  /**
   * Resolves the vertical overscan buffer in pixels above and below the viewport.
   *
   * Возвращает вертикальный буфер предзагрузки в пикселях сверху и снизу вьюпорта.
   * @returns non-negative overscan buffer in pixels / неотрицательный буфер предзагрузки в пикселях
   */
  getOverscanPixels(): number {
    const value = this.props.virtualOverscan

    if (typeof value === 'number' && Number.isFinite(value) && value >= 0) {
      return value
    }

    return TableVirtualWindow.OVERSCAN_PX
  }

  /**
   * Recalculates `[start, end]` from the current intersection of all scroll containers.
   * Captures a visible row anchor when revealing unmeasured rows above the viewport so engines without
   * CSS `overflow-anchor` (Safari / WebKit) stay visually locked without scroll jumps.
   *
   * Пересчитывает `[start, end]` по текущему пересечению всех контейнеров прокрутки.
   * Сохраняет якорь видимой строки при подгрузке неизмеренных строк сверху, чтобы движки без
   * CSS `overflow-anchor` (Safari / WebKit) удерживали экран без скачков прокрутки.
   * @param isActive whether virtualization is active for the current list / активна ли виртуализация для текущего списка
   */
  update(isActive: boolean): void {
    const list = this.pagination()?.list ?? []
    const totalCount = list.length

    if (!isActive || totalCount === 0) {
      const initialEnd = this.getInitialCount() - 1

      if (this.start.value !== 0 || this.end.value !== initialEnd) {
        this.start.value = 0
        this.end.value = initialEnd
      }
      return
    }

    const heights = this.virtualHeights()

    if (!heights) {
      return
    }

    heights.ensure(list)

    const itemsContainer = this.itemsElement.value
    const viewport = this.virtualViewport()

    if (!isDomRuntime() || !itemsContainer?.isConnected || !viewport) {
      return
    }

    const { visibleTop, visibleBottom } = viewport.getVisibleBounds()
    const itemsRect = itemsContainer.getBoundingClientRect()
    const relativeTop = visibleTop - itemsRect.top
    const relativeBottom = visibleBottom - itemsRect.top

    const overscan = this.getOverscanPixels()
    const rangeStartPx = Math.max(0, relativeTop - overscan)
    const rangeEndPx = Math.max(rangeStartPx, relativeBottom + overscan)

    const minCount = heights.isMeasured()
      ? this.getMinMountedCount()
      : this.getInitialCount()
    const rawStart = heights.findIndexByOffset(rangeStartPx)
    const rawEnd = Math.max(
      rawStart + Math.min(minCount - 1, totalCount - 1 - rawStart),
      heights.findIndexByOffset(rangeEndPx)
    )

    const chunkSize = this.getChunkSize()
    const quantizedStart = Math.floor(rawStart / chunkSize) * chunkSize
    const quantizedEnd = Math.min(
      totalCount - 1,
      Math.ceil((rawEnd + 1) / chunkSize) * chunkSize - 1
    )

    const minSpan = Math.min(minCount - 1, totalCount - 1)
    const clampedEnd = Math.min(totalCount - 1, Math.max(quantizedEnd, quantizedStart + minSpan))
    const clampedStart = Math.max(0, Math.min(quantizedStart, clampedEnd - minSpan))
    const { start: nextStart, end: nextEnd } = this.getGroupBounds(clampedStart, clampedEnd)

    const previousStart = this.start.value
    const scrollAnchor = this.virtualScrollAnchor()

    if (
      nextStart !== previousStart
      || nextEnd !== this.end.value
    ) {
      if (
        nextStart < previousStart
        && heights.isUnmeasuredInRange(nextStart, previousStart)
        && scrollAnchor
      ) {
        scrollAnchor.setPending(scrollAnchor.capture(visibleTop, visibleBottom))
      }

      this.start.value = nextStart
      this.end.value = nextEnd
    }

    scrollAnchor?.updateLastVisible(visibleTop, visibleBottom)
  }

  /**
   * Resets the rendered window back to the initial unmeasured range.
   *
   * Сбрасывает окно рендеринга к начальному неизмеренному диапазону.
   */
  reset(): void {
    this.start.value = 0
    this.end.value = this.getInitialCount() - 1
  }

  /**
   * Synchronizes `end` with the resolved initial row count.
   *
   * Синхронизирует `end` с вычисленным начальным количеством строк.
   */
  syncInitialEnd(): void {
    this.end.value = this.getInitialCount() - 1
  }

  /**
   * Widens the row window so that it never starts or ends inside a `rowspan` group.
   *
   * Расширяет окно строк так, чтобы оно не начиналось и не заканчивалось внутри группы `rowspan`.
   * @param start inclusive start index / включительный индекс начала
   * @param end inclusive end index / включительный индекс конца
   * @returns inclusive start and end indices of whole groups / включительные индексы начала и конца целых групп
   */
  protected getGroupBounds(
    start: number,
    end: number
  ): { start: number, end: number } {
    const virtualGroups = this.virtualGroups()

    return {
      start: virtualGroups?.getStart(start) ?? start,
      end: virtualGroups?.getEnd(end) ?? end
    }
  }
}
