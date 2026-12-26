import { ref, watch } from 'vue'
import { type ConstrEmit, DesignLifecycleAbstract } from '@dxtmisha/functional'

import type { MotionScrollDirection, MotionScrollEvent } from './basicTypes'
import type { MotionScrollProps } from './props'
import type { MotionScrollEmits } from './types'

/**
 * Manages the active virtual scroll page index, min/max bounds, and page transition events.
 *
 * Управляет индексом активной страницы виртуального скролла, границами min/max и событиями смены страницы.
 */
export class MotionScrollState extends DesignLifecycleAbstract {
  /** Reactive active page index / Реактивный индекс активной страницы */
  readonly currentPage = ref<number>(0)

  /**
   * Constructor for MotionScrollState.
   *
   * Конструктор для MotionScrollState.
   * @param props component properties / свойства компонента
   * @param emits component event emitter / функция отправки событий компонента
   */
  constructor(
    protected readonly props: Readonly<MotionScrollProps>,
    protected readonly emits?: ConstrEmit<MotionScrollEmits>
  ) {
    super()
    this.currentPage.value = this.clampPage(this.getPropPage() ?? 0)
  }

  /**
   * Registers watcher synchronizing external page/modelPage prop changes.
   *
   * Регистрирует наблюдатель для синхронизации внешних изменений свойств page/modelPage.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        () => [this.getPropPage(), this.props.minPage, this.props.maxPage] as const,
        ([nextPage]) => {
          this.currentPage.value = this.clampPage(nextPage ?? this.currentPage.value)
        }
      )
    )
  }

  /**
   * Checks whether the active page has reached the configured minimum bound.
   *
   * Проверяет, достигла ли активная страница заданной минимальной границы.
   * @returns true if at or below minPage / true, если достигнут minPage
   */
  isAtMin(): boolean {
    return this.props.minPage !== undefined && this.currentPage.value <= this.props.minPage
  }

  /**
   * Checks whether the active page has reached the configured maximum bound.
   *
   * Проверяет, достигла ли активная страница заданной максимальной границы.
   * @returns true if at or above maxPage / true, если достигнут maxPage
   */
  isAtMax(): boolean {
    return this.props.maxPage !== undefined && this.currentPage.value >= this.props.maxPage
  }

  /**
   * Returns the current active page index.
   *
   * Возвращает текущий индекс активной страницы.
   * @returns active page index / активный индекс страницы
   */
  getPage(): number {
    return this.currentPage.value
  }

  /**
   * Sets the active page index clamped within minPage/maxPage and emits updates when changed.
   *
   * Устанавливает активный индекс страницы с ограничением minPage/maxPage и отправляет события при изменении.
   * @param page target page index / целевой индекс страницы
   * @param emitEvent whether to emit update and pageChange events / отправлять ли события обновления и смены страницы
   */
  setPage(page: number, emitEvent: boolean = true): void {
    const previousPage = this.currentPage.value
    const nextPage = this.clampPage(page)

    if (nextPage === previousPage) {
      return
    }

    this.currentPage.value = nextPage

    if (emitEvent) {
      const direction: MotionScrollDirection = nextPage < previousPage ? 'previous' : 'next'
      const payload: MotionScrollEvent = {
        page: nextPage,
        previousPage,
        direction
      }

      this.emits?.('update:page', nextPage)
      this.emits?.('update:modelPage', nextPage)
      this.emits?.('pageChange', payload)
    }
  }

  /**
   * Shifts the active page in the specified direction by the configured step size.
   *
   * Смещает активную страницу в указанном направлении на заданный шаг.
   * @param direction transition direction / направление перехода
   * @returns emitted event payload or undefined when clamped / данные события или undefined, если достигнута граница
   */
  shift(direction: MotionScrollDirection): MotionScrollEvent | undefined {
    if (direction === 'previous' && this.isAtMin()) {
      return undefined
    }

    if (direction === 'next' && this.isAtMax()) {
      return undefined
    }

    const rawStep = this.props.step ?? 1
    const truncatedStep = Number.isFinite(rawStep) ? Math.trunc(rawStep) : 1
    const step = truncatedStep >= 1 ? truncatedStep : 1
    const previousPage = this.currentPage.value
    const nextPage = this.clampPage(
      direction === 'previous' ? previousPage - step : previousPage + step
    )

    if (nextPage === previousPage) {
      return undefined
    }

    this.currentPage.value = nextPage

    const payload: MotionScrollEvent = {
      page: nextPage,
      previousPage,
      direction
    }

    this.emits?.('update:page', nextPage)
    this.emits?.('update:modelPage', nextPage)
    this.emits?.('pageChange', payload)

    if (direction === 'previous') {
      this.emits?.('reachTop', payload)
    } else {
      this.emits?.('reachBottom', payload)
    }

    return payload
  }

  /**
   * Resolves the externally supplied page prop prioritizing modelPage over page.
   *
   * Возвращает внешнее свойство страницы с приоритетом modelPage над page.
   * @returns external page index or undefined / внешний индекс страницы или undefined
   */
  protected getPropPage(): number | undefined {
    return this.props.modelPage ?? this.props.page
  }

  /**
   * Clamps a numeric page index within configured minPage and maxPage boundaries.
   *
   * Ограничивает числовой индекс страницы в пределах заданных границ minPage и maxPage.
   * @param page candidate page index / проверяемый индекс страницы
   * @returns clamped page index / ограниченный индекс страницы
   */
  protected clampPage(page: number): number {
    let resolved = Number.isFinite(page) ? Math.trunc(page) : 0

    if (this.props.minPage !== undefined && Number.isFinite(this.props.minPage)) {
      const minPage = Math.trunc(this.props.minPage)
      if (resolved < minPage) {
        resolved = minPage
      }
    }

    if (this.props.maxPage !== undefined && Number.isFinite(this.props.maxPage)) {
      const maxPage = Math.trunc(this.props.maxPage)
      if (resolved > maxPage) {
        resolved = maxPage
      }
    }

    return resolved
  }
}
