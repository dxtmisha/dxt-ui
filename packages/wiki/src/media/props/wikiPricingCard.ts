import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiPricingCard object contains descriptions of all properties for the PricingCard component
 *
 * Объект wikiPricingCard содержит описание всех свойств для компонента PricingCard
 */
export const wikiPricingCard: StorybookArgsToList = {
  'pricingCard.features': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: ['(string | PricingCardFeature)[]'],
      description: {
        en: 'Features of the plan; `included: false` marks a missing one',
        ru: 'Возможности тарифа; `included: false` помечает отсутствующую'
      }
    },
    hide: true
  },
  'pricingCard.period': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string', 'number'],
      description: {
        en: 'Billing period after the price, e.g. "/ month"',
        ru: 'Период оплаты после цены, например "/ месяц"'
      }
    },
    hide: true
  },
  'pricingCard.iconIncluded': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Icon of an included feature',
        ru: 'Иконка входящей возможности'
      }
    },
    hide: true
  },
  'pricingCard.iconExcluded': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Icon of a missing feature',
        ru: 'Иконка отсутствующей возможности'
      }
    },
    hide: true
  },
  'pricingCard.textNotIncluded': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Hidden text before a missing feature, read by screen readers',
        ru: 'Скрытый текст перед отсутствующей возможностью для программ чтения с экрана'
      }
    },
    hide: true
  },
  'pricingCard.tagHeader': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      description: {
        en: 'HTML tag of the plan name, h3 by default',
        ru: 'HTML-тег названия тарифа, по умолчанию h3'
      }
    },
    hide: true
  },
  'pricingCard.featured': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Highlights the recommended plan',
        ru: 'Выделяет рекомендуемый тариф'
      }
    }
  },
  'pricingCard.align': {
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
  },
  'pricingCard.priceOld': {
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
  'pricingCard.priceAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the embedded Price component',
        ru: 'Дополнительные атрибуты встроенного компонента Price'
      }
    },
    hide: true
  }
}
