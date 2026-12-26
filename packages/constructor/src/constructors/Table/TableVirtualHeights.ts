import { shallowRef, type Ref } from 'vue'
import { isDomRuntime, isString } from '@dxtmisha/functional'

import type { TableProps } from './props'

/**
 * Manages the O(log N) Fenwick tree of estimated and measured row heights for table virtualization.
 * Handles pixel height parsing, DOM measurement passes, default row height calibration, and invalidation.
 *
 * Управляет деревом Фенвика O(log N) оценочных и измеренных высот строк для виртуализации таблиц.
 * Обрабатывает парсинг высоты в пикселях, проходы измерения DOM, калибровку высоты по умолчанию и инвалидацию.
 */
export class TableVirtualHeights {
  /** Fallback estimated row height in pixels / Резервная оценочная высота строки в пикселях */
  static readonly DEFAULT_ROW_HEIGHT = 48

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

  /** Reactive version counter incremented when spacer heights change / Реактивный счётчик версий, увеличиваемый при изменении высот распорок */
  readonly layoutVersion = shallowRef<number>(0)

  /** Last list reference used to build the height index / Последняя ссылка на список, использованная для индекса высот */
  protected cachedList?: readonly unknown[]

  /** Active estimated height for unmeasured rows / Текущая оценочная высота для неизмеренных строк */
  protected defaultRowHeight: number = TableVirtualHeights.DEFAULT_ROW_HEIGHT

  /** 1-indexed Binary Indexed Tree (Fenwick tree) of row heights / 1-индексированное дерево Фенвика высот строк */
  protected fenwick: Float64Array = new Float64Array(0)

  /** Whether default row height has been calibrated from real DOM rows / Была ли откалибрована высота строки по реальным DOM-строкам */
  protected hasCalibratedDefault: boolean = false

  /** Whether at least one row height has been measured from the live DOM / Была ли измерена хотя бы одна реальная высота строки в DOM */
  protected hasMeasuredRows: boolean = false

  /** Per-row height cache in pixels / Построчный кэш высот в пикселях */
  protected heights: Float64Array = new Float64Array(0)

  /** Flags marking which row indices have real DOM measurements / Флаги строк с реальными DOM-измерениями */
  protected measuredFlags: Uint8Array = new Uint8Array(0)

  /** Total number of rows currently indexed in the Fenwick tree / Общее количество строк в текущем дереве Фенвика */
  protected rowCount: number = 0

  /**
   * Constructor for TableVirtualHeights.
   *
   * Конструктор для TableVirtualHeights.
   * @param props table properties / свойства таблицы
   * @param itemsElement items section container element reference / ссылка на контейнер секции строк
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly itemsElement: Ref<HTMLElement | undefined>
  ) {}

  /**
   * Checks whether at least one row height has been measured from the live DOM.
   *
   * Проверяет, была ли измерена хотя бы одна реальная высота строки в DOM.
   * @returns true if at least one row has been measured / true, если измерена хотя бы одна строка
   */
  isMeasured(): boolean {
    return this.hasMeasuredRows
  }

  /**
   * Checks whether at least one row in `[startRow .. endRowExclusive)` has not been measured in DOM yet.
   *
   * Проверяет, есть ли в полуинтервале `[startRow .. endRowExclusive)` хотя бы одна ещё не измеренная в DOM строка.
   * @param startRow inclusive start row index / начальный индекс строки (включительно)
   * @param endRowExclusive exclusive end row index / конечный индекс строки (не включительно)
   * @returns true when any row in the slice lacks a DOM height measurement / true, если есть неизмеренная строка
   */
  isUnmeasuredInRange(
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
   * Resolves the estimated row height in pixels from `props.defaultHeight` or calibrated measurement.
   *
   * Определяет оценочную высоту строки в пикселях из `props.defaultHeight` или калиброванного измерения.
   * @returns estimated positive row height in pixels / положительная оценочная высота строки в пикселях
   */
  getDefaultHeight(): number {
    if (this.hasCalibratedDefault || this.hasMeasuredRows) {
      return this.defaultRowHeight
    }

    return TableVirtualHeights.parsePixelHeight(this.props.defaultHeight)
      ?? TableVirtualHeights.DEFAULT_ROW_HEIGHT
  }

  /**
   * Computes the cumulative height of rows `[0 .. count - 1]` in `O(log N)` using the Fenwick tree.
   *
   * Вычисляет суммарную высоту строк `[0 .. count - 1]` за `O(log N)` по дереву Фенвика.
   * @param count number of leading rows / количество начальных строк
   * @returns cumulative height in pixels / суммарная высота в пикселях
   */
  getPrefixSum(count: number): number {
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
  getRangeHeight(
    startRow: number,
    endRowExclusive: number
  ): number {
    if (endRowExclusive <= startRow) {
      return 0
    }

    return Math.max(0, this.getPrefixSum(endRowExclusive) - this.getPrefixSum(startRow))
  }

  /**
   * Initializes the height array and Fenwick tree for `count` rows in `O(N)` linear time.
   *
   * Инициализирует массив высот и дерево Фенвика для `count` строк за линейное время `O(N)`.
   * @param count number of rows / количество строк
   * @param rowHeight initial height per row in pixels / начальная высота каждой строки в пикселях
   */
  setAllHeights(
    count: number,
    rowHeight: number
  ): void {
    this.rowCount = count
    this.defaultRowHeight = rowHeight
    this.heights = new Float64Array(count)
    this.heights.fill(rowHeight)
    this.measuredFlags = new Uint8Array(count)
    this.fenwick = new Float64Array(count + 1)
    this.buildTree()
  }

  /**
   * Updates a single row's measured height in the Fenwick tree in `O(log N)`.
   *
   * Обновляет измеренную высоту одной строки в дереве Фенвика за `O(log N)`.
   * @param rowIndex zero-based row index / индекс строки с нуля
   * @param rowHeight measured height in pixels / измеренная высота в пикселях
   * @returns true if height changed materially / true, если высота существенно изменилась
   */
  setRowHeight(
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
   * Measures all currently mounted rows inside `itemsElement` in a single read pass and updates the Fenwick tree.
   *
   * Измеряет все смонтированные строки внутри `itemsElement` за один проход чтения и обновляет дерево Фенвика.
   * @returns true if any row height or calibrated default height changed / true, если изменилась высота строки или калиброванная высота
   */
  updateMeasured(): boolean {
    const itemsContainer = this.itemsElement.value

    if (!isDomRuntime() || !itemsContainer?.isConnected || this.rowCount <= 0) {
      return false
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
      return false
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

        for (let rowIndex = 0; rowIndex < this.rowCount; rowIndex++) {
          if (!this.measuredFlags[rowIndex]) {
            this.heights[rowIndex] = calibratedHeight
          }
        }

        this.buildTree()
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

    return hasChanged
  }

  /**
   * Clears the cached Fenwick tree so the next render rebuilds heights cleanly.
   * Optionally resets calibrated measurement flags when `defaultHeight` changes or full reset runs.
   *
   * Очищает кэшированное дерево Фенвика для чистого перестроения высот при следующем рендере.
   * При необходимости сбрасывает флаги калибровки при изменении `defaultHeight` или полном сбросе.
   * @param resetCalibration whether to clear `hasMeasuredRows` calibration state / сбрасывать ли состояние калибровки `hasMeasuredRows`
   */
  reset(resetCalibration: boolean = false): void {
    this.cachedList = undefined
    this.rowCount = 0
    this.heights = new Float64Array(0)
    this.measuredFlags = new Uint8Array(0)
    this.fenwick = new Float64Array(0)
    this.hasCalibratedDefault = false

    if (resetCalibration) {
      this.hasMeasuredRows = false
    }
  }

  /**
   * Ensures the Fenwick tree matches the current `list` reference and length without mutating Vue refs.
   *
   * Гарантирует соответствие дерева Фенвика текущему списку `list` и его длине без мутации Vue-рефов.
   * @param list active paginated list / активный пагинированный список
   */
  ensure(list: readonly unknown[]): void {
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
  findIndexByOffset(targetOffset: number): number {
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
   * Marks all measured rows as stale so the next DOM measurement pass recalibrates row heights.
   *
   * Помечает все измеренные строки как устаревшие, чтобы следующий проход измерения перекалибровал высоты строк.
   */
  invalidateMeasurements(): void {
    this.hasCalibratedDefault = false

    if (this.rowCount > 0) {
      this.measuredFlags.fill(0)
    }
  }

  /**
   * Rebuilds the Fenwick tree from the current row heights in `O(N)` linear time.
   *
   * Перестраивает дерево Фенвика по текущим высотам строк за линейное время `O(N)`.
   */
  protected buildTree(): void {
    this.fenwick.fill(0)

    for (let index = 1; index <= this.rowCount; index++) {
      const currentValue = (this.fenwick[index] ?? 0) + (this.heights[index - 1] ?? 0)
      this.fenwick[index] = currentValue

      const parentIndex = index + (index & -index)

      if (parentIndex <= this.rowCount) {
        this.fenwick[parentIndex] = (this.fenwick[parentIndex] ?? 0) + currentValue
      }
    }
  }
}
