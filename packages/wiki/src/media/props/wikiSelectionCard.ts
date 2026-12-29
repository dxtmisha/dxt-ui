import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiSelectionCard object contains descriptions of all properties for the SelectionCard component
 *
 * Объект wikiSelectionCard содержит описание всех свойств для компонента SelectionCard
 */
export const wikiSelectionCard: StorybookArgsToList = {
  'selectionCard.value': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Boolean checked state in standalone mode',
        ru: 'Булево состояние выбора в автономном режиме'
      }
    },
    hide: true
  },
  'selectionCard.modelValue': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Boolean state bound via v-model in standalone mode',
        ru: 'Булево состояние, связанное через v-model'
      }
    },
    hide: true
  },
  'selectionCard.selected': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string', 'number', 'array'],
      description: {
        en: 'Active group value (scalar for radio, array for checkbox group)',
        ru: 'Выбранное значение группы (строка/число для radio, массив для checkbox)'
      }
    },
    hide: true
  },
  'selectionCard.modelSelected': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string', 'number', 'array'],
      description: {
        en: 'Group selection state bound via v-model:selected',
        ru: 'Состояние группового выбора через v-model:selected'
      }
    },
    hide: true
  },
  'selectionCard.valueVariant': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string', 'number'],
      description: {
        en: 'Unique option value representing this card in group mode',
        ru: 'Значение варианта, представляющее карточку в группе'
      }
    }
  },
  'selectionCard.name': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: ['string'],
      description: {
        en: 'Native HTML name attribute for the hidden radio or checkbox input',
        ru: 'Нативный атрибут name для скрытого поля radio или checkbox'
      }
    }
  },
  'selectionCard.multiple': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Enables checkbox semantics and array-based multi-selection',
        ru: 'Включает семантику чекбокса и множественный выбор массива значений'
      }
    }
  },
  'selectionCard.caption': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      type: ['string'],
      description: {
        en: 'Short secondary caption rendered below the description',
        ru: 'Краткая дополнительная подпись под описанием'
      }
    }
  },
  'selectionCard.meta': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      type: ['string'],
      description: {
        en: 'Trailing metadata aligned to the header end (such as price or ETA)',
        ru: 'Метаданные справа в заголовке (например, цена или срок доставки)'
      }
    }
  },
  'selectionCard.badge': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      type: ['string', 'number', 'object'],
      description: {
        en: 'Optional badge label or configuration object shown in the header',
        ru: 'Необязательный бейдж или объект настроек в заголовке'
      }
    }
  },
  'selectionCard.badgeAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes passed to the embedded Badge component',
        ru: 'Дополнительные атрибуты для встроенного компонента Badge'
      }
    },
    hide: true
  },
  'selectionCard.indicatorHide': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Hides the visual radio or checkbox indicator while preserving native semantics',
        ru: 'Скрывает визуальный индикатор radio/checkbox с сохранением нативной семантики'
      }
    }
  },
  'selectionCard.indicatorPosition': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['start', 'end'],
      description: {
        en: 'Places the radio or checkbox indicator at the start or end edge',
        ru: 'Размещает индикатор radio/checkbox в начале или в конце карточки'
      }
    }
  },
  'selectionCard.horizontal': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Vertically centers card content with the indicator for single-row options',
        ru: 'Выравнивает содержимое по центру по вертикали относительно индикатора'
      }
    }
  },
  'selectionCard.compact': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Reduces internal card padding and gaps',
        ru: 'Уменьшает внутренние отступы карточки'
      }
    }
  },
  'selectionCard.block': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Expands the card to fill the full width of its container',
        ru: 'Растягивает карточку на всю ширину контейнера'
      }
    }
  },
  'selectionCard.invalid': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Applies invalid styling and sets aria-invalid on the native input',
        ru: 'Применяет оформление ошибки и выставляет aria-invalid на input'
      }
    }
  }
}
