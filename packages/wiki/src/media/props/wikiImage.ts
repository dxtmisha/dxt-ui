import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiImage object contains descriptions of all properties for the image component
 *
 * Объект wikiImage содержит описание всех свойств для компонента изображения
 */
export const wikiImage: StorybookArgsToList = {
  // Value
  'image.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string', 'File', 'Uint8Array', 'ArrayBuffer', 'null'],
      description: {
        en: 'Accepts an icon name, image or PDF URL, File, binary buffer, or null to clear the source',
        ru: 'Принимает имя иконки, URL изображения или PDF, File, бинарный буфер либо null для очистки источника'
      },
      value: 'rocket_launch'
    },
    hide: true
  },
  'image.url': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Specifies the path to the folder containing images',
        ru: 'Указывает путь к папке с изображениями'
      }
    },
    hide: true
  },

  'image.textPdf': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Accessible name of the PDF viewer when alt is not set',
        ru: 'Доступное имя просмотрщика PDF, когда alt не задан'
      }
    },
    hide: true
  },

  // Adaptive
  'image.adaptive': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.adaptive,

      description: {
        en: 'Adjusts the image size for proportional alignment with other elements',
        ru: 'Регулирует размер изображения для пропорционального выравнивания относительно других элементов'
      }
    },
    hide: true
  },
  'image.adaptiveAlways': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.adaptive,
      description: {
        en: 'Continuously calculates the image size, even when the element is off-screen',
        ru: 'Постоянно вычисляет размер изображения, даже если элемент находится вне экрана'
      }
    },
    hide: true
  },
  'image.adaptiveGroup': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.adaptive,
      description: {
        en: 'Groups elements related to adaptiveness',
        ru: 'Группирует элементы, связанные с адаптивностью'
      }
    },
    hide: true
  },
  'image.alt': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      description: {
        en: 'Accessible name for backgrounds and icons; native alternative text in img mode',
        ru: 'Доступное имя фонов и иконок; нативный альтернативный текст в режиме img'
      }
    },
    hide: true
  },

  // Style
  'image.coordinator': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.style,
      type: 'ImageCoordinatorItem',
      description: {
        en: 'Defines the crop area of the image, accepting an array of values for top, right, bottom, and left',
        ru: 'Определяет область обрезки изображения, принимает массив значений для top, right, bottom, left'
      }
    },
    hide: true
  },
  'image.decoding': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: ['async', 'auto', 'sync'],
      description: {
        en: 'Provides an image decoding hint to the browser',
        ru: 'Задаёт подсказку браузеру для декодирования изображения'
      }
    },
    hide: true
  },
  'image.fetchPriority': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: ['auto', 'high', 'low'],
      description: {
        en: 'Sets the priority for fetching the image',
        ru: 'Устанавливает приоритет загрузки изображения'
      }
    },
    hide: true
  },
  'image.lazy': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Defers background image loading until the preload area is reached; adds a native loading hint in img mode',
        ru: 'Откладывает загрузку фонового изображения до области предзагрузки; в режиме img добавляет нативную подсказку загрузки'
      }
    },
    hide: true
  },
  'image.objectHeight': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.adaptive,
      description: {
        en: 'Defines the physical height of an element on the image for adaptive alignment',
        ru: 'Указывает физическую высоту элемента на изображении для адаптивного выравнивания'
      }
    },
    hide: true
  },
  'image.objectWidth': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.adaptive,
      description: {
        en: 'Defines the physical width of an element on the image for adaptive alignment',
        ru: 'Указывает физическую ширину элемента на изображении для адаптивного выравнивания'
      }
    },
    hide: true
  },
  'image.picture': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: ['Record<string, string>', 'ImagePictureList'],
      description: {
        en: 'Sources for different display conditions using the picture tag with media queries. Warning: when passing an object, keys must be either only numbers or only strings with units',
        ru: 'Источники для разных условий отображения с использованием тега picture и медиа-запросов. Внимание: при передаче объекта ключи должны быть либо только числами, либо только строками с единицами измерения'
      }
    },
    hide: true
  },
  'image.preloadOffset': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Distance from the viewport to start preloading the image',
        ru: 'Расстояние от области просмотра для начала предзагрузки изображения'
      }
    },
    hide: true
  },
  'image.srcset': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: ['string', 'Record<string, string>'],
      description: {
        en: 'Set of image sources for different screen resolutions and pixel densities',
        ru: 'Набор источников изображения для разных разрешений экрана и плотности пикселей'
      }
    },
    hide: true
  },
  'image.static': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Disables absolute positioning and makes the image static in normal document flow',
        ru: 'Отключает абсолютное позиционирование и делает изображение статичным в обычном потоке документа'
      }
    },
    hide: true
  },
  'image.tagImg': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Use the img tag instead of background image for better accessibility and SEO',
        ru: 'Использовать тег img вместо фонового изображения для лучшей доступности и SEO'
      }
    },
    hide: true
  },
  'image.x': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: 'string | number',
      description: {
        en: 'Moves the image along the X-axis, accepts a string in % or px format',
        ru: 'Сдвигает изображение по оси X, принимает строку в формате % или px'
      }
    },
    hide: true
  },
  'image.y': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: 'string | number',
      description: {
        en: 'Moves the image along the Y-axis, accepts a string in % or px format',
        ru: 'Сдвигает изображение по оси Y, принимает строку в формате % или px'
      }
    },
    hide: true
  }
}
