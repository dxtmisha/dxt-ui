import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiPrice object contains descriptions of all properties for the Price component
 *
 * Объект wikiPrice содержит описание всех свойств для компонента Price
 */
export const wikiPrice: StorybookArgsToList = {
  'price.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Current price',
        ru: 'Текущая цена'
      }
    },
    hide: true
  },
  'price.valueOld': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Price before the discount',
        ru: 'Цена до скидки'
      }
    },
    hide: true
  },
  'price.discountHide': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Hides the discount',
        ru: 'Скрывает скидку'
      }
    },
    hide: true
  },
  'price.prefix': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Text before the price',
        ru: 'Текст перед ценой'
      }
    },
    hide: true
  },
  'price.suffix': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Text after the price',
        ru: 'Текст после цены'
      }
    },
    hide: true
  },
  'price.adaptive': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.adaptive,
      type: 'string',
      options: ['full', 'oldBelowAlways', 'oldBelowSm', 'oldBelowMd', 'oldBelowLg', 'oldBelowXl', 'oldBelow2xl'],
      description: {
        en: 'Moves the old price below the current one, always or by screen width',
        ru: 'Переносит старую цену под текущую всегда или по ширине экрана'
      }
    },
    hide: true
  },
  'price.container': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.adaptive,
      type: 'string',
      options: ['oldBelowSm', 'oldBelowMd', 'oldBelowLg', 'oldBelowXl', 'oldBelow2xl'],
      description: {
        en: 'Moves the old price below the current one by the parent container width (@container)',
        ru: 'Переносит старую цену под текущую по ширине родительского контейнера (@container)'
      }
    },
    hide: true
  },
  'price.vertical': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Places the parts in a column',
        ru: 'Располагает части столбиком'
      }
    },
    hide: true
  }
}
