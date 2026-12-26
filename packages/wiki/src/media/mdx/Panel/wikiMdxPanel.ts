import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import dividerEn from './divider.en.mdx'
import dividerRu from './divider.ru.mdx'
import panelEn from './panel.en.mdx'
import panelRu from './panel.ru.mdx'

/**
 * MDX files for Panel component
 *
 * MDX файлы для компонента Panel
 */
export const wikiMdxPanel: StorybookComponentsMdxItem = {
  name: 'Panel',
  descriptions: {
    divider: {
      en: dividerEn,
      ru: dividerRu
    },
    panel: {
      en: panelEn,
      ru: panelRu
    }
  }
}
