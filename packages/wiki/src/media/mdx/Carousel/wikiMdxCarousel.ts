import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import autoplayEn from './autoplay.en.mdx'
import autoplayRu from './autoplay.ru.mdx'
import basicEn from './basic.en.mdx'
import basicRu from './basic.ru.mdx'
import carouselEn from './carousel.en.mdx'
import carouselRu from './carousel.ru.mdx'
import eventAutoplayChangeEn from './event.autoplayChange.en.mdx'
import eventAutoplayChangeRu from './event.autoplayChange.ru.mdx'
import eventChangeEn from './event.change.en.mdx'
import eventChangeRu from './event.change.ru.mdx'
import eventReachEndEn from './event.reachEnd.en.mdx'
import eventReachEndRu from './event.reachEnd.ru.mdx'
import eventReachStartEn from './event.reachStart.en.mdx'
import eventReachStartRu from './event.reachStart.ru.mdx'
import eventScrollEn from './event.scroll.en.mdx'
import eventScrollRu from './event.scroll.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'
import layoutEn from './layout.en.mdx'
import layoutRu from './layout.ru.mdx'
import slotsEn from './slots.en.mdx'
import slotsRu from './slots.ru.mdx'

/**
 * MDX files for Carousel component
 *
 * MDX файлы для компонента Carousel
 */
export const wikiMdxCarousel: StorybookComponentsMdxItem = {
  name: 'Carousel',
  descriptions: {
    'carousel': {
      en: carouselEn,
      ru: carouselRu
    },
    'basic': {
      en: basicEn,
      ru: basicRu
    },
    'layout': {
      en: layoutEn,
      ru: layoutRu
    },
    'autoplay': {
      en: autoplayEn,
      ru: autoplayRu
    },
    'slots': {
      en: slotsEn,
      ru: slotsRu
    },
    'expose': {
      en: exposeEn,
      ru: exposeRu
    },
    'event.change': {
      en: eventChangeEn,
      ru: eventChangeRu
    },
    'event.reachStart': {
      en: eventReachStartEn,
      ru: eventReachStartRu
    },
    'event.reachEnd': {
      en: eventReachEndEn,
      ru: eventReachEndRu
    },
    'event.scroll': {
      en: eventScrollEn,
      ru: eventScrollRu
    },
    'event.autoplayChange': {
      en: eventAutoplayChangeEn,
      ru: eventAutoplayChangeRu
    }
  }
}
