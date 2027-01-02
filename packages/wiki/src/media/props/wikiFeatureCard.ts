import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiFeatureCard object contains descriptions of all properties for the FeatureCard component
 *
 * Объект wikiFeatureCard содержит описание всех свойств для компонента FeatureCard
 */
export const wikiFeatureCard: StorybookArgsToList = {
  'featureCard.tagHeader': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      description: {
        en: 'HTML tag of the title, h3 by default',
        ru: 'HTML-тег заголовка, по умолчанию h3'
      }
    },
    hide: true
  },
  'featureCard.horizontal': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Places the icon at the side of the text',
        ru: 'Ставит иконку сбоку от текста'
      }
    }
  },
  'featureCard.align': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['start', 'center'],
      description: {
        en: 'Alignment of the content',
        ru: 'Выравнивание содержимого'
      }
    }
  }
}
