// ai-none

import { ref, watch } from 'vue'
import {
  type ConstrStyles,
  DesignLifecycleAbstract,
  type DesignName,
  isDomRuntime,
  isString,
  toNumber
} from '@dxtmisha/functional'

import type { CarouselTrack } from '../Carousel'
import type { CarouselMultipleProps } from './props'

/** Default column count when neither columns, itemWidth, nor itemAuto is provided / Количество колонок по умолчанию */
const DEFAULT_COLUMNS = 3

/** Default root font size fallback for rem conversions / Размер шрифта по умолчанию для перевода rem */
const DEFAULT_ROOT_FONT_SIZE = 16

/**
 * Formats a numeric pixel value or non-negative CSS length string into a CSS length string.
 *
 * Форматирует числовое значение в пикселях или неотрицательную строку длины CSS.
 * @param value raw length value / исходное значение длины
 * @returns formatted CSS length or undefined / отформатированная длина CSS или undefined
 */
function formatCssLength(value?: number | string): string | undefined {
  if (value === undefined) {
    return undefined
  }

  if (typeof value === 'number') {
    return Number.isFinite(value) && value >= 0 ? `${value}px` : undefined
  }

  if (!isString(value)) {
    return undefined
  }

  const trimmed = value.trim()
  if (!trimmed || trimmed.startsWith('-')) {
    return undefined
  }

  return /^\d+(\.\d+)?$/.test(trimmed) ? `${trimmed}px` : trimmed
}

/**
 * Calculates multi-slide layout metrics for CarouselMultiple:
 * column count, responsive itemWidth fitting, conditional peek activation,
 * clamped/batch/overlap step sizes, and reachable pagination stops.
 *
 * Вычисляет метрики макета нескольких слайдов для CarouselMultiple:
 * количество колонок, адаптивный расчёт по itemWidth, условную активацию peek,
 * размеры шага (number / 'page' / 'overlap') и достижимые остановки пагинации.
 */
export class CarouselMultipleLayout extends DesignLifecycleAbstract {
  /** Measured viewport size along the primary scroll axis / Измеренный размер области просмотра вдоль основной оси */
  readonly viewportSize = ref<number>(0)
  /** Measured gap between slides along the primary axis / Измеренный зазор между слайдами вдоль основной оси */
  readonly measuredGap = ref<number>(0)
  /** Measured number of slides currently fitting inside the viewport for itemAuto / Измеренное число слайдов в области просмотра для itemAuto */
  readonly measuredVisible = ref<number>(0)

  /**
   * Constructor for CarouselMultipleLayout.
   *
   * Конструктор для CarouselMultipleLayout.
   * @param props component properties / свойства компонента
   * @param naming component naming helper / помощник именования компонента
   * @param track lazy getter for track controller / ленивый геттер контроллера дорожки
   * @param onLayoutChange optional callback invoked when layout props change after mount / необязательный колбэк при изменении свойств макета после монтирования
   */
  constructor(
    protected readonly props: Readonly<CarouselMultipleProps>,
    protected readonly naming: DesignName,
    protected readonly track: () => CarouselTrack,
    protected readonly onLayoutChange?: () => void
  ) {
    super()
  }

  /**
   * Returns CSS custom property styles controlling columns, gap, and peek size.
   *
   * Возвращает CSS-переменные, управляющие количеством колонок, отступом и величиной выглядывающего слайда.
   * @returns inline styles dictionary / словарь inline-стилей
   */
  get styles(): ConstrStyles {
    const styles: ConstrStyles = {}

    if (!this.props.itemAuto) {
      styles[this.naming.getStyle('columns')] = String(this.getColumns())
    }

    const gap = formatCssLength(this.props.gap)
    if (gap !== undefined) {
      styles[this.naming.getStyle('gap')] = gap
    }

    if (this.isPeekEnabled()) {
      const peek = this.props.peek
      if (typeof peek === 'number') {
        styles[this.naming.getStyle('peek')] = `${peek}px`
      } else if (isString(peek)) {
        const formatted = formatCssLength(peek)
        if (formatted !== undefined) {
          styles[this.naming.getStyle('peek')] = formatted
        }
      }
    }

    return styles
  }

  /**
   * Checks whether conditional peek shrinking is currently active.
   * Only shrinks slides when total slide count exceeds the visible column count.
   *
   * Проверяет, активно ли условное сужение слайдов для показа следующего.
   * Сужает только когда элементов больше, чем помещается на экран.
   * @returns true if peek should shrink slides / true, если слайды нужно слегка сузить
   */
  isPeekActive(): boolean {
    if (this.props.itemAuto || !this.isPeekEnabled()) {
      return false
    }

    return this.track().getTotal() > this.getColumns()
  }

  /**
   * Returns the configured or dynamically computed column count (minimum 1).
   *
   * Возвращает заданное или динамически вычисленное количество колонок (минимум 1).
   * @returns column count / количество колонок
   */
  getColumns(): number {
    if (this.props.itemAuto) {
      return Math.max(1, this.measuredVisible.value || 1)
    }

    if (this.props.columns !== undefined) {
      const numeric = Math.floor(toNumber(this.props.columns))
      if (Number.isFinite(numeric) && numeric >= 1) {
        return numeric
      }
    }

    const itemWidthPixels = this.parseItemWidthPixels()
    if (itemWidthPixels && this.viewportSize.value > 0) {
      const gapPixels = this.measuredGap.value
      const fit = Math.floor((this.viewportSize.value + gapPixels) / (itemWidthPixels + gapPixels))
      return Math.max(1, fit)
    }

    return DEFAULT_COLUMNS
  }

  /**
   * Returns the effective maximum reachable 1-based slide index.
   *
   * Возвращает максимальный достижимый индекс слайда (начиная с 1).
   * @returns maximum index / максимальный индекс
   */
  getMaxIndex(): number {
    const total = this.track().getTotal()

    if (total <= 0) {
      return 1
    }

    if (this.props.snapAlign === 'center') {
      return total
    }

    return Math.max(1, total - Math.max(1, this.getVisibleCount()) + 1)
  }

  /**
   * Returns the number of pagination indicators based on reachable step stops.
   *
   * Возвращает количество индикаторов пагинации на основе достижимых остановок.
   * @returns pagination count / количество элементов пагинации
   */
  getPaginationCount(): number {
    return this.getStops().length
  }

  /**
   * Maps a 1-based slide index to the closest 1-based pagination stop index.
   *
   * Сопоставляет индекс слайда (с 1) с ближайшим индексом остановки пагинации (с 1).
   * @param selected 1-based selected slide index / выбранный индекс слайда
   * @returns 1-based pagination stop index / индекс остановки пагинации
   */
  getPaginationSelected(selected: number): number {
    const stops = this.getStops()

    if (stops.length <= 1) {
      return 1
    }

    let closestPosition = 0
    let closestDistance = Number.POSITIVE_INFINITY

    for (let index = 0; index < stops.length; index++) {
      const stop = stops[index] ?? 1
      const distance = Math.abs(stop - selected)

      if (distance < closestDistance) {
        closestDistance = distance
        closestPosition = index
      }
    }

    return closestPosition + 1
  }

  /**
   * Resolves the 1-based slide index corresponding to a 1-based pagination stop click.
   *
   * Возвращает индекс слайда (с 1), соответствующий выбранному элементу пагинации (с 1).
   * @param paginationIndex 1-based pagination index / индекс пагинации
   * @returns 1-based target slide index / целевой индекс слайда
   */
  getSlideByPagination(paginationIndex: number): number {
    const stops = this.getStops()

    if (stops.length === 0) {
      return 1
    }

    const clamped = Math.max(1, Math.min(stops.length, Math.floor(paginationIndex)))
    return stops[clamped - 1] ?? 1
  }

  /**
   * Computes the effective navigation step size honoring number (capped to visible),
   * 'page' (full visible batch), and 'overlap' (last visible becomes first).
   *
   * Вычисляет эффективный шаг навигации для режимов number (не больше видимых),
   * 'page' (следующая партия) и 'overlap' (последний видимый становится первым).
   * @returns step size (>= 1) / размер шага (>= 1)
   */
  getStep(): number {
    const visible = Math.max(1, this.getVisibleCount())
    const step = this.props.step

    if (step === 'page') {
      return visible
    }

    if (step === 'overlap') {
      return Math.max(1, visible - 1)
    }

    const numeric = Math.floor(toNumber(step ?? 1))
    if (!Number.isFinite(numeric) || numeric < 1) {
      return 1
    }

    return Math.min(numeric, visible)
  }

  /**
   * Builds the ordered deduplicated list of 1-based slide stop indices for pagination.
   *
   * Формирует упорядоченный список уникальных 1-based остановок слайдов для пагинации.
   * @returns list of stop indices / список индексов остановок
   */
  getStops(): number[] {
    const total = this.track().getTotal()

    if (total <= 0) {
      return []
    }

    const maxIndex = this.getMaxIndex()
    if (maxIndex <= 1) {
      return [1]
    }

    const step = this.getStep()
    const stops: number[] = []

    for (let index = 1; index < maxIndex; index += step) {
      stops.push(index)
    }

    if (stops[stops.length - 1] !== maxIndex) {
      stops.push(maxIndex)
    }

    return stops
  }

  /**
   * Returns the number of slides visible in the viewport simultaneously.
   *
   * Возвращает количество слайдов, одновременно видимых в области просмотра.
   * @returns visible slide count / количество видимых слайдов
   */
  getVisibleCount(): number {
    const total = this.track().getTotal()

    if (total <= 0) {
      return 0
    }

    return Math.min(Math.max(1, this.getColumns()), total)
  }

  /**
   * Re-measures viewport size, gap, and auto-sized visible slide count from the DOM.
   *
   * Пересчитывает размер области просмотра, отступ и количество видимых слайдов в DOM.
   */
  readonly update = (): void => {
    const track = this.track().getElement()

    if (!track || !isDomRuntime()) {
      return
    }

    const vertical = Boolean(this.props.vertical)
    const size = vertical ? track.clientHeight : track.clientWidth
    this.viewportSize.value = size

    if (typeof getComputedStyle === 'function') {
      const styles = getComputedStyle(track)
      const rawGap = vertical ? styles.rowGap : styles.columnGap
      const parsedGap = Number.parseFloat(rawGap)
      this.measuredGap.value = Number.isFinite(parsedGap) ? parsedGap : 0
    }

    if (this.props.itemAuto) {
      const slides = this.track().getSlides()
      const trackRect = track.getBoundingClientRect()
      let count = 0

      for (let index = 0; index < slides.length; index++) {
        const slide = slides[index]
        if (!slide) {
          continue
        }

        const slideRect = slide.getBoundingClientRect()
        const isVisible = vertical
          ? slideRect.bottom > trackRect.top + 1 && slideRect.top < trackRect.bottom - 1
          : slideRect.right > trackRect.left + 1 && slideRect.left < trackRect.right - 1

        if (isVisible) {
          count += 1
        }
      }

      this.measuredVisible.value = Math.max(1, count)
    }
  }

  /**
   * Watches reactive layout props after mount to re-measure metrics and clamp selection.
   *
   * Отслеживает реактивные свойства макета после монтирования для пересчёта метрик и ограничения выбранного индекса.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => [
          this.props.columns,
          this.props.itemWidth,
          this.props.itemAuto,
          this.props.gap,
          this.props.peek,
          this.props.snapAlign
        ],
        () => {
          this.onLayoutChange?.()
        }
      )
    )
  }

  /**
   * Checks whether props.peek enables peek behavior with a positive length.
   *
   * Проверяет, включён ли режим props.peek с положительным значением длины.
   * @returns true if peek is requested / true, если режим peek включён
   */
  protected isPeekEnabled(): boolean {
    const peek = this.props.peek

    if (peek === true) {
      return true
    }

    if (typeof peek === 'number') {
      return Number.isFinite(peek) && peek > 0
    }

    if (isString(peek)) {
      const trimmed = peek.trim()
      if (!trimmed || trimmed.startsWith('-')) {
        return false
      }

      if (/^0+(\.0+)?([a-z%]+)?$/i.test(trimmed)) {
        return false
      }

      return true
    }

    return false
  }

  /**
   * Parses props.itemWidth into pixels when specified as a number, px string, or rem string.
   *
   * Разбирает props.itemWidth в пиксели при задании числом, строкой в px или rem.
   * @returns pixel value or undefined / значение в пикселях или undefined
   */
  protected parseItemWidthPixels(): number | undefined {
    const itemWidth = this.props.itemWidth

    if (typeof itemWidth === 'number') {
      return Number.isFinite(itemWidth) && itemWidth > 0 ? itemWidth : undefined
    }

    if (isString(itemWidth)) {
      const trimmed = itemWidth.trim()

      if (/^\d+(\.\d+)?(px)?$/.test(trimmed)) {
        const parsed = Number.parseFloat(trimmed)
        return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined
      }

      if (/^\d+(\.\d+)?rem$/i.test(trimmed)) {
        const parsed = Number.parseFloat(trimmed)
        if (!Number.isFinite(parsed) || parsed <= 0) {
          return undefined
        }

        const rootFontSize = isDomRuntime() && typeof getComputedStyle === 'function'
          ? Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || DEFAULT_ROOT_FONT_SIZE
          : DEFAULT_ROOT_FONT_SIZE

        return parsed * rootFontSize
      }
    }

    return undefined
  }
}
