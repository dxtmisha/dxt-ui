import { type Ref, watch } from 'vue'
import {
  DesignLifecycleAbstract,
  executeFunction,
  isDomRuntime
} from '@dxtmisha/functional'

import type { PaginationInclude } from '../../classes/PaginationInclude'

import type { TableVirtualBlocks } from './TableVirtualBlocks'
import type { TableVirtualColumns } from './TableVirtualColumns'
import { TableVirtualHeights } from './TableVirtualHeights'
import type { TableVirtualScrollAnchor } from './TableVirtualScrollAnchor'
import type { TableVirtualViewport } from './TableVirtualViewport'
import { TableVirtualWindow } from './TableVirtualWindow'

import type { TableVirtualBlock } from './basicTypes'
import type { TableProps } from './props'

/**
 * Coordinates lifecycle, reactive watchers, and animation-frame flush orchestration for Table and TableFlex
 * virtualization, delegating block assembly, column width stabilization, height indexing, scroll anchoring,
 * sticky row tracking, viewport listeners, and window bounds to dedicated DI-injected helper classes.
 *
 * Координирует жизненный цикл, реактивные наблюдатели и обработку кадра анимации для виртуализации
 * Table и TableFlex, делегируя сборку блоков, стабилизацию ширин колонок, индексацию высот, якорение
 * прокрутки, учёт липких строк, слушатели вьюпорта и границы окна отдельным DI-классам.
 */
export class TableVirtual extends DesignLifecycleAbstract {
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
   * Constructor for TableVirtual.
   *
   * Конструктор для TableVirtual.
   * @param props input table properties / входные свойства таблицы
   * @param element table root element reference / ссылка на элемент таблицы
   * @param pagination lazy getter for PaginationInclude helper / ленивый геттер помощника пагинации PaginationInclude
   * @param virtualBlocks lazy getter for TableVirtualBlocks helper / ленивый геттер помощника блоков рендеринга TableVirtualBlocks
   * @param virtualColumns lazy getter for TableVirtualColumns helper / ленивый геттер помощника ширин колонок TableVirtualColumns
   * @param virtualHeights lazy getter for TableVirtualHeights helper / ленивый геттер помощника высот строк TableVirtualHeights
   * @param virtualScrollAnchor lazy getter for TableVirtualScrollAnchor helper / ленивый геттер помощника якоря прокрутки TableVirtualScrollAnchor
   * @param virtualViewport lazy getter for TableVirtualViewport helper / ленивый геттер помощника вьюпорта TableVirtualViewport
   * @param virtualWindow lazy getter for TableVirtualWindow helper / ленивый геттер помощника окна TableVirtualWindow
   * @param itemsElement items section container element reference / ссылка на контейнер секции строк
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly pagination: () => PaginationInclude | undefined,
    protected readonly virtualBlocks: () => TableVirtualBlocks | undefined,
    protected readonly virtualColumns: () => TableVirtualColumns | undefined,
    protected readonly virtualHeights: () => TableVirtualHeights | undefined,
    protected readonly virtualScrollAnchor: () => TableVirtualScrollAnchor | undefined,
    protected readonly virtualViewport: () => TableVirtualViewport | undefined,
    protected readonly virtualWindow: () => TableVirtualWindow | undefined,
    protected readonly itemsElement: Ref<HTMLElement | undefined>
  ) {
    super()
  }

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
    if (!this.isActive(list.length)) {
      return undefined
    }

    return this.virtualBlocks()?.build(list, columns)
  }

  /**
   * Returns the fallback viewport height in pixels derived from estimated row height and initial window size.
   *
   * Возвращает резервную высоту вьюпорта в пикселях на основе оценочной высоты строки и начального размера окна.
   * @returns fallback viewport height in pixels / резервная высота вьюпорта в пикселях
   */
  getFallbackViewportHeight(): number {
    const defaultHeight = this.virtualHeights()?.getDefaultHeight()
      ?? TableVirtualHeights.DEFAULT_ROW_HEIGHT
    const initialCount = this.virtualWindow()?.getInitialCount()
      ?? TableVirtualWindow.INITIAL_COUNT

    return defaultHeight * initialCount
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

    this.virtualHeights()?.updateMeasured()
    this.updateColumns()
    this.updateWindow()
  }

  /**
   * Delegates visible window recalculation to TableVirtualWindow.
   *
   * Делегирует пересчёт видимого окна классу TableVirtualWindow.
   */
  updateWindow(): void {
    this.virtualWindow()?.update(this.isActive())
  }

  /**
   * Resets cached heights, stabilized column widths, anchor, window bounds, and scroll listeners.
   *
   * Сбрасывает кэшированные высоты, стабилизированную ширину колонок, якорь, границы окна и слушатели прокрутки.
   */
  reset(): void {
    const viewport = this.virtualViewport()
    viewport?.stopTracking()
    viewport?.resetContainerWidth()
    this.virtualColumns()?.reset()
    this.virtualScrollAnchor()?.reset()
    this.virtualHeights()?.reset(true)
    this.virtualWindow()?.reset()
  }

  /**
   * Executes batched animation-frame measurements and window updates triggered by TableVirtualViewport.
   *
   * Выполняет пакетные измерения и обновление окна на кадре анимации по вызову TableVirtualViewport.
   * @param shouldMeasure whether DOM row and column measurements were requested / были ли запрошены измерения DOM строк и колонок
   * @param shouldUpdateWindow whether window recalculation was requested / был ли запрошен пересчёт видимого окна
   */
  onFlush(
    shouldMeasure: boolean,
    shouldUpdateWindow: boolean
  ): void {
    if (shouldMeasure) {
      if (this.updateContainerWidth()) {
        return
      }

      const hasHeightsChanged = this.virtualHeights()?.updateMeasured() ?? false

      this.updateColumns()

      const scrollAnchor = this.virtualScrollAnchor()

      if (scrollAnchor?.hasPending()) {
        if (hasHeightsChanged) {
          return
        }

        scrollAnchor.restorePending()
      }
    }

    if (shouldUpdateWindow || shouldMeasure) {
      this.updateWindow()
    }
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
            if (!this.virtualHeights()?.isMeasured()) {
              this.virtualWindow()?.syncInitialEnd()
            }

            this.updateWindow()
            this.virtualViewport()?.scheduleMeasure()
          }
        },
        { flush: 'post' }
      ),
      watch(
        () => this.pagination()?.list,
        () => this.resetForDataChange(false),
        { flush: 'post' }
      ),
      watch(
        () => this.props.defaultHeight,
        () => this.resetForDataChange(true),
        { flush: 'post' }
      ),
      watch(
        [
          () => this.props.columns,
          () => this.props.columnsWidth
        ],
        () => {
          const scrollAnchor = this.virtualScrollAnchor()
          const anchor = this.isActive()
            ? scrollAnchor?.getPendingOrLast()
            : undefined

          this.virtualViewport()?.resetContainerWidth()
          this.virtualColumns()?.reset()
          this.virtualHeights()?.invalidateMeasurements()

          if (this.isActive()) {
            if (anchor) {
              scrollAnchor?.setPending(anchor)
            }

            this.virtualViewport()?.scheduleMeasure()
          }
        },
        { flush: 'post' }
      ),
      watch(
        [
          () => this.virtualWindow()?.start.value ?? 0,
          () => this.virtualWindow()?.end.value ?? 0,
          () => this.virtualHeights()?.layoutVersion.value ?? 0
        ],
        () => {
          const scrollAnchor = this.virtualScrollAnchor()

          if (!this.isActive()) {
            scrollAnchor?.resetPending()
            return
          }

          scrollAnchor?.restorePending()
          this.virtualViewport()?.scheduleMeasure()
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
    const viewport = this.virtualViewport()
    viewport?.stopTracking()
    viewport?.resetContainerWidth()
    this.virtualScrollAnchor()?.reset()
    this.virtualColumns()?.reset()
  }

  /**
   * Stabilizes column widths and keeps the visible row in place when a wider column reflows the rows.
   * A pending anchor already covers the shift and is restored by its own path.
   *
   * Стабилизирует ширины колонок и удерживает видимую строку на месте, когда расширенная колонка переносит строки.
   * Ожидающий якорь уже учитывает этот сдвиг и восстанавливается своим путём.
   */
  protected updateColumns(): void {
    const virtualColumns = this.virtualColumns()

    // `TableFlex` has no columns to stabilize, so there is nothing to compensate
    // У `TableFlex` нет колонок для стабилизации, поэтому компенсировать нечего
    if (!virtualColumns) {
      return
    }

    const scrollAnchor = this.virtualScrollAnchor()
    const anchor = scrollAnchor?.hasPending() ? undefined : scrollAnchor?.capture()

    if (virtualColumns.update() && anchor) {
      scrollAnchor?.restore(anchor)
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
    const viewport = this.virtualViewport()

    if (!viewport?.hasContainerWidthChanged()) {
      return false
    }

    const scrollAnchor = this.virtualScrollAnchor()
    const anchor = scrollAnchor?.getPendingOrLast()

    this.virtualColumns()?.reset()
    this.virtualHeights()?.invalidateMeasurements()

    if (anchor) {
      scrollAnchor?.setPending(anchor)
    }

    viewport.scheduleMeasure()

    return true
  }

  /**
   * Resets anchor and height index after data list replacement or default height change.
   *
   * Сбрасывает якорь и индекс высот после замены списка данных или изменения высоты по умолчанию.
   * @param resetCalibration whether to discard calibrated row height / сбрасывать ли калиброванную высоту строки
   */
  protected resetForDataChange(resetCalibration: boolean): void {
    this.virtualScrollAnchor()?.reset()
    this.virtualHeights()?.reset(resetCalibration)

    if (this.isActive()) {
      this.updateWindow()
      this.virtualViewport()?.scheduleMeasure()
    }
  }

  /**
   * Synchronizes scroll/resize listeners with the current active state and DOM elements.
   *
   * Синхронизирует слушатели прокрутки и ресайза с текущим состоянием активности и DOM-элементами.
   */
  protected resetTracking(): void {
    const viewport = this.virtualViewport()
    viewport?.stopTracking()

    if (
      isDomRuntime()
      && this.isActive()
      && this.element.value?.isConnected
      && this.itemsElement.value?.isConnected
    ) {
      viewport?.startTracking()
      this.updateWindow()
      viewport?.scheduleMeasure()
    } else if (!this.isActive()) {
      viewport?.resetContainerWidth()
      this.virtualScrollAnchor()?.reset()
      this.virtualColumns()?.reset()
      this.virtualWindow()?.reset()
    }
  }
}
