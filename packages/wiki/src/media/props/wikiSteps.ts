import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiSteps object contains descriptions of all properties for the Steps component
 *
 * Объект wikiSteps содержит описание всех свойств для компонента Steps
 */
export const wikiSteps: StorybookArgsToList = {
  'steps.value': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number'],
      description: {
        en: 'Zero-based index of the currently active step',
        ru: 'Индекс текущего активного шага (начиная с 0)'
      }
    },
    hide: true
  },
  'steps.modelValue': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number'],
      description: {
        en: 'Active step index bound via v-model',
        ru: 'Индекс активного шага, связанный через v-model'
      }
    },
    hide: true
  },
  'steps.items': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      type: ['StepsItem[]'],
      description: {
        en: 'Ordered list of step definitions',
        ru: 'Упорядоченный список описаний шагов'
      }
    },
    hide: true
  },
  'steps.status': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.status,
      type: ['string'],
      options: ['wait', 'process', 'finish', 'error'],
      description: {
        en: 'Explicit status override applied to the active step',
        ru: 'Явное переопределение статуса текущего активного шага'
      }
    }
  },
  'steps.direction': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['horizontal', 'vertical'],
      description: {
        en: 'Lays out steps horizontally in a row or vertically in a column',
        ru: 'Располагает шаги горизонтально в строку или вертикально'
      }
    }
  },
  'steps.labelPlacement': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['horizontal', 'vertical'],
      description: {
        en: 'Places step titles beside or underneath the circular indicator',
        ru: 'Размещает подпись шага сбоку или под индикатором'
      }
    }
  },
  'steps.clickable': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Allows users to jump between steps by clicking or using arrow keys',
        ru: 'Разрешает переходить между шагами кликом или клавишами-стрелками'
      }
    }
  },
  'steps.linear': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Restricts clickable navigation to already reached steps',
        ru: 'Ограничивает переход кликом только уже пройденными шагами'
      }
    }
  },
  'steps.dot': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Replaces numbered indicators with compact dot markers',
        ru: 'Заменяет числовые индикаторы компактными точками'
      }
    }
  },
  'steps.iconFinish': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Default icon rendered inside finished steps',
        ru: 'Иконка по умолчанию для завершённых шагов'
      }
    },
    hide: true
  },
  'steps.iconError': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Default icon rendered inside steps with error status',
        ru: 'Иконка по умолчанию для шагов со статусом error'
      }
    },
    hide: true
  },
  'steps.iconAttrs': {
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
