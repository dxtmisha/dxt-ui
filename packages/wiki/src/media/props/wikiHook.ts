import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiHook object contains common hook properties for all components
 *
 * Объект wikiHook содержит общие hook-свойства для всех компонентов
 */
export const wikiHook: StorybookArgsToList = {
  'onUpdate:center': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:center with the new map center coordinates',
        ru: 'Обработчик события update:center, вызывается с новыми координатами центра карты'
      }
    },
    hide: true
  },
  'onUpdate:compact': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:compact with the new boolean state',
        ru: 'Обработчик события update:compact, вызывается с новым булевым состоянием'
      }
    },
    hide: true
  },
  'onUpdate:coordinates': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:coordinates with the updated geographic coordinates',
        ru: 'Обработчик события update:coordinates, вызывается с обновлёнными географическими координатами'
      }
    },
    hide: true
  },
  'onUpdate:country': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:country with the active country ISO code',
        ru: 'Обработчик события update:country, вызывается с активным ISO-кодом страны'
      }
    },
    hide: true
  },
  'onUpdate:digits': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:digits with the digits-only phone number',
        ru: 'Обработчик события update:digits, вызывается с номером телефона из цифр'
      }
    },
    hide: true
  },
  'onUpdate:e164': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:e164 with the E.164 phone number',
        ru: 'Обработчик события update:e164, вызывается с номером телефона в формате E.164'
      }
    },
    hide: true
  },
  'onUpdate:favorite': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:favorite with the new boolean state',
        ru: 'Обработчик события update:favorite, вызывается с новым булевым состоянием'
      }
    },
    hide: true
  },
  'onUpdate:files': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:files with the new files array or FileList',
        ru: 'Обработчик события update:files, вызывается с новым массивом файлов или FileList'
      }
    },
    hide: true
  },
  'onUpdate:mapType': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:mapType with the active map layer type',
        ru: 'Обработчик события update:mapType, вызывается с активным типом слоя карты'
      }
    },
    hide: true
  },
  'onUpdate:menu': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:menu with the active menu name',
        ru: 'Обработчик события update:menu, вызывается с названием активного меню'
      }
    },
    hide: true
  },
  'onUpdate:modelCenter': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelCenter with the new map center coordinates',
        ru: 'Обработчик события update:modelCenter, вызывается с новыми координатами центра карты'
      }
    },
    hide: true
  },
  'onUpdate:modelCompact': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelCompact with the new boolean state',
        ru: 'Обработчик события update:modelCompact, вызывается с новым булевым состоянием'
      }
    },
    hide: true
  },
  'onUpdate:modelCoordinates': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelCoordinates with the updated geographic coordinates',
        ru: 'Обработчик события update:modelCoordinates, вызывается с обновлёнными географическими координатами'
      }
    },
    hide: true
  },
  'onUpdate:modelCountry': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelCountry with the active country ISO code',
        ru: 'Обработчик события update:modelCountry, вызывается с активным ISO-кодом страны'
      }
    },
    hide: true
  },
  'onUpdate:modelDigits': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelDigits with the digits-only phone number',
        ru: 'Обработчик события update:modelDigits, вызывается с номером телефона из цифр'
      }
    },
    hide: true
  },
  'onUpdate:modelE164': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelE164 with the E.164 phone number',
        ru: 'Обработчик события update:modelE164, вызывается с номером телефона в формате E.164'
      }
    },
    hide: true
  },
  'onUpdate:modelFiles': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelFiles with the new files array or FileList',
        ru: 'Обработчик события update:modelFiles, вызывается с новым массивом файлов или FileList'
      }
    },
    hide: true
  },
  'onUpdate:modelMapType': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelMapType with the active map layer type',
        ru: 'Обработчик события update:modelMapType, вызывается с активным типом слоя карты'
      }
    },
    hide: true
  },
  'onUpdate:modelMenu': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelMenu with the active menu name',
        ru: 'Обработчик события update:modelMenu, вызывается с названием активного меню'
      }
    },
    hide: true
  },
  'onUpdate:modelOpen': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelOpen with the new boolean value',
        ru: 'Обработчик события update:modelOpen, вызывается с новым булевым значением'
      }
    },
    hide: true
  },
  'onUpdate:modelPlace': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelPlace with the selected MapPlaceData object',
        ru: 'Обработчик события update:modelPlace, вызывается с выбранным объектом MapPlaceData'
      }
    },
    hide: true
  },
  'onUpdate:modelRows': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelRows with the new value',
        ru: 'Обработчик события update:modelRows, вызывается с новым значением'
      }
    },
    hide: true
  },
  'onUpdate:modelSelected': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelSelected with the new selected value',
        ru: 'Обработчик события update:modelSelected, вызывается с новым выбранным значением'
      }
    },
    hide: true
  },
  'onUpdate:modelValue': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelValue with the new value',
        ru: 'Обработчик события update:modelValue, вызывается с новым значением'
      }
    },
    hide: true
  },
  'onUpdate:modelZoom': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:modelZoom with the new zoom level',
        ru: 'Обработчик события update:modelZoom, вызывается с новым уровнем масштабирования'
      }
    },
    hide: true
  },
  'onUpdate:open': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:open with the new boolean value',
        ru: 'Обработчик события update:open, вызывается с новым булевым значением'
      }
    },
    hide: true
  },
  'onUpdate:place': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:place with the selected MapPlaceData object',
        ru: 'Обработчик события update:place, вызывается с выбранным объектом MapPlaceData'
      }
    },
    hide: true
  },
  'onUpdate:quantity': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:quantity with the new numeric quantity',
        ru: 'Обработчик события update:quantity, вызывается с новым числовым количеством'
      }
    },
    hide: true
  },
  'onUpdate:rows': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:rows with the new value',
        ru: 'Обработчик события update:rows, вызывается с новым значением'
      }
    },
    hide: true
  },
  'onUpdate:selected': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:selected with the new selected value',
        ru: 'Обработчик события update:selected, вызывается с новым выбранным значением'
      }
    },
    hide: true
  },
  'onUpdate:value': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:value with the new value',
        ru: 'Обработчик события update:value, вызывается с новым значением'
      }
    },
    hide: true
  },
  'onUpdate:zoom': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.hook,
      description: {
        en: 'Event handler called on update:zoom with the new zoom level',
        ru: 'Обработчик события update:zoom, вызывается с новым уровнем масштабирования'
      }
    },
    hide: true
  }
}
