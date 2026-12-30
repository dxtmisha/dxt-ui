import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import descriptionsEn from './descriptions.en.mdx'
import descriptionsRu from './descriptions.ru.mdx'
import descriptionsLayoutEn from './layout.en.mdx'
import descriptionsLayoutRu from './layout.ru.mdx'
import descriptionsStylesEn from './styles.en.mdx'
import descriptionsStylesRu from './styles.ru.mdx'
import descriptionsCopyableEn from './copyable.en.mdx'
import descriptionsCopyableRu from './copyable.ru.mdx'
import descriptionsEventCopyEn from './event.copy.en.mdx'
import descriptionsEventCopyRu from './event.copy.ru.mdx'
import descriptionsSlotEn from './slot.en.mdx'
import descriptionsSlotRu from './slot.ru.mdx'

/**
 * MDX files for Descriptions component
 *
 * MDX файлы для компонента Descriptions
 */
export const wikiMdxDescriptions: StorybookComponentsMdxItem = {
  name: 'Descriptions',
  descriptions: {
    'descriptions': {
      en: descriptionsEn,
      ru: descriptionsRu
    },
    'layout': {
      en: descriptionsLayoutEn,
      ru: descriptionsLayoutRu
    },
    'styles': {
      en: descriptionsStylesEn,
      ru: descriptionsStylesRu
    },
    'copyable': {
      en: descriptionsCopyableEn,
      ru: descriptionsCopyableRu
    },
    'event.copy': {
      en: descriptionsEventCopyEn,
      ru: descriptionsEventCopyRu
    },
    'slot': {
      en: descriptionsSlotEn,
      ru: descriptionsSlotRu
    }
  }
}
