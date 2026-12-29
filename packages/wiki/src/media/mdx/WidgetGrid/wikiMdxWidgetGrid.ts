import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import widgetGridAdaptiveEn from './adaptive.en.mdx'
import widgetGridAdaptiveRu from './adaptive.ru.mdx'
import widgetGridCollisionEn from './collision.en.mdx'
import widgetGridCollisionRu from './collision.ru.mdx'
import widgetGridEditingEn from './editing.en.mdx'
import widgetGridEditingRu from './editing.ru.mdx'
import widgetGridEventChangeEn from './event.change.en.mdx'
import widgetGridEventChangeRu from './event.change.ru.mdx'
import widgetGridExposeEn from './expose.en.mdx'
import widgetGridExposeRu from './expose.ru.mdx'
import widgetGridModeEn from './mode.en.mdx'
import widgetGridModeRu from './mode.ru.mdx'
import widgetGridSizeEn from './size.en.mdx'
import widgetGridSizeRu from './size.ru.mdx'
import widgetGridSlotsEn from './slots.en.mdx'
import widgetGridSlotsRu from './slots.ru.mdx'
import widgetGridVModelEn from './vModel.en.mdx'
import widgetGridVModelRu from './vModel.ru.mdx'
import widgetGridEn from './widgetGrid.en.mdx'
import widgetGridRu from './widgetGrid.ru.mdx'

/**
 * MDX files for WidgetGrid component
 *
 * MDX файлы для компонента WidgetGrid
 */
export const wikiMdxWidgetGrid: StorybookComponentsMdxItem = {
  name: 'WidgetGrid',
  descriptions: {
    'widgetGrid': {
      en: widgetGridEn,
      ru: widgetGridRu
    },
    'vModel': {
      en: widgetGridVModelEn,
      ru: widgetGridVModelRu
    },
    'mode': {
      en: widgetGridModeEn,
      ru: widgetGridModeRu
    },
    'size': {
      en: widgetGridSizeEn,
      ru: widgetGridSizeRu
    },
    'adaptive': {
      en: widgetGridAdaptiveEn,
      ru: widgetGridAdaptiveRu
    },
    'editing': {
      en: widgetGridEditingEn,
      ru: widgetGridEditingRu
    },
    'collision': {
      en: widgetGridCollisionEn,
      ru: widgetGridCollisionRu
    },
    'event.change': {
      en: widgetGridEventChangeEn,
      ru: widgetGridEventChangeRu
    },
    'expose': {
      en: widgetGridExposeEn,
      ru: widgetGridExposeRu
    },
    'slots': {
      en: widgetGridSlotsEn,
      ru: widgetGridSlotsRu
    }
  }
}
