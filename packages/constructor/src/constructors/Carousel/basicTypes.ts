import type { ConstrBind } from '@dxtmisha/functional'

import type {
  CarouselItemListItem,
  CarouselItemSlotDefault
} from '../CarouselItem'
import type { CarouselPropsBasic } from './props'

/**
 * Direction for automatic slide playback.
 *
 * Направление автоматического воспроизведения слайдов.
 */
export type CarouselAutoplayDirection = 'next' | 'previous'

/**
 * Payload emitted with the change event when the active slide changes.
 *
 * Данные, передаваемые с событием change при смене активного слайда.
 */
export type CarouselChangeDetail = {
  /** Current 1-based selected slide index / Текущий выбранный индекс слайда (начиная с 1) */
  selected: number
  /** Previous 1-based selected slide index / Предыдущий выбранный индекс слайда (начиная с 1) */
  previous: number
  /** Total slide count / Общее количество слайдов */
  total: number
  /** Number of visible slides / Количество видимых слайдов */
  visible: number
}

/**
 * Payload emitted with the scroll event on track scrolling.
 *
 * Данные, передаваемые с событием scroll при прокрутке дорожки.
 */
export type CarouselScrollDetail = {
  /** Current horizontal scroll offset in pixels / Текущее горизонтальное смещение прокрутки в пикселях */
  scrollLeft: number
  /** Current vertical scroll offset in pixels / Текущее вертикальное смещение прокрутки в пикселях */
  scrollTop: number
  /** Whether the track is scrolled to its start edge / Находится ли дорожка у начального края */
  isStart: boolean
  /** Whether the track is scrolled to its end edge / Находится ли дорожка у конечного края */
  isEnd: boolean
  /** Normalized scroll progress between 0 and 1 / Нормализованный прогресс прокрутки от 0 до 1 */
  progress: number
}

/**
 * Scoped slot properties for navigation arrow controls.
 *
 * Свойства scoped-слота для кнопок навигации.
 */
export type CarouselSlotControl = {
  /** Whether the control button is disabled / Отключена ли кнопка управления */
  disabled: boolean
  /** Whether the carousel is at the start edge / Находится ли карусель у начального края */
  isStart: boolean
  /** Whether the carousel is at the end edge / Находится ли карусель у конечного края */
  isEnd: boolean
  /** Click handler triggering navigation / Обработчик клика для навигации */
  onClick: () => void
}

/**
 * Scoped slot properties for the autoplay toggle control.
 *
 * Свойства scoped-слота для кнопки управления автовоспроизведением.
 */
export type CarouselSlotAutoplay = {
  /** Whether autoplay is currently running / Запущено ли автовоспроизведение в данный момент */
  playing: boolean
  /** Click handler toggling autoplay state / Обработчик клика переключения автовоспроизведения */
  onClick: () => void
}

/**
 * Scoped slot properties for custom pagination rendering.
 *
 * Свойства scoped-слота для пользовательской отрисовки пагинации.
 */
export type CarouselSlotPagination = {
  /** Current 1-based pagination index / Текущий индекс пагинации (начиная с 1) */
  selected: number
  /** Total pagination count / Общее количество элементов пагинации */
  count: number
  /** Callback selecting a pagination stop / Колбэк выбора позиции пагинации */
  set: (index: number) => void
}

/**
 * Scoped slot properties for the default slot.
 *
 * Свойства scoped-слота по умолчанию.
 */
export type CarouselSlotDefault = {
  /** Current 1-based selected slide index / Текущий выбранный индекс слайда (начиная с 1) */
  selected: number
  /** Total slide count / Общее количество слайдов */
  total: number
  /** Number of visible slides / Количество видимых слайдов */
  visible: number
  /** Whether the carousel is at the start edge / Находится ли карусель у начального края */
  isStart: boolean
  /** Whether the carousel is at the end edge / Находится ли карусель у конечного края */
  isEnd: boolean
  /** Whether autoplay is currently running / Запущено ли автовоспроизведение в данный момент */
  isPlaying: boolean
  /** Callback navigating to a slide index / Колбэк перехода к индексу слайда */
  set: (index: number) => void
  /** Advances to the next slide or step / Переходит к следующему слайду или шагу */
  next: () => void
  /** Moves to the previous slide or step / Переходит к предыдущему слайду или шагу */
  previous: () => void
}

/**
 * Scoped slot properties for list item and named index slots.
 *
 * Свойства scoped-слота для элементов list и именованных слотов по index.
 */
export type CarouselSlotItem = CarouselItemSlotDefault & {
  /** Source slide item from list / Исходный элемент слайда из list */
  item: CarouselItemListItem
  /** Zero-based slide index in list / Индекс слайда в list (начиная с 0) */
  index: number
}

/**
 * Interface for connecting the Carousel component.
 *
 * Интерфейс для подключения компонента Carousel.
 */
export type CarouselComponentInclude = {
  /** Carousel component configuration / Конфигурация компонента Carousel */
  carousel?: object
}

/**
 * Props for embedding Carousel attributes inside another component.
 *
 * Свойства для внедрения атрибутов Carousel внутри другого компонента.
 */
export type CarouselPropsInclude<
  Carousel extends CarouselPropsBasic = CarouselPropsBasic
> = {
  /** Bound attributes passed directly to Carousel / Атрибуты, передаваемые напрямую в Carousel */
  carouselAttrs?: ConstrBind<Carousel>
}
