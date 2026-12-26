import {
  type StorybookArgsToItem,
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiCarousel } from './wikiCarousel'

/**
 * The wikiCarouselMultiple object contains descriptions of properties for the CarouselMultiple component
 *
 * Объект wikiCarouselMultiple содержит описание свойств для компонента CarouselMultiple
 */
export const wikiCarouselMultiple: StorybookArgsToList = {
  'carouselMultiple.arrowsPosition': wikiCarousel['carousel.arrowsPosition'] as StorybookArgsToItem,
  'carouselMultiple.autoplay': wikiCarousel['carousel.autoplay'] as StorybookArgsToItem,
  'carouselMultiple.autoplayDelay': wikiCarousel['carousel.autoplayDelay'] as StorybookArgsToItem,
  'carouselMultiple.autoplayDirection': wikiCarousel['carousel.autoplayDirection'] as StorybookArgsToItem,
  'carouselMultiple.drag': wikiCarousel['carousel.drag'] as StorybookArgsToItem,
  'carouselMultiple.gap': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: ['string', 'number'],
      description: {
        en: 'Optional gap override between slides (number as px or CSS length)',
        ru: 'Необязательное переопределение отступа между слайдами (число в px или CSS-длина)'
      }
    },
    hide: true
  },
  'carouselMultiple.hideArrowsIfFit': wikiCarousel['carousel.hideArrowsIfFit'] as StorybookArgsToItem,
  'carouselMultiple.hideDisabledArrows': wikiCarousel['carousel.hideDisabledArrows'] as StorybookArgsToItem,
  'carouselMultiple.hideUnselected': wikiCarousel['carousel.hideUnselected'] as StorybookArgsToItem,
  'carouselMultiple.itemAuto': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Allows slides to size naturally by their content width or height',
        ru: 'Позволяет слайдам принимать естественный размер по содержимому'
      }
    },
    hide: true
  },
  'carouselMultiple.itemWidth': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: ['string', 'number'],
      description: {
        en: 'Target minimum slide size in pixels or CSS length for dynamic column count',
        ru: 'Целевой минимальный размер слайда в пикселях или CSS-длине для динамического расчёта колонок'
      }
    },
    hide: true
  },
  'carouselMultiple.list': wikiCarousel['carousel.list'] as StorybookArgsToItem,
  'carouselMultiple.loop': wikiCarousel['carousel.loop'] as StorybookArgsToItem,
  'carouselMultiple.paginationPosition': wikiCarousel['carousel.paginationPosition'] as StorybookArgsToItem,
  'carouselMultiple.pauseOnFocus': wikiCarousel['carousel.pauseOnFocus'] as StorybookArgsToItem,
  'carouselMultiple.pauseOnHover': wikiCarousel['carousel.pauseOnHover'] as StorybookArgsToItem,
  'carouselMultiple.pauseOnInteraction': wikiCarousel['carousel.pauseOnInteraction'] as StorybookArgsToItem,
  'carouselMultiple.peek': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: ['string', 'number', 'boolean'],
      description: {
        en: 'Shrinks visible slides slightly to peek the next slide when slides overflow',
        ru: 'Слегка сужает видимые слайды для показа следующего, если элементов больше, чем помещается'
      }
    },
    hide: true
  },
  'carouselMultiple.showArrows': wikiCarousel['carousel.showArrows'] as StorybookArgsToItem,
  'carouselMultiple.showAutoplayControl': wikiCarousel['carousel.showAutoplayControl'] as StorybookArgsToItem,
  'carouselMultiple.showPagination': wikiCarousel['carousel.showPagination'] as StorybookArgsToItem,
  'carouselMultiple.smooth': wikiCarousel['carousel.smooth'] as StorybookArgsToItem,
  'carouselMultiple.snapAlign': wikiCarousel['carousel.snapAlign'] as StorybookArgsToItem,
  'carouselMultiple.snapStop': wikiCarousel['carousel.snapStop'] as StorybookArgsToItem,
  'carouselMultiple.wheel': wikiCarousel['carousel.wheel'] as StorybookArgsToItem
}
