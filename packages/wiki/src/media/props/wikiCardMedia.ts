import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiCardMedia object contains descriptions of all properties for the CardMedia component
 *
 * Объект wikiCardMedia содержит описание всех свойств для компонента CardMedia
 */
export const wikiCardMedia: StorybookArgsToList = {
  'cardMedia.inheritRounded': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Takes the corner rounding of the parent element',
        ru: 'Берёт скругление углов у родительского элемента'
      }
    },
    hide: true
  },
  'cardMedia.autoplayOnHover': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: 'boolean | number',
      description: {
        en: 'Plays the carousel while hovered, a number sets the interval in ms',
        ru: 'Проигрывает карусель при наведении, число задаёт интервал в мс'
      }
    },
    hide: true
  },
  'cardMedia.badgesDirection': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      type: ['vertical', 'horizontal'],
      description: {
        en: 'Direction of the badges',
        ru: 'Направление бейджей'
      }
    },
    hide: true
  },
  'cardMedia.badges': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: ['array'],
      description: {
        en: 'Badges over the media',
        ru: 'Бейджи поверх медиа'
      }
    },
    hide: true
  }
}
