import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'
import { wikiTabsNavigation } from './wikiTabsNavigation.ts'

/**
 * The wikiValue object contains common properties for all components in the value category
 *
 * Объект wikiValue содержит общие свойства для всех компонентов в категории значение
 */
export const wikiValue: StorybookArgsToList = {
  badge: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Badge text or value to display',
        ru: 'Текст или значение значка для отображения'
      }
    },
    isDemo: true,
    demo: '123'
  },
  badgeDot: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Display badge as a dot indicator',
        ru: 'Отображать значок как точечный индикатор'
      }
    },
    isDemo: true,
    hide: true
  },
  color: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      description: {
        en: 'Custom color for the component',
        ru: 'Пользовательский цвет для компонента'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'oklch(53.2% 0.157 131.589)'
  },
  columns: {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      type: 'string[]',
      description: {
        en: 'Column index names',
        ru: 'Имена индексов колонок'
      }
    },
    hide: true
  },
  currency: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Currency code for formatting monetary values',
        ru: 'Код валюты для форматирования денежных значений'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'USD',
    demoOptions: {
      type: 'currency'
    }
  },
  count: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Total item count',
        ru: 'Общее количество элементов'
      }
    },
    hide: true
  },
  country: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Current country code (ISO 3166-1 alpha-2) for two-way binding (v-model:country)',
        ru: 'Текущий код страны (ISO 3166-1 alpha-2) для двусторонней привязки (v-model:country)'
      }
    },
    hide: true
  },
  countryDefault: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Default country code (ISO 3166-1 alpha-2)',
        ru: 'Код страны по умолчанию (ISO 3166-1 alpha-2)'
      }
    },
    hide: true
  },
  countryList: {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Filter countries by code (ISO 3166-1 alpha-2).',
        ru: 'Фильтр стран по кодам (ISO 3166-1 alpha-2).'
      }
    },
    hide: true
  },
  crop: {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      type: 'CropAreaCoordinator',
      description: {
        en: 'Initial or current crop coordinates [top, right, bottom, left]',
        ru: 'Начальные или текущие координаты кадрирования [сверху, справа, снизу, слева]'
      }
    },
    hide: true
  },
  detail: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: 'Record<string, any>',
      description: {
        en: 'Additional data is passed by the component when events are triggered',
        ru: 'Дополнительные данные, передаваемые компонентом при срабатывании событий'
      }
    },
    hide: true
  },
  digits: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Digits-only phone number value for two-way binding (v-model:digits)',
        ru: 'Значение номера телефона только из цифр для двусторонней привязки (v-model:digits)'
      }
    },
    hide: true
  },
  e164: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Phone number in E.164 format (+countryCode and digits) for two-way binding (v-model:e164)',
        ru: 'Номер телефона в формате E.164 (+код страны и цифры) для двусторонней привязки (v-model:e164)'
      }
    },
    hide: true
  },
  file: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: 'File',
      description: {
        en: 'File instance',
        ru: 'Экземпляр файла'
      }
    },
    hide: true
  },
  files: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: ['File[]', 'FileList', 'File'],
      description: {
        en: 'Selected or dropped file(s) for file input or dropzone',
        ru: 'Выбранный или перетащенный файл(ы) для файлового ввода или dropzone'
      }
    },
    hide: true
  },
  fraction: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string', 'number', 'boolean'],
      description: {
        en: 'Fraction configuration for numeric masks (digits count or special mode)',
        ru: 'Настройка дробной части для числовых масок (количество знаков или режим)'
      }
    },
    hide: true
  },
  highlight: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Text to highlight within the component content',
        ru: 'Текст для выделения в содержимом компоненте'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'abe'
  },
  highlightLengthStart: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Minimum length of highlight value to start highlighting',
        ru: 'Минимальная длина значения highlight для начала выделения'
      }
    },
    hide: true
  },
  hour: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Current hour value',
        ru: 'Текущее значение часа'
      }
    },
    isDemo: true,
    hide: true,
    demo: 10,
    demoOptions: {
      clock: true
    }
  },
  href: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'URL or link destination',
        ru: 'URL или адрес ссылки'
      }
    },
    hide: true
  },
  indeterminate: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Sets the indeterminate state',
        ru: 'Устанавливает неопределенное состояние'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      value: true
    }
  },
  minute: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Current minute value',
        ru: 'Текущее значение минут'
      }
    },
    isDemo: true,
    hide: true,
    demo: 25,
    demoOptions: {
      clock: true
    }
  },
  page: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Current page number for pagination',
        ru: 'Номер текущей страницы для пагинации'
      }
    },
    hide: true
  },
  search: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Search query string',
        ru: 'Строка поискового запроса'
      }
    },
    hide: true
  },
  second: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Current second value',
        ru: 'Текущее значение секунд'
      }
    },
    isDemo: true,
    hide: true,
    demo: 45,
    demoOptions: {
      clock: true
    }
  },
  slide: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Current slide number or identifier for accessibility',
        ru: 'Номер или идентификатор текущего слайда для доступности'
      }
    },
    isDemo: true,
    hide: true,
    demo: '1'
  },
  tabs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Tabs list or TabsNavigation properties',
        ru: 'Список вкладок или свойства TabsNavigation'
      },
      value: wikiTabsNavigation?.['tabsNavigation.list']?.options?.value
    },
    hide: true
  },
  to: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'RouteLocationRaw',
      description: {
        en: 'Navigation target or destination for the component',
        ru: 'Цель навигации или назначение для компонента'
      }
    },
    hide: true
  },
  total: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Total slides count for accessibility',
        ru: 'Общее количество слайдов для доступности'
      }
    },
    isDemo: true,
    hide: true,
    demo: '3'
  },
  unit: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Unit of measurement for formatting',
        ru: 'Единица измерения для форматирования'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'kilometer'
  },
  value: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Current value',
        ru: 'Текущее значение'
      }
    },
    hide: true
  },
  valueDefault: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string', 'number'],
      description: {
        en: 'Default value for the input field',
        ru: 'Значение по умолчанию для поля ввода'
      }
    },
    hide: true
  },
  valueVariant: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'string',
      description: {
        en: 'Variant of the value',
        ru: 'Вариант значения'
      }
    },
    hide: true
  },
  valueVariantHide: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Hides the value variant',
        ru: 'Скрывает вариант значения'
      }
    },
    hide: true
  }
}
