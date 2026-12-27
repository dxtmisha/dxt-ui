import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import basicEn from './basic.en.mdx'
import basicRu from './basic.ru.mdx'
import carouselMultipleEn from './carouselMultiple.en.mdx'
import carouselMultipleRu from './carouselMultiple.ru.mdx'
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
import itemSizingEn from './itemSizing.en.mdx'
import itemSizingRu from './itemSizing.ru.mdx'
import layoutEn from './layout.en.mdx'
import layoutRu from './layout.ru.mdx'
import peekEn from './peek.en.mdx'
import peekRu from './peek.ru.mdx'
import slotsEn from './slots.en.mdx'
import slotsRu from './slots.ru.mdx'
import stepEn from './step.en.mdx'
import stepRu from './step.ru.mdx'

/**
 * MDX files for CarouselMultiple component
 *
 * MDX файлы для компонента CarouselMultiple
 */
export const wikiMdxCarouselMultiple: StorybookComponentsMdxItem = {
  name: 'CarouselMultiple',
  descriptions: {
    'carouselMultiple': {
      en: carouselMultipleEn,
      ru: carouselMultipleRu
    },
    'basic': {
      en: basicEn,
      ru: basicRu
    },
    'peek': {
      en: peekEn,
      ru: peekRu
    },
    'step': {
      en: stepEn,
      ru: stepRu
    },
    'itemSizing': {
      en: itemSizingEn,
      ru: itemSizingRu
    },
    'layout': {
      en: layoutEn,
      ru: layoutRu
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
