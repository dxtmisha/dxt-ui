import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import classesSquareEn from './classesSquare.en.mdx'
import classesSquareRu from './classesSquare.ru.mdx'
import draggableWrapperEn from './draggableWrapper.en.mdx'
import draggableWrapperRu from './draggableWrapper.ru.mdx'
import eventDropEn from './event.drop.en.mdx'
import eventDropRu from './event.drop.ru.mdx'
import eventPositionEn from './event.position.en.mdx'
import eventPositionRu from './event.position.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'
import instructionEn from './instruction.en.mdx'
import instructionRu from './instruction.ru.mdx'

/**
 * MDX files for DraggableWrapper component
 *
 * MDX файлы для компонента DraggableWrapper
 */
export const wikiMdxDraggableWrapper: StorybookComponentsMdxItem = {
  name: 'DraggableWrapper',
  descriptions: {
    'classesSquare': {
      en: classesSquareEn,
      ru: classesSquareRu
    },
    'draggableWrapper': {
      en: draggableWrapperEn,
      ru: draggableWrapperRu
    },
    'event.drop': {
      en: eventDropEn,
      ru: eventDropRu
    },
    'event.position': {
      en: eventPositionEn,
      ru: eventPositionRu
    },
    'expose': {
      en: exposeEn,
      ru: exposeRu
    },
    'instruction': {
      en: instructionEn,
      ru: instructionRu
    }
  }
}
