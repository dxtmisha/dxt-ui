import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiSwatch object contains descriptions of all properties for the Swatch component
 *
 * Объект wikiSwatch содержит описание всех свойств для компонента Swatch
 */
export const wikiSwatch: StorybookArgsToList = {
  'swatch.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string', 'number', 'array'],
      description: {
        en: 'Currently selected swatch value or array of values',
        ru: 'Текущее выбранное значение или массив значений'
      }
    },
    hide: true
  },
  'swatch.modelValue': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string', 'number', 'array'],
      description: {
        en: 'Selected value bound via v-model',
        ru: 'Выбранное значение, связанное через v-model'
      }
    },
    hide: true
  },
  'swatch.items': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      type: ['SwatchItem[]'],
      description: {
        en: 'Available color, texture, size, or pack options',
        ru: 'Доступные варианты цвета, текстуры, размера или фасовки'
      }
    },
    hide: true
  },
  'swatch.multiple': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Enables multi-selection returning an array of values',
        ru: 'Включает множественный выбор с массивом значений'
      }
    }
  },
  'swatch.allowEmpty': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Allows clearing the active single selection by clicking it again',
        ru: 'Разрешает сбрасывать выбранный одиночный вариант повторным кликом'
      }
    }
  },
  'swatch.selectedLabelShow': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.text,
      type: ['boolean'],
      description: {
        en: 'Displays the active option label next to the group heading',
        ru: 'Отображает название выбранного варианта рядом с заголовком группы'
      }
    }
  },
  'swatch.allowOutOfStockClick': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Allows clicking out-of-stock swatches for preview or notify flows',
        ru: 'Разрешает клик по отсутствующим вариантам (например, для просмотра фото)'
      }
    }
  },
  'swatch.shape': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['circle', 'rounded', 'square', 'pill'],
      description: {
        en: 'Shape preset for swatch tiles and text option pills',
        ru: 'Форма образцов цвета и текстовых пилюль размеров'
      }
    }
  },
  'swatch.wrap': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Wraps swatches across multiple lines instead of horizontal scrolling',
        ru: 'Переносит образцы на новые строки вместо горизонтальной прокрутки'
      }
    }
  },
  'swatch.iconCheck': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Checkmark icon rendered over selected visual swatches',
        ru: 'Иконка галочки поверх выбранных цветных и фото-образцов'
      }
    },
    hide: true
  },
  'swatch.imageAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes passed to embedded Image components',
        ru: 'Дополнительные атрибуты для встроенных компонентов Image'
      }
    },
    hide: true
  },
  'swatch.iconAttrs': {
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
