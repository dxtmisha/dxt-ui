import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import figureEn from './figure.en.mdx'
import figureRu from './figure.ru.mdx'
import figureSlotsEn from './slots.en.mdx'
import figureSlotsRu from './slots.ru.mdx'

/**
 * MDX files for Figure component
 *
 * MDX файлы для компонента Figure
 */
export const wikiMdxFigure: StorybookComponentsMdxItem = {
  name: 'Figure',
  descriptions: {
    figure: {
      en: figureEn,
      ru: figureRu
    },
    slots: {
      en: figureSlotsEn,
      ru: figureSlotsRu
    }
  }
}
