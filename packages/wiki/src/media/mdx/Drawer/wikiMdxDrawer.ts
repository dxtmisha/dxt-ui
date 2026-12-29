import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import drawerEn from './drawer.en.mdx'
import drawerRu from './drawer.ru.mdx'
import drawerPositionsEn from './positions.en.mdx'
import drawerPositionsRu from './positions.ru.mdx'
import drawerVModelEn from './vModel.en.mdx'
import drawerVModelRu from './vModel.ru.mdx'
import drawerBarsAndActionsEn from './barsAndActions.en.mdx'
import drawerBarsAndActionsRu from './barsAndActions.ru.mdx'

/**
 * MDX files for Drawer component
 *
 * MDX файлы для компонента Drawer
 */
export const wikiMdxDrawer: StorybookComponentsMdxItem = {
  name: 'Drawer',
  descriptions: {
    drawer: {
      en: drawerEn,
      ru: drawerRu
    },
    positions: {
      en: drawerPositionsEn,
      ru: drawerPositionsRu
    },
    vModel: {
      en: drawerVModelEn,
      ru: drawerVModelRu
    },
    barsAndActions: {
      en: drawerBarsAndActionsEn,
      ru: drawerBarsAndActionsRu
    }
  }
}
