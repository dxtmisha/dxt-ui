import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ButtonComponentInclude } from '../Button'
import type { CarouselItemComponentInclude } from '../CarouselItem'
import type { CarouselPaginationComponentInclude } from '../CarouselPagination'

import type { EventClickEmits } from '../../types/eventClickTypes'
import type { ModelEmitsSelected } from '../../types/modelTypes'

import type {
  CarouselChangeDetail,
  CarouselScrollDetail,
  CarouselSlotAutoplay,
  CarouselSlotControl,
  CarouselSlotDefault,
  CarouselSlotItem,
  CarouselSlotPagination
} from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type CarouselComponents = ButtonComponentInclude
  & CarouselItemComponentInclude
  & CarouselPaginationComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type CarouselEmits = ModelEmitsSelected<number>
  & EventClickEmits
  & {
    /** Emitted when the active slide changes / Вызывается при смене активного слайда */
    change: [selected: number, detail: CarouselChangeDetail]
    /** Emitted when scrolling reaches the start edge / Вызывается при достижении начального края */
    reachStart: []
    /** Emitted when scrolling reaches the end edge / Вызывается при достижении конечного края */
    reachEnd: []
    /** Emitted on track scroll updates / Вызывается при прокрутке дорожки */
    scroll: [detail: CarouselScrollDetail]
    /** Emitted when autoplay playing state changes / Вызывается при изменении состояния автовоспроизведения */
    autoplayChange: [playing: boolean]
  }

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface CarouselExpose extends ConstrExpose<HTMLDivElement, object> {
  /** Returns the current 1-based selected slide index / Возвращает текущий выбранный индекс слайда (начиная с 1) */
  getSelected(): number
  /** Returns the total number of slides / Возвращает общее количество слайдов */
  getCount(): number
  /** Returns the number of visible slides / Возвращает количество видимых слайдов */
  getVisibleCount(): number
  /** Navigates to the specified 1-based slide index / Переходит к указанному индексу слайда (начиная с 1) */
  set(selected: number, behavior?: ScrollBehavior): void
  /** Advances to the next slide or step / Переходит к следующему слайду или шагу */
  next(): void
  /** Moves to the previous slide or step / Переходит к предыдущему слайду или шагу */
  previous(): void
  /** Navigates to the first slide / Переходит к первому слайду */
  first(): void
  /** Navigates to the last reachable slide / Переходит к последнему достижимому слайду */
  last(): void
  /** Starts autoplay / Запускает автовоспроизведение */
  play(): void
  /** Pauses autoplay / Ставит автовоспроизведение на паузу */
  pause(): void
  /** Toggles autoplay playing state / Переключает состояние автовоспроизведения */
  toggleAutoplay(): void
  /** Returns whether autoplay is currently active / Возвращает, активно ли автовоспроизведение */
  isPlaying(): boolean
  /** Returns whether the track is at the start edge / Возвращает, находится ли дорожка у начального края */
  isStart(): boolean
  /** Returns whether the track is at the end edge / Возвращает, находится ли дорожка у конечного края */
  isEnd(): boolean
  /** Recalculates track geometry and layout metrics / Пересчитывает геометрию дорожки и метрики макета */
  update(): void
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface CarouselSlots {
  /** Default slot for slide content / Слот по умолчанию для содержимого слайдов */
  default?(props: CarouselSlotDefault): any
  /** Slot for customizing each slide rendered from list / Слот для кастомизации каждого слайда из list */
  item?(props: CarouselSlotItem): any
  /** Slot for custom previous control button / Слот для пользовательской кнопки «Назад» */
  previous?(props: CarouselSlotControl): any
  /** Slot for custom next control button / Слот для пользовательской кнопки «Вперёд» */
  next?(props: CarouselSlotControl): any
  /** Slot for custom autoplay toggle button / Слот для пользовательской кнопки автовоспроизведения */
  autoplay?(props: CarouselSlotAutoplay): any
  /** Slot for custom pagination component / Слот для пользовательской пагинации */
  pagination?(props: CarouselSlotPagination): any
  /** Dynamic named slots matched by slide item.index / Динамические именованные слоты по полю item.index */
  [key: string]: ((props: any) => any) | undefined
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type CarouselClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  viewport: string
  track: string
  item: string
  controls: string
  previous: string
  next: string
  autoplay: string
  pagination: string
  // :classes [!] System label / Системная метка
}
