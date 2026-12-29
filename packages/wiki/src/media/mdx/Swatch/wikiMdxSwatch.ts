import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import swatchEn from './swatch.en.mdx'
import swatchRu from './swatch.ru.mdx'
import swatchColorsAndSplitEn from './colorsAndSplit.en.mdx'
import swatchColorsAndSplitRu from './colorsAndSplit.ru.mdx'
import swatchTextAndMultipleEn from './textAndMultiple.en.mdx'
import swatchTextAndMultipleRu from './textAndMultiple.ru.mdx'
import swatchEventChangeEn from './event.change.en.mdx'
import swatchEventChangeRu from './event.change.ru.mdx'

/**
 * MDX files for Swatch component
 *
 * MDX файлы для компонента Swatch
 */
export const wikiMdxSwatch: StorybookComponentsMdxItem = {
  name: 'Swatch',
  descriptions: {
    'swatch': {
      en: swatchEn,
      ru: swatchRu
    },
    'colorsAndSplit': {
      en: swatchColorsAndSplitEn,
      ru: swatchColorsAndSplitRu
    },
    'textAndMultiple': {
      en: swatchTextAndMultipleEn,
      ru: swatchTextAndMultipleRu
    },
    'event.change': {
      en: swatchEventChangeEn,
      ru: swatchEventChangeRu
    }
  }
}
