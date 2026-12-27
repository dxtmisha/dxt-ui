import type { Ref } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional'

import type { TableVirtualSticky } from './TableVirtualSticky'
import type { TableVirtualViewport } from './TableVirtualViewport'

import type { TableVirtualAnchor } from './basicTypes'
import type { TableProps } from './props'

/**
 * Captures and restores visible row scroll anchors during virtual scroll window expansion and resize reflows.
 * Prevents upward scroll drift on variable-height rows in engines without CSS `overflow-anchor` (Safari / WebKit),
 * accounting for pinned sticky headers and sticky top rows.
 *
 * Снимает и восстанавливает якоря прокрутки видимых строк при расширении окна виртуализации и ресайз-рефлоу.
 * Предотвращает сдвиг прокрутки вверх на строках разной высоты в движках без CSS `overflow-anchor` (Safari / WebKit),
 * учитывая закреплённую шапку и липкие верхние строки.
 */
export class TableVirtualScrollAnchor {
  /** Last settled visible non-sticky row anchor before any browser resize reflow / Последний зафиксированный якорь видимой не-липкой строки до ресайз-рефлоу браузера */
  protected lastVisibleAnchor?: TableVirtualAnchor

  /** Pending visible row anchor snapshot for post-patch scroll drift compensation / Ожидающий снимок якоря видимой строки для компенсации сдвига скролла после патча DOM */
  protected pendingAnchor?: TableVirtualAnchor

  /**
   * Constructor for TableVirtualScrollAnchor.
   *
   * Конструктор для TableVirtualScrollAnchor.
   * @param props table properties / свойства таблицы
   * @param virtualSticky lazy getter for TableVirtualSticky helper / ленивый геттер помощника липких строк TableVirtualSticky
   * @param virtualViewport lazy getter for TableVirtualViewport helper / ленивый геттер помощника вьюпорта TableVirtualViewport
   * @param itemsElement items section container element reference / ссылка на контейнер секции строк
   */
  constructor(
    protected readonly props: Readonly<TableProps>,
    protected readonly virtualSticky: () => TableVirtualSticky | undefined,
    protected readonly virtualViewport: () => TableVirtualViewport | undefined,
    protected readonly itemsElement: Ref<HTMLElement | undefined>
  ) {}

  /**
   * Checks whether a pending scroll anchor is queued for restoration.
   *
   * Проверяет, стоит ли ожидающий якорь прокрутки в очереди на восстановление.
   * @returns true if a pending anchor is stored / true, если ожидающий якорь сохранён
   */
  hasPending(): boolean {
    return Boolean(this.pendingAnchor)
  }

  /**
   * Returns the pending anchor, falling back to the last settled visible anchor or a fresh capture.
   *
   * Возвращает ожидающий якорь, либо последний зафиксированный видимый якорь, либо новый снимок.
   * @param boundTop optional precomputed visible top bound / необязательная верхняя граница видимой области
   * @param boundBottom optional precomputed visible bottom bound / необязательная нижняя граница видимой области
   * @returns resolved row anchor or undefined / разрешённый якорь строки или undefined
   */
  getPendingOrLast(
    boundTop?: number,
    boundBottom?: number
  ): TableVirtualAnchor | undefined {
    return this.pendingAnchor
      ?? this.lastVisibleAnchor
      ?? this.capture(boundTop, boundBottom)
  }

  /**
   * Stores or clears the pending scroll anchor for post-patch restoration.
   *
   * Сохраняет или очищает ожидающий якорь прокрутки для восстановления после патча DOM.
   * @param anchor row anchor snapshot or undefined / снимок якоря строки или undefined
   */
  setPending(anchor?: TableVirtualAnchor): void {
    this.pendingAnchor = anchor
  }

  /**
   * Refreshes the last settled visible row anchor when no pending anchor is awaiting restoration.
   *
   * Обновляет последний зафиксированный якорь видимой строки, если нет ожидающего восстановления якоря.
   * @param boundTop optional precomputed visible top bound / необязательная верхняя граница видимой области
   * @param boundBottom optional precomputed visible bottom bound / необязательная нижняя граница видимой области
   */
  updateLastVisible(
    boundTop?: number,
    boundBottom?: number
  ): void {
    if (!this.pendingAnchor) {
      this.lastVisibleAnchor = this.capture(boundTop, boundBottom)
    }
  }

  /**
   * Clears both the last settled visible anchor and any pending anchor.
   *
   * Очищает последний зафиксированный видимый якорь и ожидающий якорь.
   */
  reset(): void {
    this.lastVisibleAnchor = undefined
    this.pendingAnchor = undefined
  }

  /**
   * Clears only the pending anchor awaiting restoration.
   *
   * Очищает только ожидающий восстановления якорь.
   */
  resetPending(): void {
    this.pendingAnchor = undefined
  }

  /**
   * Captures the viewport client `top` of the first visible non-sticky data row for scroll drift restoration.
   *
   * Снимает клиентскую координату `top` первой видимой не-липкой строки данных для восстановления позиции скролла.
   * @param boundTop optional precomputed visible top bound / необязательная верхняя граница видимой области
   * @param boundBottom optional precomputed visible bottom bound / необязательная нижняя граница видимой области
   * @returns captured row anchor or undefined / снимок якоря строки или undefined
   */
  capture(
    boundTop?: number,
    boundBottom?: number
  ): TableVirtualAnchor | undefined {
    const itemsContainer = this.itemsElement.value

    if (!isDomRuntime() || !itemsContainer?.isConnected) {
      return undefined
    }

    const bounds = boundTop !== undefined && boundBottom !== undefined
      ? { visibleTop: boundTop, visibleBottom: boundBottom }
      : this.virtualViewport()?.getVisibleBounds()

    if (!bounds) {
      return undefined
    }

    const occludedTop = this.getOccludedTop(bounds.visibleTop, bounds.visibleBottom)
    const stickyLookup = this.virtualSticky()?.indexSet.value
    const hasSticky = Boolean(stickyLookup && stickyLookup.size > 0)
    const children = itemsContainer.children
    let fallbackAnchor: TableVirtualAnchor | undefined

    for (let childIndex = 0; childIndex < children.length; childIndex++) {
      const rowElement = children[childIndex] as HTMLElement
      const indexAttribute = rowElement.dataset.virtualIndex

      if (indexAttribute === undefined || rowElement.hasAttribute('data-sticky-row')) {
        continue
      }

      const rowIndex = Number(indexAttribute)

      if (!Number.isInteger(rowIndex) || (hasSticky && stickyLookup?.has(rowIndex))) {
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
   * Restores the active scroll container offset when newly mounted variable-height rows above the viewport
   * shifted the visible anchor row (for example in Safari / WebKit where CSS `overflow-anchor` is absent).
   *
   * Компенсирует смещение активного контейнера прокрутки, если новые строки разной высоты выше вьюпорта
   * сдвинули видимую якорную строку (например, в Safari / WebKit, где отсутствует CSS `overflow-anchor`).
   * @param anchor previously captured row anchor / сохранённый снимок якоря видимой строки
   */
  restore(anchor: TableVirtualAnchor): void {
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
    const viewport = this.virtualViewport()

    if (anchor.occludedTop !== undefined && viewport) {
      const bounds = viewport.getVisibleBounds()
      const currentOccludedTop = this.getOccludedTop(bounds.visibleTop, bounds.visibleBottom)
      targetTop = currentOccludedTop + (anchor.top - anchor.occludedTop)
    }

    const drift = anchorElement.getBoundingClientRect().top - targetTop

    if (Number.isFinite(drift) && Math.abs(drift) >= 1 && viewport) {
      const scroller = viewport.getActiveScroller()

      // `instant` keeps the compensation invisible where `scroll-behavior: smooth` is set
      // `instant` оставляет компенсацию незаметной там, где задан `scroll-behavior: smooth`
      scroller.scrollBy({ top: drift, behavior: 'instant' })
    }

    this.lastVisibleAnchor = this.capture()
  }

  /**
   * Consumes and restores the pending scroll anchor if one is queued.
   *
   * Извлекает и восстанавливает ожидающий якорь прокрутки, если он находится в очереди.
   * @returns true if a pending anchor was consumed and restored / true, если ожидающий якорь был восстановлен
   */
  restorePending(): boolean {
    if (!this.pendingAnchor) {
      return false
    }

    const anchor = this.pendingAnchor
    this.pendingAnchor = undefined
    this.restore(anchor)

    return true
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

    const stickyLookup = this.virtualSticky()?.indexSet.value

    if (stickyLookup && stickyLookup.size > 0) {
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
}
