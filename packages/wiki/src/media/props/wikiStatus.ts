import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiStatus object contains common properties for all components in the status category
 *
 * Объект wikiStatus содержит общие свойства для всех компонентов в категории статус
 */
export const wikiStatus: StorybookArgsToList = {
  active: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Sets the element to an active state',
        ru: 'Переводит элемент в активное состояние'
      }
    },
    hide: true
  },
  cancelShow: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Used only when cancel=auto: allows showing cancel (обычно при наличии значения). Ignored for always.',
        ru: 'Работает только при cancel=auto: разрешает показ (обычно при значении). Игнорируется для always.'
      }
    },
    hide: true
  },
  disabled: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Sets the element to an inactive state',
        ru: 'Переводит элемент в неактивное состояние'
      }
    },
    isDemo: true,
    hide: true
  },
  error: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Sets the element to an error state',
        ru: 'Переводит элемент в состояние ошибки'
      }
    },
    isDemo: true
  },
  focus: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Visual focus state',
        ru: 'Визуальное состояние фокуса'
      }
    },
    isDemo: true,
    hide: true
  },
  forceShow: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Forces the display of the element regardless of other conditions',
        ru: 'Принудительно отображает элемент независимо от других условий'
      }
    },
    hide: true
  },
  hide: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Hides the element',
        ru: 'Скрывает элемент'
      }
    },
    hide: true
  },
  isValue: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Indicates that the control has a value and adjusts visuals (e.g., floating label)',
        ru: 'Указывает, что у элемента есть значение, и корректирует визуальное состояние (например, плавающая метка)'
      }
    },
    hide: true
  },
  loading: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Sets the element to a loading state. Supports boolean or ProgressProps object; when passing an object, always include `visible: true` (e.g. `{ visible: true, circular: true }`)',
        ru: 'Переводит элемент в состояние загрузки. Поддерживает boolean или объект ProgressProps; при передаче объекта обязательно указывайте `visible: true` (например, `{ visible: true, circular: true }`)'
      }
    },
    isDemo: true,
    hide: true
  },
  open: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Sets the element to an open state',
        ru: 'Переводит элемент в открытое состояние'
      }
    },
    hide: true
  },
  readonly: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Read-only state of the element',
        ru: 'Состояние только для чтения элемента'
      }
    },
    hide: true
  },
  selected: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Selected state of the element',
        ru: 'Состояние выбора элемента'
      }
    },
    isDemo: true,
    hide: true
  },
  status: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.status,
      type: 'string',
      options: [],
      description: {
        en: 'Current status or state of the component',
        ru: 'Текущий статус или состояние компонента'
      }
    },
    hide: true
  },
  success: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Sets the element to a success state',
        ru: 'Переводит элемент в состояние успеха'
      }
    },
    isDemo: true
  },
  turn: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Rotates the element by 180 degrees',
        ru: 'Поворачивает элемент на 180 градусов'
      }
    },
    isDemo: true,
    hide: true
  },
  validation: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Validation status of the component',
        ru: 'Статус валидации компонента'
      }
    },
    hide: true
  },
  visible: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Controls the visibility of the component',
        ru: 'Управляет видимостью компонента'
      }
    },
    hide: true
  },
  warning: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Sets the element to a non-blocking warning state without failing form validation',
        ru: 'Переводит элемент в состояние предупреждения без блокировки валидации формы'
      }
    },
    isDemo: true,
    hide: true
  }
}
