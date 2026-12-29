import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiQuantity object contains descriptions of all properties for the Quantity component
 *
 * Объект wikiQuantity содержит описание всех свойств для компонента Quantity
 */
export const wikiQuantity: StorybookArgsToList = {
  'quantity.value': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Current quantity value',
        ru: 'Текущее значение количества'
      }
    },
    hide: true
  },
  'quantity.modelValue': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Quantity value bound via v-model',
        ru: 'Значение количества, связанное через v-model'
      }
    },
    hide: true
  },
  'quantity.min': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Minimum allowed positive quantity',
        ru: 'Минимально допустимое положительное количество'
      }
    },
    hide: true
  },
  'quantity.max': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Maximum allowed quantity',
        ru: 'Максимально допустимое количество'
      }
    },
    hide: true
  },
  'quantity.step': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Step size for increment and decrement (supports decimals)',
        ru: 'Шаг увеличения и уменьшения (поддерживает дробные значения)'
      }
    },
    hide: true
  },
  'quantity.unit': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Measurement unit code passed to FormattedNumber (e.g. kilogram, gram)',
        ru: 'Код единицы измерения для FormattedNumber (например, kilogram, gram)'
      }
    },
    hide: true
  },
  'quantity.prefix': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Text before the quantity value',
        ru: 'Текст перед значением количества'
      }
    },
    hide: true
  },
  'quantity.suffix': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Text after the quantity value (e.g. kg, pcs)',
        ru: 'Текст после значения количества (например, кг, шт)'
      }
    },
    hide: true
  },
  'quantity.removable': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Allows dropping the quantity to zero and displays the delete icon at the last step',
        ru: 'Разрешает сброс количества в ноль и показывает иконку удаления на последнем шаге'
      }
    },
    hide: true
  },
  'quantity.alwaysOpen': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Keeps the minus and plus controls visible even when the value is zero',
        ru: 'Оставляет кнопки «− / +» видимыми даже при нулевом значении'
      }
    },
    hide: true
  },
  'quantity.editable': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Enables manual numeric input via keyboard in the value area',
        ru: 'Включает ручной ввод числа с клавиатуры в области значения'
      }
    },
    hide: true
  },
  'quantity.block': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Stretches the component to the full width of its container',
        ru: 'Растягивает компонент на всю ширину контейнера'
      }
    },
    hide: true
  },
  'quantity.labelHide': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Hides the visible label on the collapsed add-to-cart button while preserving aria-label',
        ru: 'Скрывает видимый текст на кнопке добавления в корзину, сохраняя его в aria-label'
      }
    },
    hide: true
  },
  'quantity.iconAdd': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Icon of the add-to-cart button',
        ru: 'Иконка кнопки добавления в корзину'
      }
    },
    hide: true
  },
  'quantity.iconDecrement': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Icon of the decrement button',
        ru: 'Иконка кнопки уменьшения'
      }
    },
    hide: true
  },
  'quantity.iconDelete': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Icon of the decrement button at the remove threshold',
        ru: 'Иконка кнопки уменьшения на границе удаления'
      }
    },
    hide: true
  },
  'quantity.iconIncrement': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Icon of the increment button',
        ru: 'Иконка кнопки увеличения'
      }
    },
    hide: true
  },
  'quantity.buttonAddAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the add-to-cart button',
        ru: 'Дополнительные атрибуты кнопки добавления в корзину'
      }
    },
    hide: true
  },
  'quantity.buttonDecrementAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the decrement/delete button',
        ru: 'Дополнительные атрибуты кнопки уменьшения/удаления'
      }
    },
    hide: true
  },
  'quantity.buttonIncrementAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the increment button',
        ru: 'Дополнительные атрибуты кнопки увеличения'
      }
    },
    hide: true
  },
  'quantity.formattedNumberAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the embedded FormattedNumber component',
        ru: 'Дополнительные атрибуты встроенного компонента FormattedNumber'
      }
    },
    hide: true
  },
  'quantity.inputMode': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.attributes,
      type: ['string'],
      options: ['numeric', 'decimal', 'text', 'tel', 'none', 'url', 'email', 'search'],
      description: {
        en: 'Mobile virtual keyboard mode for editable input (auto-detected as numeric or decimal by default)',
        ru: 'Режим мобильной виртуальной клавиатуры для поля ввода (по умолчанию numeric или decimal)'
      }
    },
    hide: true
  },
  'quantity.maskAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes for the embedded Mask component in editable mode',
        ru: 'Дополнительные атрибуты встроенного компонента Mask в редактируемом режиме'
      }
    },
    hide: true
  },
  'quantity.textAddToCart': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      type: ['string'],
      description: {
        en: 'Text of the collapsed add-to-cart button',
        ru: 'Текст свёрнутой кнопки добавления в корзину'
      }
    },
    hide: true
  },
  'quantity.textQuantity': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      type: ['string'],
      description: {
        en: 'Accessible label for the quantity group and editable spinbutton',
        ru: 'Доступная подпись группы количества и поля ввода spinbutton'
      }
    },
    hide: true
  }
}
