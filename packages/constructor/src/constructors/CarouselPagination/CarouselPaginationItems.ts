// ai-none

import { computed, type ComputedRef } from 'vue'
import {
  applyTemplate,
  type ConstrEmit,
  type ConstrStyles,
  toNumberPositive
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import type { TextInclude } from '../../classes/TextInclude'
import type { AriaList } from '../../types/ariaTypes'
import type {
  CarouselPaginationItem,
  CarouselPaginationItemBinds,
  CarouselPaginationWindow
} from './basicTypes'
import type { CarouselPaginationDynamic } from './CarouselPaginationDynamic'
import type { CarouselPaginationSelected } from './CarouselPaginationSelected'
import type { CarouselPaginationProps } from './props'
import type { CarouselPaginationEmits } from './types'

/**
 * Helper class for managing calculations of pagination items, fraction, and progress.
 *
 * Вспомогательный класс для управления расчетами элементов пагинации, дроби и прогресса.
 */
export class CarouselPaginationItems {
  /**
   * Constructor for CarouselPaginationItems.
   *
   * Конструктор для CarouselPaginationItems.
   * @param props input reactive properties / входные реактивные свойства
   * @param selected getter returning slide selection manager instance / функция, возвращающая экземпляр менеджера выбора слайдов
   * @param text getter returning localized text manager instance / функция, возвращающая экземпляр менеджера локализованного текста
   * @param emits event emitter callback / функция обратного вызова для генерации событий
   * @param dynamic getter returning dynamic window and scaling helper instance / функция, возвращающая экземпляр помощника динамического окна и масштабирования
   */
  constructor(
    protected readonly props: Readonly<CarouselPaginationProps>,
    protected readonly selected: () => CarouselPaginationSelected,
    protected readonly text: () => TextInclude,
    protected readonly emits?: ConstrEmit<CarouselPaginationEmits>,
    protected readonly dynamic?: () => CarouselPaginationDynamic | undefined
  ) {}

  /** List of pagination items / Список элементов пагинации */
  readonly list: ComputedRef<CarouselPaginationItem[]> = computed(() => {
    const selectedInstance = this.selected()
    const totalCount = selectedInstance.total.value

    if (totalCount <= 0) {
      return []
    }

    const activeIndex = selectedInstance.item.value
    const { windowStart, windowEnd } = this.getWindow(totalCount)

    const items: CarouselPaginationItem[] = []

    for (let current = windowStart; current <= windowEnd; current += 1) {
      const isSelected = current === activeIndex
      const scale = this.getScale(current, windowStart, windowEnd)

      items.push({
        index: current,
        selected: isSelected,
        scale,
        style: this.getStyle(scale),
        tabindex: this.getTabindex(isSelected),
        aria: this.getAria(current, isSelected),
        binds: this.getBinds(current, isSelected, scale)
      })
    }

    return items
  })

  /**
   * Formatted fraction string (e.g. '1 / 5').
   *
   * Отформатированная строка дроби (например, '1 / 5').
   * @returns formatted fraction string / отформатированная строка дроби
   */
  get fractionText(): string {
    const selectedInstance = this.selected()
    const active = selectedInstance.item.value
    const total = selectedInstance.total.value

    return applyTemplate(
      this.props.template || '[active] / [total]',
      {
        active,
        total,
        count: total,
        current: active,
        item: active,
        index: active,
        selected: active
      }
    )
  }

  /**
   * Progress percentage between 0 and 100.
   *
   * Процент прогресса от 0 до 100.
   * @returns progress percentage between 0 and 100 / процент прогресса от 0 до 100
   */
  get percent(): number {
    const selectedInstance = this.selected()
    const totalCount = selectedInstance.total.value

    if (totalCount <= 0) {
      return 0
    }

    return (selectedInstance.item.value / totalCount) * 100
  }

  /**
   * Checks whether the pagination should be hidden.
   *
   * Проверяет, должна ли пагинация быть скрыта.
   * @returns true if pagination should be hidden / true, если пагинация должна быть скрыта
   */
  isHide(): boolean {
    return Boolean(this.props.hideIfOne && this.selected().total.value <= 1)
  }

  /**
   * Returns ARIA attributes for a pagination item.
   *
   * Возвращает ARIA-атрибуты для элемента пагинации.
   * @param index item index / индекс элемента
   * @param selected whether item is active / активен ли элемент
   * @returns ARIA attributes / ARIA-атрибуты
   */
  getAria(index: number, selected: boolean): AriaList {
    const slideText = this.text().slide
    const label = slideText
      ? applyTemplate(slideText, { index })
      : undefined

    return {
      ...AriaStaticInclude.role('tab'),
      ...AriaStaticInclude.selected(selected),
      ...AriaStaticInclude.label(label),
      tabindex: this.getTabindex(selected)
    }
  }

  /**
   * Returns binds for a pagination item button.
   *
   * Возвращает привязки для кнопки элемента пагинации.
   * @param index item index / индекс элемента
   * @param selected whether item is active / активен ли элемент
   * @param scale scale factor / коэффициент масштаба
   * @returns binds object / объект привязок
   */
  getBinds(
    index: number,
    selected: boolean,
    scale?: number
  ): CarouselPaginationItemBinds {
    return {
      'key': index,
      'type': 'button',
      'data-index': index,
      'style': this.getStyle(scale),
      ...this.getAria(index, selected),
      'onClick': this.onClick
    }
  }

  /**
   * Returns styles for a pagination item based on its scale.
   *
   * Возвращает стили для элемента пагинации на основе его масштаба.
   * @param scale scale factor / коэффициент масштаба
   * @returns styles object or undefined / объект стилей или undefined
   */
  getStyle(scale?: number): ConstrStyles | undefined {
    if (scale !== undefined && scale !== 1) {
      return {
        transform: `scale(${scale})`
      }
    }

    return undefined
  }

  /**
   * Calculates tabindex for an item.
   *
   * Вычисляет tabindex для элемента.
   * @param selected whether item is active / активен ли элемент
   * @returns tabindex number / значение tabindex
   */
  getTabindex(selected?: boolean): number {
    if (
      this.props.control !== false
      && selected
    ) {
      return 0
    }

    return -1
  }

  /**
   * Handles click on an indicator/bullet using its `data-index` attribute.
   *
   * Обрабатывает клик по индикатору/буллету с использованием его атрибута `data-index`.
   * @param event native mouse event / нативное событие мыши
   */
  readonly onClick = (event: MouseEvent): void => {
    if (this.props.control !== false) {
      const index = this.getEventIndex(event)

      if (index !== undefined) {
        this.selected().set(index)
        this.emits?.('click', event, index)
        this.emits?.('clickLite', index)
      }
    }
  }

  /**
   * Extracts the slide index from the click event target `data-index` attribute.
   *
   * Извлекает индекс слайда из атрибута `data-index` целевого элемента события клика.
   * @param event native mouse event / нативное событие мыши
   * @returns parsed positive slide index or undefined / распарсенный положительный индекс слайда или undefined
   */
  protected getEventIndex(event: MouseEvent): number | undefined {
    const currentTarget = event.currentTarget as HTMLElement | null
    const target = event.target as HTMLElement | null
    const rawIndex = currentTarget?.dataset?.index
      ?? target?.dataset?.index
      ?? target?.closest?.<HTMLElement>('[data-index]')?.dataset?.index
    const index = toNumberPositive(rawIndex)

    return index > 0 ? Math.floor(index) : undefined
  }

  /**
   * Returns scale factor for a pagination item.
   *
   * Возвращает коэффициент масштаба для элемента пагинации.
   * @param current current item index / текущий индекс элемента
   * @param windowStart start index of visible window / начальный индекс видимого окна
   * @param windowEnd end index of visible window / конечный индекс видимого окна
   * @returns scale factor / коэффициент масштаба
   */
  protected getScale(
    current: number,
    windowStart: number,
    windowEnd: number
  ): number {
    return this.dynamic?.()?.getScale(current, windowStart, windowEnd) ?? 1
  }

  /**
   * Returns visible window boundaries for pagination items.
   *
   * Возвращает границы видимого окна для элементов пагинации.
   * @param totalCount total item count / общее количество элементов
   * @returns visible window boundaries / границы видимого окна
   */
  protected getWindow(totalCount: number): CarouselPaginationWindow {
    return this.dynamic?.()?.getWindow() ?? {
      windowStart: 1,
      windowEnd: totalCount
    }
  }
}
