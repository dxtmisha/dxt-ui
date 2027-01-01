import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import socialItemEn from './socialItem.en.mdx'
import socialItemRu from './socialItem.ru.mdx'
import socialItemLabelEn from './label.en.mdx'
import socialItemLabelRu from './label.ru.mdx'
import socialItemHrefEn from './href.en.mdx'
import socialItemHrefRu from './href.ru.mdx'

/**
 * MDX files for SocialItem component
 *
 * MDX файлы для компонента SocialItem
 */
export const wikiMdxSocialItem: StorybookComponentsMdxItem = {
  name: 'SocialItem',
  descriptions: {
    socialItem: {
      en: socialItemEn,
      ru: socialItemRu
    },
    label: {
      en: socialItemLabelEn,
      ru: socialItemLabelRu
    },
    href: {
      en: socialItemHrefEn,
      ru: socialItemHrefRu
    }
  }
}
