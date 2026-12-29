import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiProductCard object contains descriptions of all properties for the ProductCard component
 *
 * Объект wikiProductCard содержит описание всех свойств для компонента ProductCard
 */
export const wikiProductCard: StorybookArgsToList = {
  'productCard.brand': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Brand or category above the title',
        ru: 'Бренд или категория над названием'
      }
    },
    hide: true
  },
  'productCard.stock': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Availability text',
        ru: 'Текст о наличии'
      }
    },
    hide: true
  },
  'productCard.brandHide': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Hides the brand',
        ru: 'Скрывает бренд'
      }
    },
    hide: true
  },
  'productCard.ratingHide': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Hides the rating',
        ru: 'Скрывает рейтинг'
      }
    },
    hide: true
  },
  'productCard.stockHide': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Hides the availability text',
        ru: 'Скрывает текст о наличии'
      }
    },
    hide: true
  },
  'productCard.schema': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Add schema.org microdata',
        ru: 'Добавить микроразметку schema.org'
      }
    },
    hide: true
  },
  'productCard.price': {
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
  'productCard.priceOld': {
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
  'productCard.rating': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Rating value',
        ru: 'Значение рейтинга'
      }
    },
    hide: true
  },
  'productCard.ratingCount': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Number of reviews',
        ru: 'Количество отзывов'
      }
    },
    hide: true
  },
  'productCard.horizontal': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Media on the side',
        ru: 'Медиа сбоку'
      }
    },
    hide: true
  },
  'productCard.stretched': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'The whole card follows the title link',
        ru: 'Вся карточка ведёт по ссылке названия'
      }
    },
    hide: true
  },
  'productCard.unavailable': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Marks the product as unavailable',
        ru: 'Помечает товар как недоступный'
      }
    },
    hide: true
  }
}
