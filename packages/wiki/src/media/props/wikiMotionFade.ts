import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of MotionFade properties
 *
 * Описания свойств MotionFade
 */
export const wikiMotionFade: StorybookArgsToList = {
  'motionFade.selected': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Selected slide',
        ru: 'Выбранный слайд'
      },
      value: 'slide1'
    },
    hide: true
  },
  'motionFade.animationSize': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Enables the size animation',
        ru: 'Включает анимацию размера'
      }
    },
    hide: true
  },
  'motionFade.inDomSlide': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'List of slides that should remain in the DOM',
        ru: 'Список слайдов, которые должны оставаться в DOM'
      }
    },
    hide: true
  }
}
