import { wikiIcon } from './wikiIcon'
import { wikiInformation } from './wikiInformation'

import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiSocialItem object contains properties for the SocialItem component
 *
 * Объект wikiSocialItem содержит свойства для компонента SocialItem
 */
export const wikiSocialItem: StorybookArgsToList = {
  'socialItem.icon': {
    type: wikiIcon['icon.icon'].type,
    options: {
      ...wikiIcon['icon.icon'].options,
      value: undefined
    },
    hide: true
  },
  'socialItem.label': {
    type: wikiInformation.label.type,
    options: {
      ...wikiInformation.label.options,
      value: undefined
    },
    hide: true
  },
  'socialItem.type': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      options: ['github', 'gitlab', 'telegram', 'youtube', 'facebook', 'instagram', 'x', 'linkedin', 'zalo'],
      description: {
        en: 'Type of social network',
        ru: 'Тип социальной сети'
      },
      value: 'github'
    }
  },
  'socialItem.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Username or profile address',
        ru: 'Имя пользователя или адрес профиля'
      },
      value: 'dxtmisha'
    }
  }
}
