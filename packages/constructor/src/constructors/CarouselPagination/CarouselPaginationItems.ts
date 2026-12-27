// ai-none

import { computed, type ComputedRef } from 'vue'
import {
  applyTemplate,
  toNumberPositive
} from '@dxtmisha/functional'

import type {
  CarouselPaginationItemData,
  CarouselPaginationItemScale
} from '../CarouselPaginationItem'
import type { CarouselPaginationWindow } from './basicTypes'
import type { CarouselPaginationDynamic } from './CarouselPaginationDynamic'
import type { CarouselPaginationSelected } from './CarouselPaginationSelected'
import type { CarouselPaginationProps } from './props'

/**
 * Helper class for managing list calculations of pagination items, fraction text, and progress percentage.
 *
 * Вспомогательный класс для управления расчетами списка элементов пагинации, текста дроби и процента прогресса.
 */
export class CarouselPaginationItems {
  /**
   * Checks whether bullet/dot/line items should be rendered for the given properties.
   *
   * Проверяет, должны ли отображаться элементы буллетов/точек/линий для заданных свойств.
   * @param props input configuration properties / входные конфигурационные свойства
   * @returns true if item components should be rendered / true, если компоненты элементов должны отображаться
   */
  static isItems(props?: Readonly<CarouselPaginationProps>): boolean {
    return props?.type !== 'fraction'
      && props?.type !== 'progressbar'
      && Math.floor(toNumberPositive(props?.count)) > 0
  }

  /**
   * Constructor for CarouselPaginationItems.
   *
   * Конструктор для CarouselPaginationItems.
   * @param props input reactive properties / входные реактивные свойства
   * @param selected getter returning slide selection manager instance / функция, возвращающая экземпляр менеджера выбора слайдов
   * @param dynamic getter returning dynamic window and scaling helper instance / функция, возвращающая экземпляр помощника динамического окна и масштабирования
   */
  constructor(
    protected readonly props: Readonly<CarouselPaginationProps>,
    protected readonly selected: () => CarouselPaginationSelected,
    protected readonly dynamic?: () => CarouselPaginationDynamic | undefined
  ) {}

  /** List of pagination items in the visible window / Список элементов пагинации в видимом окне */
  readonly list: ComputedRef<CarouselPaginationItemData[]> = computed(() => {
    const selectedInstance = this.selected()
    const totalCount = selectedInstance.total.value

    if (totalCount <= 0) {
      return []
    }

    const activeIndex = selectedInstance.item.value
    const { windowStart, windowEnd } = this.getWindow(totalCount)
    const isDynamic = Boolean(this.dynamic?.()?.is())
    const items: CarouselPaginationItemData[] = []

    for (let current = windowStart; current <= windowEnd; current += 1) {
      items.push({
        value: current,
        selected: current === activeIndex,
        scale: this.getScale(current, windowStart, windowEnd),
        ...(isDynamic ? { setsize: totalCount, posinset: current } : {})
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
   * Checks whether the pagination should be hidden: there are no slides, or only one while `hideIfOne` is set.
   *
   * Проверяет, должна ли пагинация быть скрыта: слайдов нет или слайд один при включённом `hideIfOne`.
   * @returns true if pagination should be hidden / true, если пагинация должна быть скрыта
   */
  isHide(): boolean {
    const total = this.selected().total.value

    return total <= 0 || Boolean(this.props.hideIfOne && total <= 1)
  }

  /**
   * Returns scale variant for a pagination item.
   *
   * Возвращает вариант масштаба для элемента пагинации.
   * @param current current item index / текущий индекс элемента
   * @param windowStart start index of visible window / начальный индекс видимого окна
   * @param windowEnd end index of visible window / конечный индекс видимого окна
   * @returns scale variant / вариант масштаба
   */
  protected getScale(
    current: number,
    windowStart: number,
    windowEnd: number
  ): CarouselPaginationItemScale {
    return this.dynamic?.()?.getScale(current, windowStart, windowEnd) ?? 'md'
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
