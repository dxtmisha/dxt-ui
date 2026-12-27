// ai-none

import { toNumberPositive } from '@dxtmisha/functional'

import type { CarouselPaginationItemScale } from '../CarouselPaginationItem'
import type { CarouselPaginationWindow } from './basicTypes'
import type { CarouselPaginationSelected } from './CarouselPaginationSelected'
import type { CarouselPaginationProps } from './props'

/** Minimum number of visible bullets in dynamic mode / Минимальное количество видимых буллетов в динамическом режиме */
const DYNAMIC_VISIBLE_MIN = 3

/** Default number of visible bullets in dynamic mode / Количество видимых буллетов по умолчанию в динамическом режиме */
const DYNAMIC_VISIBLE_DEFAULT = 5

/** Minimum visible window size required to apply secondary (sm) edge bullet scaling / Минимальный размер окна для применения предкрайнего масштаба (sm) */
const DYNAMIC_SECONDARY_MIN_WINDOW = 5

/** Scale variant for outer edge bullets in dynamic mode / Вариант масштаба для крайних буллетов в динамическом режиме */
const DYNAMIC_EDGE_SCALE: CarouselPaginationItemScale = 'xs'

/** Scale variant for secondary edge bullets in dynamic mode / Вариант масштаба для предкрайних буллетов в динамическом режиме */
const DYNAMIC_SECONDARY_SCALE: CarouselPaginationItemScale = 'sm'

/** Default full scale variant for bullets / Вариант полного масштаба буллетов по умолчанию */
const DYNAMIC_DEFAULT_SCALE: CarouselPaginationItemScale = 'md'

/** Hidden scale variant for out-of-window bullets / Вариант скрытого масштаба для буллетов вне окна */
const DYNAMIC_HIDDEN_SCALE: CarouselPaginationItemScale = 'none'

/**
 * Helper class for calculating visible window boundaries and bullet scale variants in dynamic pagination mode.
 *
 * Вспомогательный класс для расчета границ видимого окна и вариантов масштаба буллетов в динамическом режиме пагинации.
 */
export class CarouselPaginationDynamic {
  /**
   * Checks whether dynamic bullet windowing and scaling are enabled for the given properties.
   *
   * Проверяет, включены ли динамическое окно и масштабирование буллетов для заданных свойств.
   * @param props input configuration properties / входные конфигурационные свойства
   * @returns true if dynamic mode is enabled / true, если включен динамический режим
   */
  static is(props?: Readonly<CarouselPaginationProps>): boolean {
    return Boolean(props?.dynamic)
  }

  /**
   * Constructor for CarouselPaginationDynamic.
   *
   * Конструктор для CarouselPaginationDynamic.
   * @param props input reactive properties / входные реактивные свойства
   * @param selected getter returning slide selection manager instance / функция, возвращающая экземпляр менеджера выбора слайдов
   */
  constructor(
    protected readonly props: Readonly<CarouselPaginationProps>,
    protected readonly selected: () => CarouselPaginationSelected
  ) {}

  /**
   * Checks whether dynamic bullet scaling is enabled.
   *
   * Проверяет, включено ли динамическое масштабирование буллетов.
   * @returns true if dynamic mode is enabled / true, если включен динамический режим
   */
  is(): boolean {
    return CarouselPaginationDynamic.is(this.props)
  }

  /**
   * Calculates the scale variant for an item in dynamic mode.
   *
   * Вычисляет вариант масштаба для элемента в динамическом режиме.
   * @param current current item index / текущий индекс элемента
   * @param windowStart start index of visible window / начальный индекс видимого окна
   * @param windowEnd end index of visible window / конечный индекс видимого окна
   * @returns scale variant (`none`, `xs`, `sm`, or `md`) / вариант масштаба (`none`, `xs`, `sm` или `md`)
   */
  getScale(
    current: number,
    windowStart: number,
    windowEnd: number
  ): CarouselPaginationItemScale {
    if (!this.is()) {
      return DYNAMIC_DEFAULT_SCALE
    }

    if (
      current < windowStart
      || current > windowEnd
    ) {
      return DYNAMIC_HIDDEN_SCALE
    }

    const totalCount = this.selected().total.value

    if (current === windowStart && windowStart > 1) {
      return DYNAMIC_EDGE_SCALE
    }

    if (current === windowEnd && windowEnd < totalCount) {
      return DYNAMIC_EDGE_SCALE
    }

    if (windowEnd - windowStart + 1 >= DYNAMIC_SECONDARY_MIN_WINDOW) {
      if (current === windowStart + 1 && windowStart > 1) {
        return DYNAMIC_SECONDARY_SCALE
      }

      if (current === windowEnd - 1 && windowEnd < totalCount) {
        return DYNAMIC_SECONDARY_SCALE
      }
    }

    return DYNAMIC_DEFAULT_SCALE
  }

  /**
   * Calculates the number of visible dynamic bullets.
   *
   * Вычисляет количество видимых динамических буллетов.
   * @returns number of visible items (minimum 3, default 5) / количество видимых элементов (минимум 3, по умолчанию 5)
   */
  getVisible(): number {
    const rawVisible = toNumberPositive(this.props.visible)

    if (rawVisible > 0) {
      return Math.max(DYNAMIC_VISIBLE_MIN, Math.floor(rawVisible))
    }

    return DYNAMIC_VISIBLE_DEFAULT
  }

  /**
   * Calculates visible window boundaries for dynamic bullets.
   *
   * Вычисляет границы видимого окна для динамических буллетов.
   * @returns window start and end boundaries / границы начала и конца окна
   */
  getWindow(): CarouselPaginationWindow {
    const selectedInstance = this.selected()
    const totalCount = selectedInstance.total.value

    if (!this.is()) {
      return {
        windowStart: 1,
        windowEnd: totalCount
      }
    }

    const visibleCount = this.getVisible()

    if (totalCount <= visibleCount) {
      return {
        windowStart: 1,
        windowEnd: totalCount
      }
    }

    const half = Math.floor(visibleCount / 2)
    let windowStart = selectedInstance.item.value - half
    let windowEnd = windowStart + visibleCount - 1

    if (windowStart < 1) {
      windowStart = 1
      windowEnd = visibleCount
    } else if (windowEnd > totalCount) {
      windowEnd = totalCount
      windowStart = totalCount - visibleCount + 1
    }

    return {
      windowStart,
      windowEnd
    }
  }
}
