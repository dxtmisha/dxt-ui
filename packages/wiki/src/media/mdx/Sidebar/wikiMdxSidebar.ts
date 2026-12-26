import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import sidebarEn from './sidebar.en.mdx'
import sidebarRu from './sidebar.ru.mdx'
import sidebarEventOpenEn from './event.open.en.mdx'
import sidebarEventOpenRu from './event.open.ru.mdx'
import sidebarExposeEn from './expose.en.mdx'
import sidebarExposeRu from './expose.ru.mdx'
import sidebarSideEn from './side.en.mdx'
import sidebarSideRu from './side.ru.mdx'
import sidebarStaticEn from './static.en.mdx'
import sidebarStaticRu from './static.ru.mdx'

/**
 * MDX files for Sidebar component
 *
 * MDX файлы для компонента Sidebar
 */
export const wikiMdxSidebar: StorybookComponentsMdxItem = {
  name: 'Sidebar',
  descriptions: {
    'sidebar': {
      en: sidebarEn,
      ru: sidebarRu
    },
    'event.open': {
      en: sidebarEventOpenEn,
      ru: sidebarEventOpenRu
    },
    'expose': {
      en: sidebarExposeEn,
      ru: sidebarExposeRu
    },
    'side': {
      en: sidebarSideEn,
      ru: sidebarSideRu
    },
    'static': {
      en: sidebarStaticEn,
      ru: sidebarStaticRu
    }
  }
}
