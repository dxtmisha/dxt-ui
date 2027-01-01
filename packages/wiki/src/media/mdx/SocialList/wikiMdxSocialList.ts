import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import socialListEn from './socialList.en.mdx'
import socialListRu from './socialList.ru.mdx'
import socialListItemAttrsEn from './itemAttrs.en.mdx'
import socialListItemAttrsRu from './itemAttrs.ru.mdx'

/**
 * MDX files for SocialList component
 *
 * MDX файлы для компонента SocialList
 */
export const wikiMdxSocialList: StorybookComponentsMdxItem = {
  name: 'SocialList',
  descriptions: {
    socialList: {
      en: socialListEn,
      ru: socialListRu
    },
    itemAttrs: {
      en: socialListItemAttrsEn,
      ru: socialListItemAttrsRu
    }
  }
}
