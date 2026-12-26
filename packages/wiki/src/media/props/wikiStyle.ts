import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiStyle object contains common properties for all components in the style category.
 *
 * Объект wikiStyle содержит общие свойства для всех компонентов в категории стиль.
 */
export const wikiStyle: StorybookArgsToList = {
  adaptive: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Controls adaptive display behavior for different screen sizes and media queries',
        ru: 'Управляет адаптивным поведением отображения для разных размеров экрана и медиа‑запросов'
      }
    },
    hide: true
  },
  align: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'General alignment depending on component semantics',
        ru: 'Общее выравнивание в зависимости от семантики компонента'
      }
    },
    isDemo: true,
    hide: true
  },
  alignVertical: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Vertical alignment depending on component semantics',
        ru: 'Вертикальное выравнивание в зависимости от семантики компонента'
      }
    },
    isDemo: true,
    hide: true
  },
  appearance: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Defines the visual appearance or layout mode of the component',
        ru: 'Определяет внешний вид или режим компоновки компонента'
      }
    },
    isDemo: true
  },
  asPalette: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,

      description: {
        en: 'Sets color based on palette class; otherwise uses default color',
        ru: 'Задает цвет на основе класса палитры; иначе используется стандартный цвет'
      }
    },
    hide: true
  },
  barsAdaptive: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Indicates whether the bars (header toolbar) should be shown',
        ru: 'Показывает, нужно ли отображать бар (верхнюю панель)'
      }
    },
    hide: true
  },
  block: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Enables block mode (component expands to full width)',
        ru: 'Включает блочный режим (компонент растягивается на всю ширину)'
      }
    },
    hide: true
  },
  blur: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Enables background blur (backdrop filter) behind the component',
        ru: 'Включает размытие фона (backdrop-filter) под компонентом'
      }
    },
    isDemo: true,
    hide: true
  },
  closeButton: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Shows a close button in the header',
        ru: 'Показывает кнопку закрытия в заголовке'
      }
    },
    isDemo: true,
    hide: true
  },
  collageBarPosition: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['top', 'bottom', 'static'],
      description: {
        en: 'Position of the CollageBar component',
        ru: 'Положение панели CollageBar'
      }
    },
    isDemo: true,
    hide: true
  },
  compact: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Enables compact component size',
        ru: 'Включает компактный размер компонента'
      }
    },
    isDemo: true,
    hide: true
  },
  container: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Controls container‑based layout behavior with adaptive width constraints',
        ru: 'Управляет контейнерной раскладкой с адаптивными ограничениями ширины'
      }
    },
    hide: true
  },
  controlPosition: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['start', 'end'],
      description: {
        en: 'Position of the control element',
        ru: 'Положение элемента управления'
      }
    },
    isDemo: true,
    hide: true
  },
  defaultHeight: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: ['string', 'number'],
      description: {
        en: 'Default height of the component',
        ru: 'Высота компонента по умолчанию'
      }
    },
    hide: true
  },
  dense: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Enables compact display variant',
        ru: 'Включает компактный вариант отображения'
      }
    },
    isDemo: true,
    hide: true
  },
  divider: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,

      description: {
        en: 'Enables visual divider between elements',
        ru: 'Включает визуальный разделитель между элементами'
      }
    },
    isDemo: true,
    hide: true
  },
  dividerLabel: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      description: {
        en: 'Adds divider only under the label',
        ru: 'Добавляет разделитель только под меткой'
      }
    },
    hide: true
  },
  dividerX: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Enables visual divider along the X-axis (vertical divider)',
        ru: 'Включает визуальный разделитель по оси X (вертикальный разделитель)'
      }
    },
    hide: true
  },
  dividerY: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Enables visual divider along the Y-axis (horizontal divider)',
        ru: 'Включает визуальный разделитель по оси Y (горизонтальный разделитель)'
      }
    },
    hide: true
  },
  dot: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,

      description: {
        en: 'Displays the component as a dot indicator',
        ru: 'Отображает компонент как точечный индикатор'
      }
    },
    isDemo: true
  },
  fill: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      description: {
        en: 'Sets fill color for the component',
        ru: 'Задает цвет заливки компонента'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'oklch(53.2% 0.157 131.589)',
    demoOptions: {
      fill: 'oklch(53.2% 0.157 131.589)'
    }
  },
  flexible: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Enables flexible layout behavior that automatically adapts to available space',
        ru: 'Включает гибкое поведение раскладки, автоматически адаптирующееся к доступному пространству'
      }
    },
    hide: true
  },
  height: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Sets component height',
        ru: 'Задает высоту компонента'
      }
    },
    hide: true
  },
  horizontalScrollAlign: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['block', 'center', 'left', 'right'],
      description: {
        en: 'Sets the alignment of elements within the horizontal scroll container',
        ru: 'Задает выравнивание элементов внутри контейнера горизонтальной прокрутки'
      }
    },
    hide: true
  },
  imagePosition: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Defines image placement within the window layout',
        ru: 'Определяет расположение изображения внутри макета окна'
      },
      options: ['left', 'top']
    },
    hide: true
  },
  inverse: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Inverts component colors',
        ru: 'Инвертирует цвета компонента'
      }
    },
    isDemo: true
  },
  inverseContrast: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Inverts foreground and background contrast colors',
        ru: 'Инвертирует контрастные цвета текста и фона'
      }
    },
    hide: true
  },
  isSkeleton: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Displays the component in skeleton mode',
        ru: 'Отображает компонент в режиме скелетона'
      }
    },
    hide: true
  },
  hasLabelMinWidth: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Indicates whether a minimum width should be applied to the label',
        ru: 'Определяет, нужно ли устанавливать минимальную ширину для метки'
      }
    },
    hide: true
  },
  labelDir: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['ltr', 'rtl'],
      description: {
        en: 'Sets text direction for the label content',
        ru: 'Задает направление текста для содержимого метки'
      }
    },
    hide: true
  },
  margin: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Sets the outer spacing around the component',
        ru: 'Задает внешние отступы вокруг компонента'
      }
    },
    isDemo: true,
    hide: true
  },
  maxWidth: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Sets the maximum width of the component',
        ru: 'Задает максимальную ширину компонента'
      }
    },
    hide: true
  },
  overlay: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Adds background overlay to the component',
        ru: 'Добавляет фоновую подложку к компоненту'
      }
    },
    isDemo: true
  },
  padding: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Sets internal spacing around the content. If `paddingByIndent` is enabled, the `padding` value is ignored.',
        ru: 'Задает внутренние отступы вокруг содержимого. Если включен `paddingByIndent`, значение `padding` игнорируется.'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      paddingByIndent: false
    }
  },
  paddingByIndent: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Applies horizontal padding based on grid indent values',
        ru: 'Применяет горизонтальные отступы на основе значений отступов сетки'
      }
    },
    hide: true
  },
  palette: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: [],
      type: 'string',
      description: {
        en: 'Sets a color palette for the element',
        ru: 'Задает цветовую палитру для элемента'
      }
    },
    isDemo: true,
    hide: true
  },
  position: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Sets the positioning method for the element',
        ru: 'Задает метод позиционирования элемента'
      }
    },
    isDemo: true,
    hide: true
  },
  primary: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Applies primary style variant to the component',
        ru: 'Применяет основной вариант стиля к компоненту'
      }
    },
    isDemo: true
  },
  rounded: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: [],
      type: 'string',
      description: {
        en: 'Adds rounded corners to the component',
        ru: 'Добавляет скругленные углы компоненту'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      overlay: true
    }
  },
  roundedFull: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,

      description: {
        en: 'Makes the component fully rounded (circular)',
        ru: 'Делает компонент полностью скругленным (круглым)'
      }
    },
    isDemo: true
  },
  selectionStyle: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['radio', 'checkbox', 'checkmark', 'none'],
      description: {
        en: 'Selection style',
        ru: 'Стиль выбора'
      }
    },
    isDemo: true,
    hide: true
  },
  size: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: [],
      type: 'string',
      description: {
        en: 'Sets component size',
        ru: 'Задает размер компонента'
      }
    },
    isDemo: true,
    hide: true
  },
  snap: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['start', 'center', 'end', 'none'],
      description: {
        en: 'Scroll snapping alignment',
        ru: 'Выравнивание привязки прокрутки'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'start'
  },
  spaceValue: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.technical,
      type: 'string',
      description: {
        en: 'Display text used to size the field scoreboard spacer when no length input exists',
        ru: 'Отображаемый текст для расчёта ширины распорки поля при отсутствии поля с data-length'
      }
    },
    hide: true
  },
  textAlign: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Sets text alignment within the element',
        ru: 'Задает выравнивание текста внутри элемента'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      adaptive: 'block'
    }
  },
  underline: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Displays a permanent underline under the text',
        ru: 'Отображает постоянное подчёркивание текста'
      }
    },
    isDemo: true,
    hide: true
  },
  variant: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Defines the structural layout or visual variant of the component',
        ru: 'Определяет вариант раскладки или визуального оформления компонента'
      }
    },
    isDemo: true
  },
  width: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Sets component width',
        ru: 'Задает ширину компонента'
      }
    },
    hide: true
  },
  wrap: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: 'boolean',
      description: {
        en: 'Controls text wrapping behavior',
        ru: 'Управляет поведением переноса текста'
      }
    },
    isDemo: true,
    hide: true
  }
}
