import type { ConstrBind } from '@dxtmisha/functional'

import type { EventClickEmits, EventClickValue } from '../../types/eventClickTypes'
import type { CarouselPaginationItemPropsBasic } from './props'

/**
 * Visual type variant for a pagination item /
 * Вариант визуального типа элемента пагинации
 */
export type CarouselPaginationItemType = 'bullet' | 'dot' | 'line'

/**
 * Scale variant for a pagination item /
 * Вариант масштаба элемента пагинации
 */
export type CarouselPaginationItemScale = 'none' | 'xs' | 'sm' | 'md'

/**
 * Data describing a single pagination item in a list /
 * Данные, описывающие отдельный элемент пагинации в списке
 */
export type CarouselPaginationItemData = {
  /** Item value (1-based slide index) / Значение элемента (индекс слайда, начиная с 1) */
  value: number
  /** Whether this item is active / Выбран ли данный элемент */
  selected: boolean
  /** Scale variant for dynamic bullets / Вариант масштаба для динамических буллетов */
  scale: CarouselPaginationItemScale
  /** Total count of items in the full set for dynamic window ARIA semantics / Общее число элементов в полном наборе для ARIA в динамическом режиме */
  setsize?: number
  /** 1-based position in the full set for dynamic window ARIA semantics / Позиция элемента в полном наборе (с 1) для ARIA в динамическом режиме */
  posinset?: number
}

/**
 * Properties passed to the default slot of CarouselPaginationItem /
 * Свойства, передаваемые в слот по умолчанию CarouselPaginationItem
 */
export type CarouselPaginationItemSlotDefault = {
  /** Item value / Значение элемента */
  value?: EventClickValue['value']
  /** Whether the item is selected / Выбран ли элемент */
  selected: boolean
}

/**
 * Interface describing components required to render CarouselPaginationItem /
 * Интерфейс, описывающий компоненты, необходимые для рендеринга CarouselPaginationItem
 */
export type CarouselPaginationItemComponentInclude = {
  /** CarouselPaginationItem component / Компонент CarouselPaginationItem */
  carouselPaginationItem?: object
}

/**
 * Emits forwarded by CarouselPaginationItem /
 * События, генерируемые CarouselPaginationItem
 */
export type CarouselPaginationItemEmitsInclude = EventClickEmits

/**
 * Properties for configuring CarouselPaginationItem attributes inside a parent component /
 * Свойства для настройки атрибутов CarouselPaginationItem внутри родительского компонента
 */
export type CarouselPaginationItemPropsInclude<
  CarouselPaginationItem extends CarouselPaginationItemPropsBasic = CarouselPaginationItemPropsBasic
> = {
  /** Shared attributes applied to every pagination item / Общие атрибуты для каждого элемента пагинации */
  itemAttrs?: ConstrBind<CarouselPaginationItem>
}
