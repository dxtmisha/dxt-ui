import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of all properties for the CartItem component
 *
 * Описания всех свойств компонента CartItem
 */
export const wikiCartItem: StorybookArgsToList = {
  'cartItem.meta': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Weight, package size, or short variant metadata',
        ru: 'Вес, фасовка или краткие метаданные варианта'
      }
    },
    hide: true
  },
  'cartItem.status': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.status,
      type: ['string'],
      description: {
        en: 'Availability or status text (defaults to unavailable label when unavailable is true)',
        ru: 'Текст статуса или наличия (при unavailable используется текст по умолчанию)'
      }
    },
    hide: true
  },
  'cartItem.unit': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Unit suffix displayed in read-only static quantity mode',
        ru: 'Суффикс единицы измерения для статичного количества в режиме readonly'
      }
    },
    hide: true
  },
  'cartItem.selectable': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Displays a selection checkbox in the leading slot',
        ru: 'Отображает чекбокс выбора в левой области'
      }
    },
    hide: true
  },
  'cartItem.removable': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Displays the remove action button when not readonly',
        ru: 'Отображает кнопку удаления в редактируемом режиме'
      }
    },
    hide: true
  },
  'cartItem.favoriteShow': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Displays the favorite toggle button',
        ru: 'Отображает кнопку добавления в избранное'
      }
    },
    hide: true
  },
  'cartItem.favorite': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Whether the item is marked as favorite',
        ru: 'Отмечена ли позиция как избранная'
      }
    },
    hide: true
  },
  'cartItem.compact': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Compact layout for checkout and order summary rows',
        ru: 'Компактный режим строки для чекаута и итогов заказа'
      }
    },
    hide: true
  },
  'cartItem.unavailable': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Marks the item as out of stock or unavailable',
        ru: 'Отмечает позицию как недоступную'
      }
    },
    hide: true
  },
  'cartItem.iconDelete': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Icon for the remove button',
        ru: 'Иконка кнопки удаления'
      }
    },
    hide: true
  },
  'cartItem.iconFavorite': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Icon for the inactive favorite button',
        ru: 'Иконка неактивной кнопки избранного'
      }
    },
    hide: true
  },
  'cartItem.iconFavoriteActive': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Icon for the active favorite button',
        ru: 'Иконка активной кнопки избранного'
      }
    },
    hide: true
  },
  'cartItem.cellAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the embedded Cell component',
        ru: 'Дополнительные атрибуты встроенного компонента Cell'
      }
    },
    hide: true
  },
  'cartItem.checkboxAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the selection Checkbox',
        ru: 'Дополнительные атрибуты чекбокса выбора'
      }
    },
    hide: true
  },
  'cartItem.buttonFavoriteAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the favorite Button',
        ru: 'Дополнительные атрибуты кнопки избранного'
      }
    },
    hide: true
  },
  'cartItem.buttonRemoveAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the remove Button',
        ru: 'Дополнительные атрибуты кнопки удаления'
      }
    },
    hide: true
  },
  'cartItem.price': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Current line price',
        ru: 'Текущая цена позиции'
      }
    },
    hide: true
  },
  'cartItem.priceOld': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Previous price before discount',
        ru: 'Старая цена до скидки'
      }
    },
    hide: true
  },
  'cartItem.priceAttrs': {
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
  },
  'cartItem.quantity': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Current item quantity in the cart',
        ru: 'Текущее количество товара в корзине'
      }
    },
    hide: true
  },
  'cartItem.quantityAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the embedded Quantity component',
        ru: 'Дополнительные атрибуты встроенного компонента Quantity'
      }
    },
    hide: true
  }
}
