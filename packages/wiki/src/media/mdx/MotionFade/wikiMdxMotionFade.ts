import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import animationSizeEn from './animationSize.en.mdx'
import animationSizeRu from './animationSize.ru.mdx'
import eventEndEn from './event.end.en.mdx'
import eventEndRu from './event.end.ru.mdx'
import eventStartEn from './event.start.en.mdx'
import eventStartRu from './event.start.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'
import motionFadeEn from './motionFade.en.mdx'
import motionFadeRu from './motionFade.ru.mdx'
import slotsEn from './slots.en.mdx'
import slotsRu from './slots.ru.mdx'
import vModelEn from './v-model.en.mdx'
import vModelRu from './v-model.ru.mdx'

/**
 * MDX files for MotionFade component
 *
 * MDX файлы для компонента MotionFade
 */
export const wikiMdxMotionFade: StorybookComponentsMdxItem = {
  name: 'MotionFade',
  descriptions: {
    'animationSize': {
      en: animationSizeEn,
      ru: animationSizeRu
    },
    'event.end': {
      en: eventEndEn,
      ru: eventEndRu
    },
    'event.start': {
      en: eventStartEn,
      ru: eventStartRu
    },
    'expose': {
      en: exposeEn,
      ru: exposeRu
    },
    'motionFade': {
      en: motionFadeEn,
      ru: motionFadeRu
    },
    'slots': {
      en: slotsEn,
      ru: slotsRu
    },
    'v-model': {
      en: vModelEn,
      ru: vModelRu
    }
  }
}
