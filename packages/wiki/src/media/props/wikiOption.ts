import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Props for the Wiki component in Storybook
 *
 * Свойства для компонента Wiki в Storybook
 */
export const wikiOption: StorybookArgsToList = {
  auto: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables automatic behavior or state tracking for the component',
        ru: 'Включает автоматическое поведение или отслеживание состояния для компонента'
      }
    },
    hide: true
  },
  autoClose: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,

      description: {
        en: 'Closes the window/menu when clicking inside the content area',
        ru: 'Закрывает окно/меню при клике внутри области содержимого'
      }
    },
    hide: true
  },
  autosize: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,

      description: {
        en: 'Automatically adjusts the component size based on content',
        ru: 'Автоматически подстраивает размер компонента под содержимое'
      }
    },
    hide: true
  },
  axis: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: [],
      description: {
        en: 'Sets the axis direction for component layout or scrolling',
        ru: 'Задает направление оси для раскладки или прокрутки компонента'
      }
    },
    hide: true
  },
  cancel: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      options: ['auto', 'always'],
      description: {
        en: 'Cancel button mode: auto (show only if cancelShow + active, no arrows) or always (force unless disabled/readonly or arrows).',
        ru: 'Режим кнопки очистки: auto (показывать если cancelShow и активен, без стрелок) или always (всегда, кроме disabled/readonly или стрелок).'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      value: 'Value'
    }
  },
  cellSize: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Base cell dimension for the grid (width/height)',
        ru: 'Базовый размер ячейки для сетки (ширина/высота)'
      }
    },
    hide: true
  },
  clickable: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether the component or its elements are clickable',
        ru: 'Кликабелен ли компонент или его элементы'
      }
    },
    hide: true
  },
  clickOpen: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enable opening on click',
        ru: 'Включение открытия по клику'
      }
    },
    hide: true
  },
  colspan: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Number of columns the cell should span',
        ru: 'Количество объединяемых колонок для ячейки'
      }
    },
    hide: true
  },
  confirmDelete: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether to show confirmation dialog before delete',
        ru: 'Показывать ли диалог подтверждения перед удалением'
      }
    },
    hide: true
  },
  countryBlock: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Flag to disable dynamic country detection by phone number',
        ru: 'Флаг для отключения динамического определения страны по номеру телефона'
      }
    },
    hide: true
  },
  countryReadonly: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Disables country selector interaction while keeping the country flag and dial code visible. Also activates automatically when the country list contains a single country',
        ru: 'Блокирует выбор страны в селекторе, сохраняя отображение флага и телефонного кода. Также срабатывает автоматически, если в списке доступна только одна страна'
      }
    },
    hide: true
  },
  crop: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables image cropping for image files',
        ru: 'Включает кадрирование изображения для файлов-изображений'
      }
    },
    hide: true
  },
  currencyHide: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hide the currency symbol in the formatted value',
        ru: 'Скрывать символ валюты в форматированном значении'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      currency: 'USD',
      type: 'currency'
    }
  },
  delay: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: ['number', 'string'],
      description: {
        en: 'Delay before showing in milliseconds',
        ru: 'Задержка перед показом в миллисекундах'
      }
    },
    hide: true
  },
  delayHide: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: ['number', 'string'],
      description: {
        en: 'Delay before hiding in milliseconds',
        ru: 'Задержка перед скрытием в миллисекундах'
      }
    },
    hide: true
  },
  dir: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,

      description: {
        en: 'Mirrors the component depending on a site direction (RTL/LTR)',
        ru: 'Зеркально отражает компонент в зависимости от направления сайта (RTL/LTR)'
      }
    },
    hide: true
  },
  disappears: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,

      description: {
        en: 'Hides the element on scroll down and reveals it on scroll up',
        ru: 'Скрывает элемент при прокрутке вниз и показывает при прокрутке вверх'
      }
    },
    hide: true
  },
  dynamic: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,

      description: {
        en: 'Enables dynamic reactions to hover and focus',
        ru: 'Включает динамическую реакцию на hover и focus'
      }
    },
    hide: true
  },
  dynamicHover: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables dynamic hover effect for the component',
        ru: 'Включает динамический эффект наведения для компонента'
      }
    },
    hide: true
  },
  filterMode: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables filter mode for search (hides non-matching items)',
        ru: 'Включает режим фильтрации для поиска (скрывает несовпадающие элементы)'
      }
    },
    hide: true
  },
  bleed: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Removes borders and rounded corners to render the component flush with its container',
        ru: 'Убирает границы и скругления для отображения компонента вплотную к контейнеру'
      }
    },
    hide: true
  },
  format: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether to format the value',
        ru: 'Требуется ли форматировать значение'
      }
    },
    hide: true
  },
  formatOutput: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      options: ['mask', 'e164', 'digits'],
      description: {
        en: 'Output value format for v-model and getValue(): mask (formatted), e164 (+digits), or digits (digits only)',
        ru: 'Формат выходного значения для v-model и getValue(): mask (с маской), e164 (+цифры) или digits (только цифры)'
      }
    },
    hide: true
  },
  formatting: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether to format values before displaying',
        ru: 'Нужно ли форматировать значения перед отображением'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      label: 1234567
    }
  },
  hasHtmlCode: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether the message can contain HTML code',
        ru: 'Может ли сообщение содержать HTML‑код'
      }
    },
    hide: true
  },
  headingLevel: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.aria,
      type: 'string',
      options: ['1', '2', '3', '4', '5', '6'],
      description: {
        en: 'Heading level of the element for assistive technologies',
        ru: 'Уровень заголовка элемента для вспомогательных технологий'
      }
    },
    hide: true
  },
  grid: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables grid layout mode',
        ru: 'Включает режим сетки'
      }
    },
    hide: true
  },
  hideIfOne: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether to hide the component if only one item exists',
        ru: 'Скрывать ли компонент, если элемент всего один'
      }
    },
    hide: true
  },
  hideList: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hides the internal List part of the Menu; shows only header/toolbar and other slots.',
        ru: 'Скрывает внутреннюю часть List в Menu; отображает только заголовок/панель и другие слоты.'
      }
    },
    hide: true
  },
  horizontalScrollBleed: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Removes borders and rounded corners to render the horizontal scroll component flush with its container',
        ru: 'Убирает границы и скругления для отображения компонента горизонтальной прокрутки вплотную к контейнеру'
      }
    },
    hide: true
  },
  horizontal: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: [],
      description: {
        en: 'Sets horizontal alignment of elements',
        ru: 'Задает горизонтальное выравнивание элементов'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      overlap: 'rectangular'
    }
  },
  inDom: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Indicates whether the window is in the DOM',
        ru: 'Указывает, присутствует ли окно в DOM'
      }
    },
    hide: true
  },
  interactive: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables interactive mode for the component',
        ru: 'Включает интерактивный режим для компонента'
      }
    },
    hide: true
  },
  invisible: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Makes content invisible upon activation before display',
        ru: 'Делает контент невидимым при активации до момента показа'
      }
    },
    hide: true
  },
  isSkeleton: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,

      description: {
        en: 'Displays the component in skeleton mode',
        ru: 'Отображает компонент в режиме скелетона'
      }
    },
    hide: true
  },
  itemCenter: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Centers items inside the component',
        ru: 'Центрирует элементы внутри компонента'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      itemCenter: false,
      description: 'Additional text to demonstrate alignment with multiple lines of content'
    }
  },
  keyLabel: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Object key to use as label text',
        ru: 'Ключ объекта для использования в качестве текста метки'
      }
    },
    hide: true
  },
  keyValue: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Object key to use as value text',
        ru: 'Ключ объекта для использования в качестве текста значения'
      }
    },
    hide: true
  },
  labelClamp: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Limits the number of lines for the label text',
        ru: 'Ограничивает количество строк для текста метки'
      }
    },
    hide: true
  },
  labelMax: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Maximum length of the label text before truncation',
        ru: 'Максимальная длина текста метки перед обрезкой'
      }
    },
    isDemo: true,
    hide: true,
    demo: 1000,
    demoOptions: {
      label: 1234567
    }
  },
  labelType: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Controls what label is shown in the dial-code trigger: country name, country code, or no label',
        ru: 'Определяет, какая метка отображается в триггере выбора кода: название страны, код страны или без метки'
      }
    },
    hide: true
  },
  lazy: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables lazy rendering or loading mode',
        ru: 'Включает режим ленивого рендеринга или загрузки'
      }
    },
    hide: true
  },
  lazyCacheHeight: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Caches measured element height when hidden by lazy rendering',
        ru: 'Кэширует измеренную высоту элемента при скрытии ленивым рендерингом'
      }
    },
    hide: true
  },
  lazyMargin: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Root margin offset for IntersectionObserver in lazy rendering mode',
        ru: 'Отступ области наблюдения IntersectionObserver для ленивого рендеринга'
      }
    },
    hide: true
  },
  limit: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: [],
      description: {
        en: 'Limits the number of simultaneously visible items',
        ru: 'Ограничивает количество одновременно видимых элементов'
      }
    },
    hide: true
  },
  magnet: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Magnetizes value or position to the nearest mark',
        ru: 'Притягивание значения или позиции к ближайшей метке'
      }
    },
    hide: true
  },
  maxlengthOnce: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'The number of characters remaining at which the screen reader starts announcing',
        ru: 'Количество оставшихся символов, при котором скринридер начинает произносить'
      }
    },
    hide: true
  },
  maxFileSize: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Maximum file size in bytes',
        ru: 'Максимальный размер файла в байтах'
      }
    },
    hide: true
  },
  maxPixel: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Maximum image dimension in pixels',
        ru: 'Максимальный размер изображения в пикселях'
      }
    },
    hide: true
  },
  native: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Works with native elements if true, otherwise with custom component elements',
        ru: 'Работает с нативными элементами, если true, иначе с кастомными элементами компонентов'
      }
    },
    isDemo: true,
    hide: true
  },
  orientation: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      options: ['horizontal', 'vertical'],
      description: {
        en: 'Orientation of the component',
        ru: 'Ориентация компонента'
      }
    },
    isDemo: true
  },
  overlap: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: [],
      description: {
        en: 'Defines element positioning relative to other elements',
        ru: 'Определяет расположение элемента относительно других элементов'
      }
    },
    isDemo: true,
    hide: true
  },
  phoneMatch: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      type: 'InputPhoneMatch',
      description: {
        en: 'Country-specific RegExp/pattern map (tested against national phone digits) or custom phone validation callback',
        ru: 'Карта регулярных выражений/паттернов по странам (проверяется по национальным цифрам) или пользовательская функция валидации телефона'
      }
    },
    hide: true
  },
  reduction: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether to shorten the label to initials',
        ru: 'Нужно ли сокращать метку до инициалов'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      label: 'John Doe'
    }
  },
  rowspan: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Number of rows the cell should span',
        ru: 'Количество объединяемых строк для ячейки'
      }
    },
    hide: true
  },
  scrollElement: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Target scrolling element, selector string or window for scroll event tracking',
        ru: 'Целевой элемент прокрутки, селектор (строка) или окно для отслеживания событий прокрутки'
      }
    },
    hide: true
  },
  showInput: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Show numeric input text boxes',
        ru: 'Показывать числовые поля ввода'
      }
    },
    isDemo: true
  },
  showLabel: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether to show the label',
        ru: 'Показывать ли метку'
      }
    },
    isDemo: true
  },
  showPhoneCode: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether to show the phone code',
        ru: 'Показывать ли код телефона'
      }
    },
    hide: true
  },
  showSearch: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether to show the search field',
        ru: 'Показывать ли поле поиска'
      }
    },
    hide: true
  },
  showThumbLabel: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Show thumb label',
        ru: 'Показывать метку ползунка'
      }
    },
    hide: true
  },
  showTime: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Show time',
        ru: 'Показывать время'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      clock: true,
      hour: 10,
      minute: 10
    }
  },
  showValue: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Show current value badge',
        ru: 'Показывать метку текущего значения'
      }
    },
    hide: true
  },
  showValueInLabel: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Show value in label title',
        ru: 'Показывать значение в заголовке метки'
      }
    },
    isDemo: true,
    hide: true
  },
  stickyEnable: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables active tracking for sticky positioning',
        ru: 'Включает активное отслеживание липкого позиционирования'
      }
    },
    hide: true
  },
  stickyLeft: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables sticky positioning for the cell from the left',
        ru: 'Включает липкое позиционирование для ячейки слева'
      }
    },
    hide: true
  },
  stickyScrollBottom: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables sticky positioning for the bottom scrollbar',
        ru: 'Включает прилипающий нижний скроллбар'
      }
    },
    hide: true
  },
  stickyScrollContainer: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Custom scroll container selector or element for sticky tracking',
        ru: 'Пользовательский селектор или элемент контейнера прокрутки для отслеживания липкости'
      }
    },
    hide: true
  },
  stickyTop: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables sticky positioning for the cell from the top',
        ru: 'Включает липкое позиционирование для ячейки сверху'
      }
    },
    hide: true
  },
  tag: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Sets HTML tag for the component element',
        ru: 'Задает HTML‑тег для элемента компонента'
      }
    },
    hide: true
  },
  tagBody: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Sets HTML tag for the body/content container element',
        ru: 'Задает HTML‑тег для элемента контейнера тела/содержимого'
      }
    },
    hide: true
  },
  tagHeader: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Sets HTML tag for the header container element',
        ru: 'Задает HTML‑тег для элемента контейнера шапки'
      }
    },
    hide: true
  },
  template: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Custom display template used by the component',
        ru: 'Пользовательский шаблон отображения, используемый компонентом'
      }
    },
    hide: true
  },
  transformThreshold: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Transform threshold in pixels for transformation calculations',
        ru: 'Порог трансформации в пикселях для вычислений трансформации'
      }
    },
    hide: true
  },
  touchClose: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables closing the component by a swipe-down gesture on mobile devices',
        ru: 'Включает закрытие компонента жестом свайпа вниз на мобильных устройствах'
      }
    },
    hide: true
  },
  type: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: [],
      description: {
        en: 'Selects the visual type/variant of the component',
        ru: 'Выбирает визуальный тип/вариант компонента'
      }
    },
    hide: true
  },
  vertical: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Sets vertical alignment of elements',
        ru: 'Задает вертикальное выравнивание элементов'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      overlap: 'rectangular'
    }
  }
}
