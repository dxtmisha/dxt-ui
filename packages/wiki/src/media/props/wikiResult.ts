import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiResult object contains descriptions of all properties for the Result component
 *
 * Объект wikiResult содержит описание всех свойств для компонента Result
 */
export const wikiResult: StorybookArgsToList = {
  'result.status': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.status,
      type: ['string'],
      options: ['success', 'error', 'warning', 'info', 'empty'],
      description: {
        en: 'Semantic status theme, default icon, and ARIA live role',
        ru: 'Семантический статус, иконка по умолчанию и ARIA-роль'
      }
    }
  },
  'result.subtitle': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      type: ['string'],
      description: {
        en: 'Optional secondary heading displayed below the main title',
        ru: 'Дополнительный подзаголовок под основным заголовком'
      }
    }
  },
  'result.compact': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Uses tighter vertical padding and smaller media spacing',
        ru: 'Уменьшает вертикальные отступы для компактных контейнеров'
      }
    }
  },
  'result.bordered': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Wraps the result block in a bordered surface card',
        ru: 'Оформляет блок результата в виде карточки с рамкой'
      }
    }
  },
  'result.iconSuccess': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Default icon shown when status is success',
        ru: 'Иконка по умолчанию для статуса success'
      }
    },
    hide: true
  },
  'result.iconError': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Default icon shown when status is error',
        ru: 'Иконка по умолчанию для статуса error'
      }
    },
    hide: true
  },
  'result.iconWarning': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Default icon shown when status is warning',
        ru: 'Иконка по умолчанию для статуса warning'
      }
    },
    hide: true
  },
  'result.iconInfo': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Default icon shown when status is info',
        ru: 'Иконка по умолчанию для статуса info'
      }
    },
    hide: true
  },
  'result.iconEmpty': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Default icon shown when status is empty',
        ru: 'Иконка по умолчанию для статуса empty'
      }
    },
    hide: true
  }
}
