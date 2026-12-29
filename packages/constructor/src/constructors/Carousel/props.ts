import type { ConstrBind } from '@dxtmisha/functional'

import type { AriaLabelPropsInclude } from '../../types/ariaTypes'
import type { ControlProps } from '../../types/controlTypes'
import type { ModelPropsSelected } from '../../types/modelTypes'
import type {
  TextCarouselPropsInclude,
  TextNextPropsInclude,
  TextPaginationPropsInclude,
  TextPausePropsInclude,
  TextPlayPropsInclude,
  TextPreviousPropsInclude,
  TextSlidePropsInclude
} from '../../types/textTypes'

import type { ButtonPropsBasic } from '../Button'
import type {
  CarouselItemListItem,
  CarouselItemPropsBasic,
  CarouselItemPropsInclude
} from '../CarouselItem'
import type {
  CarouselPaginationPropsBasic,
  CarouselPaginationPropsInclude
} from '../CarouselPagination'
import type { IconPropsBasic, IconValue } from '../Icon'

import type { CarouselAutoplayDirection } from './basicTypes'

/** Carousel design token properties / Свойства дизайн-токенов Carousel */
type CarouselPropsToken = {
  // :type [!] System label / Системная метка
  vertical?: boolean
  bleed?: boolean
  snap?: 'mandatory' | 'proximity' | 'none'
  snapAlign?: 'start' | 'center' | 'end' | 'none'
  snapStop?: 'normal' | 'always'
  arrowsPosition?: 'inside' | 'outside' | 'bottom' | 'top'
  paginationPosition?: 'inside' | 'outside' | 'top'
  align?: 'stretch' | 'start' | 'center' | 'end'
  // :type [!] System label / Системная метка
}

/** Basic properties of the Carousel component / Базовые свойства компонента Carousel */
export type CarouselPropsBasic<
  Button extends ButtonPropsBasic = ButtonPropsBasic,
  CarouselItem extends CarouselItemPropsBasic = CarouselItemPropsBasic,
  CarouselPagination extends CarouselPaginationPropsBasic = CarouselPaginationPropsBasic,
  Icon extends IconPropsBasic = IconPropsBasic
> = ModelPropsSelected<number | string, number>
  & TextCarouselPropsInclude
  & TextPreviousPropsInclude
  & TextNextPropsInclude
  & TextPausePropsInclude
  & TextPlayPropsInclude
  & TextPaginationPropsInclude
  & TextSlidePropsInclude
  & AriaLabelPropsInclude
  & ControlProps
  & CarouselItemPropsInclude<CarouselItem>
  & CarouselPaginationPropsInclude<CarouselPagination>
  & {
    /** Current 1-based selected slide index / Текущий выбранный индекс слайда (начиная с 1) */
    selected?: number | string

    /** Optional list of slide items rendered via CarouselItem / Необязательный список слайдов, отображаемых через CarouselItem */
    list?: readonly CarouselItemListItem[]

    /** Wraps navigation and autoplay around start and end edges / Зацикливает навигацию и автовоспроизведение по краям */
    loop?: boolean

    /** Enables autoplay; positive number defines interval in milliseconds / Включает автовоспроизведение; положительное число задаёт интервал в мс */
    autoplay?: boolean | number

    /** Default autoplay interval in milliseconds when autoplay is true / Интервал автовоспроизведения по умолчанию в мс при autoplay: true */
    autoplayDelay?: number

    /** Autoplay movement direction / Направление движения автовоспроизведения */
    autoplayDirection?: CarouselAutoplayDirection

    /** Starts autoplay only while pointer hovers the carousel / Запускает автовоспроизведение только при наведении указателя на карусель */
    autoplayOnHover?: boolean

    /** Pauses autoplay while pointer hovers the carousel / Ставит автовоспроизведение на паузу при наведении указателя */
    pauseOnHover?: boolean

    /** Pauses autoplay while focus is inside the carousel / Ставит автовоспроизведение на паузу при фокусе внутри карусели */
    pauseOnFocus?: boolean

    /** Permanently pauses autoplay after manual navigation or scroll interaction / Останавливает автовоспроизведение после ручного взаимодействия */
    pauseOnInteraction?: boolean

    /** Shows previous and next navigation arrow controls / Отображает кнопки навигации «Назад» и «Вперёд» */
    showArrows?: boolean

    /** Hides disabled arrow controls instead of keeping them disabled / Скрывает отключённые стрелки вместо отображения в неактивном состоянии */
    hideDisabledArrows?: boolean

    /** Hides navigation arrows when all slides fit within the viewport / Скрывает стрелки, когда все слайды помещаются в область просмотра */
    hideArrowsIfFit?: boolean

    /** Shows carousel pagination indicators / Отображает индикаторы пагинации карусели */
    showPagination?: boolean

    /** Shows play/pause control button when autoplay is enabled / Отображает кнопку паузы/воспроизведения при включённом autoplay */
    showAutoplayControl?: boolean

    /** Enables desktop mouse pointer drag-to-scroll / Включает перетаскивание мышью для прокрутки на десктопе */
    drag?: boolean

    /** Converts vertical mouse wheel scrolling into horizontal scrolling when snap is non-mandatory / Преобразует вертикальную прокрутку колесом в горизонтальную */
    wheel?: boolean

    /** Enables smooth scrolling behavior / Включает плавную прокрутку */
    smooth?: boolean

    /** Forwarded to CarouselItem to hide off-screen slides from assistive tech in single-slide mode / Передаётся в CarouselItem для скрытия неактивных слайдов */
    hideUnselected?: boolean

    /** HTML tag for the root container / HTML-тег для корневого контейнера */
    tag?: string

    /** Icon for the horizontal previous arrow button / Иконка горизонтальной кнопки «Назад» */
    iconArrowLeft?: IconValue<Icon>

    /** Icon for the horizontal next arrow button / Иконка горизонтальной кнопки «Вперёд» */
    iconArrowRight?: IconValue<Icon>

    /** Icon for the vertical previous arrow button / Иконка вертикальной кнопки «Назад» */
    iconArrowUp?: IconValue<Icon>

    /** Icon for the vertical next arrow button / Иконка вертикальной кнопки «Вперёд» */
    iconArrowDown?: IconValue<Icon>

    /** Icon for the autoplay play button / Иконка кнопки воспроизведения */
    iconPlay?: IconValue<Icon>

    /** Icon for the autoplay pause button / Иконка кнопки паузы */
    iconPause?: IconValue<Icon>

    /** Additional attributes passed to the previous arrow Button / Дополнительные атрибуты для кнопки «Назад» */
    buttonPreviousAttrs?: ConstrBind<Button>

    /** Additional attributes passed to the next arrow Button / Дополнительные атрибуты для кнопки «Вперёд» */
    buttonNextAttrs?: ConstrBind<Button>

    /** Additional attributes passed to the autoplay toggle Button / Дополнительные атрибуты для кнопки автовоспроизведения */
    buttonAutoplayAttrs?: ConstrBind<Button>
  }

/**
 * Type describing incoming properties.
 *
 * Тип, описывающий входящие свойства.
 */
export type CarouselProps = CarouselPropsBasic & CarouselPropsToken

/**
 * Default value for property.
 *
 * Значение по умолчанию для свойства.
 */
export const defaultsCarousel = {
  selected: 1,
  tag: 'div',
  autoplayDelay: 5000,
  autoplayDirection: 'next',
  pauseOnHover: true,
  pauseOnFocus: true,
  showArrows: true,
  hideArrowsIfFit: true,
  showPagination: true,
  showAutoplayControl: true,
  smooth: true,
  control: true,
  ...{
    // :default [!] System label / Системная метка
    snap: 'mandatory',
    snapAlign: 'start',
    snapStop: 'normal',
    arrowsPosition: 'inside',
    paginationPosition: 'outside',
    align: 'stretch'
    // :default [!] System label / Системная метка
  }
}
