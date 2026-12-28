import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import widgetAdaptiveEn from './adaptive.en.mdx'
import widgetAdaptiveRu from './adaptive.ru.mdx'
import widgetEditingEn from './editing.en.mdx'
import widgetEditingRu from './editing.ru.mdx'
import widgetPlacementEn from './placement.en.mdx'
import widgetPlacementRu from './placement.ru.mdx'
import widgetEn from './widget.en.mdx'
import widgetRu from './widget.ru.mdx'

/**
 * MDX files for Widget component
 *
 * MDX файлы для компонента Widget
 */
export const wikiMdxWidget: StorybookComponentsMdxItem = {
  name: 'Widget',
  descriptions: {
    widget: {
      en: widgetEn,
      ru: widgetRu
    },
    placement: {
      en: widgetPlacementEn,
      ru: widgetPlacementRu
    },
    adaptive: {
      en: widgetAdaptiveEn,
      ru: widgetAdaptiveRu
    },
    editing: {
      en: widgetEditingEn,
      ru: widgetEditingRu
    }
  }
}
