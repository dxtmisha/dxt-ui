import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiHero object contains descriptions of all properties for the Hero component
 *
 * Объект wikiHero содержит описание всех свойств для компонента Hero
 */
export const wikiHero: StorybookArgsToList = {
  'hero.mediaPosition': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['background', 'start', 'end', 'top', 'bottom'],
      description: {
        en: 'Position of the media relative to the content',
        ru: 'Положение медиа относительно содержимого'
      }
    }
  }
}
