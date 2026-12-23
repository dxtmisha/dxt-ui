import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import linkEn from './link.en.mdx'
import linkRu from './link.ru.mdx'
import iconsEn from './icons.en.mdx'
import iconsRu from './icons.ru.mdx'

/**
 * MDX files for Link component
 *
 * MDX файлы для компонента Link
 */
export const wikiMdxLink: StorybookComponentsMdxItem = {
  name: 'Link',
  descriptions: {
    link: {
      en: linkEn,
      ru: linkRu
    },
    icons: {
      en: iconsEn,
      ru: iconsRu
    }
  }
}
