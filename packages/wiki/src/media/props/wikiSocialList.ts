import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiSocialList object contains properties for the SocialList component
 *
 * Объект wikiSocialList содержит свойства для компонента SocialList
 */
export const wikiSocialList: StorybookArgsToList = {
  'socialList.list': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: 'array',
      description: {
        en: 'List of social network items',
        ru: 'Список элементов социальных сетей'
      },
      value: [
        { type: 'github', value: 'dxtmisha' },
        { type: 'telegram', value: 'dxtmisha' },
        { type: 'youtube', value: '@dxtmisha' }
      ]
    },
    hide: true
  }
}
