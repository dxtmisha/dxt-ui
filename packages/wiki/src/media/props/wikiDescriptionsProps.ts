import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiDescriptionsProps object contains descriptions of all properties for the Descriptions component
 *
 * Объект wikiDescriptionsProps содержит описание всех свойств для компонента Descriptions
 */
export const wikiDescriptionsProps: StorybookArgsToList = {
  'descriptions.items': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      type: ['DescriptionsItem[]'],
      description: {
        en: 'List of key-value specification entries to display',
        ru: 'Список записей характеристик «ключ — значение»'
      }
    },
    hide: true
  },
  'descriptions.columns': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: ['number'],
      description: {
        en: 'Number of grid columns (1 to 6)',
        ru: 'Количество колонок в сетке (от 1 до 6)'
      }
    }
  },
  'descriptions.colon': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Appends a colon after each term label',
        ru: 'Добавляет двоеточие после каждого названия характеристики'
      }
    }
  },
  'descriptions.layout': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['horizontal', 'vertical'],
      description: {
        en: 'Arranges terms and values side by side or stacked vertically',
        ru: 'Располагает названия и значения в строку или вертикально'
      }
    }
  },
  'descriptions.bordered': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Draws outer borders and row dividers around entries',
        ru: 'Добавляет внешнюю рамку и разделители между записями'
      }
    }
  },
  'descriptions.dotted': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Displays a dotted leader line connecting each term and value',
        ru: 'Отображает пунктирную линию между названием и значением'
      }
    }
  },
  'descriptions.striped': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Applies subtle alternating background striping to entries',
        ru: 'Применяет чередующуюся подсветку фона для записей'
      }
    }
  },
  'descriptions.compact': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Reduces vertical and horizontal spacing for dense tables',
        ru: 'Уменьшает отступы для компактного отображения'
      }
    }
  },
  'descriptions.iconCopy': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Icon displayed inside copy buttons',
        ru: 'Иконка кнопки копирования значения'
      }
    },
    hide: true
  },
  'descriptions.iconCopied': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Icon displayed briefly after a value is copied',
        ru: 'Иконка после успешного копирования значения'
      }
    },
    hide: true
  },
  'descriptions.iconAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes passed to embedded Icon components',
        ru: 'Дополнительные атрибуты для встроенных компонентов Icon'
      }
    },
    hide: true
  }
}
