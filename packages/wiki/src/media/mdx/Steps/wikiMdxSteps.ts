import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import stepsEn from './steps.en.mdx'
import stepsRu from './steps.ru.mdx'
import stepsClickableEn from './clickable.en.mdx'
import stepsClickableRu from './clickable.ru.mdx'
import stepsVerticalEn from './vertical.en.mdx'
import stepsVerticalRu from './vertical.ru.mdx'
import stepsEventChangeEn from './event.change.en.mdx'
import stepsEventChangeRu from './event.change.ru.mdx'
import stepsExposeEn from './expose.en.mdx'
import stepsExposeRu from './expose.ru.mdx'
import stepsSlotEn from './slot.en.mdx'
import stepsSlotRu from './slot.ru.mdx'

/**
 * MDX files for Steps component
 *
 * MDX файлы для компонента Steps
 */
export const wikiMdxSteps: StorybookComponentsMdxItem = {
  name: 'Steps',
  descriptions: {
    'steps': {
      en: stepsEn,
      ru: stepsRu
    },
    'clickable': {
      en: stepsClickableEn,
      ru: stepsClickableRu
    },
    'vertical': {
      en: stepsVerticalEn,
      ru: stepsVerticalRu
    },
    'event.change': {
      en: stepsEventChangeEn,
      ru: stepsEventChangeRu
    },
    'expose': {
      en: stepsExposeEn,
      ru: stepsExposeRu
    },
    'slot': {
      en: stepsSlotEn,
      ru: stepsSlotRu
    }
  }
}
