import { type StorybookArgsToList, StorybookCategory, StorybookControl } from '../../types/storybookTypes'

export const wikiIconInclude: StorybookArgsToList = {
  dropzoneIcon: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'File'],
      description: {
        en: 'Sets icon for the Dropzone component',
        ru: 'Задает иконку для компонента Dropzone'
      }
    },
    hide: true
  },
  icon: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'File'],
      description: {
        en: 'Value of the main icon',
        ru: 'Значение основной иконки'
      },
      value: 'home'
    },
    hide: true
  },
  iconAlign: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.icon,
      type: 'string',
      options: ['center', 'text'],
      description: {
        en: 'Sets icon alignment within the component',
        ru: 'Задает выравнивание иконки внутри компонента'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      description: 'Additional text to demonstrate alignment with multiple lines of content'
    }
  },
  iconArrowDown: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for down arrow',
        ru: 'Задает иконку стрелки вниз'
      }
    },
    hide: true
  },
  iconArrowFirst: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for the first arrow',
        ru: 'Задает иконку стрелки первой страницы'
      }
    },
    hide: true
  },
  iconArrowLast: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for the last arrow',
        ru: 'Задает иконку стрелки последней страницы'
      }
    },
    hide: true
  },
  iconArrowLeft: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for the left arrow',
        ru: 'Задает иконку стрелки влево'
      }
    },
    hide: true
  },
  iconArrowRight: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for right arrow',
        ru: 'Задает иконку стрелки вправо'
      }
    },
    hide: true
  },
  iconArrowUp: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for up arrow',
        ru: 'Задает иконку стрелки вверх'
      }
    },
    hide: true
  },
  iconAttrs: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Sets additional attributes for the icon element',
        ru: 'Задает дополнительные атрибуты для элемента иконки'
      }
    },
    hide: true
  },
  iconBack: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for the back button',
        ru: 'Задает иконку для кнопки назад'
      }
    },
    hide: true
  },
  iconCancel: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for cancel/clear action',
        ru: 'Задает иконку для действия отмены/очистки'
      }
    },
    hide: true
  },
  iconCheck: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for the check indicator',
        ru: 'Задает иконку для индикатора выбора'
      }
    },
    hide: true
  },
  iconCheckbox: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for checkbox',
        ru: 'Задает иконку для чекбокса'
      }
    },
    hide: true
  },
  iconClose: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for close button',
        ru: 'Задает иконку для кнопки закрытия'
      }
    },
    hide: true
  },
  iconContentCopy: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for copy content action',
        ru: 'Задает иконку для действия копирования содержимого'
      }
    },
    hide: true
  },
  iconCrop: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for crop button',
        ru: 'Задает иконку для кнопки кадрирования'
      }
    },
    hide: true
  },
  iconDelete: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for delete button',
        ru: 'Задает иконку для кнопки удаления'
      }
    },
    hide: true
  },
  iconDir: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.icon,

      description: {
        en: 'Mirrors the icon depending on a site direction (RTL/LTR)',
        ru: 'Зеркально отражает иконку в зависимости от направления сайта (RTL/LTR)'
      }
    },
    hide: true
  },
  iconError: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon displayed in the error state',
        ru: 'Задает иконку, отображаемую в состоянии ошибки'
      }
    },
    hide: true
  },
  iconHide: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.icon,

      description: {
        en: 'Hides the icon',
        ru: 'Скрывает иконку'
      }
    },
    hide: true
  },
  iconIndeterminate: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for indeterminate state',
        ru: 'Задает иконку для неопределенного состояния'
      }
    },
    hide: true
  },
  iconLink: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for a link',
        ru: 'Задает иконку для ссылки'
      }
    },
    hide: true
  },
  iconMinus: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for decrement / minus action',
        ru: 'Задает иконку для действия уменьшения (минус)'
      }
    },
    hide: true
  },
  iconPalette: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.icon,

      description: {
        en: 'Sets icon color based on palette class',
        ru: 'Задает цвет иконки на основе класса палитры'
      }
    },
    hide: true
  },
  iconPause: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'File'],
      description: {
        en: 'Sets icon for the pause control',
        ru: 'Задает иконку для кнопки паузы'
      }
    },
    hide: true
  },
  iconPlay: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'File'],
      description: {
        en: 'Sets icon for the play control',
        ru: 'Задает иконку для кнопки воспроизведения'
      }
    },
    hide: true
  },
  iconPlus: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for increment / plus action',
        ru: 'Задает иконку для действия увеличения (плюс)'
      }
    },
    hide: true
  },
  iconRetry: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for retry button',
        ru: 'Задает иконку для кнопки повтора'
      }
    },
    hide: true
  },
  iconSearch: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'File'],
      description: {
        en: 'Sets icon for search action',
        ru: 'Задает иконку для действия поиска'
      },
      value: 'search'
    },
    hide: true
  },
  iconShow: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Controls visibility of icons in displayed items',
        ru: 'Управляет видимостью иконок в отображаемых элементах'
      }
    },
    hide: true
  },
  iconSort: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for sorting',
        ru: 'Задает иконку для сортировки'
      }
    },
    hide: true
  },
  iconSuccess: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon displayed in a success state',
        ru: 'Задает иконку, отображаемую в состоянии успеха'
      }
    },
    hide: true
  },
  iconTag: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for tag',
        ru: 'Задает иконку для тега'
      }
    },
    hide: true
  },
  iconTooltip: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'File'],
      description: {
        en: 'Sets icon for the tooltip',
        ru: 'Задает иконку подсказки'
      },
      value: 'help'
    },
    hide: true
  },
  iconTop: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.icon,

      description: {
        en: 'Aligns icon to the top of the container',
        ru: 'Выравнивает иконку по верхнему краю контейнера'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      description: 'Additional text to demonstrate alignment with multiple lines of content'
    }
  },
  iconTrailing: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'File'],
      description: {
        en: 'Value of the trailing icon',
        ru: 'Значение завершающей иконки'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'settings'
  },
  iconTrailingDirOnly: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.icon,

      description: {
        en: 'Applies direction mirroring only to the trailing icon',
        ru: 'Применяет зеркальное отражение только к завершающей иконке'
      }
    },
    hide: true
  },
  iconTrailingPalette: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets trailing icon color based on palette class',
        ru: 'Задает цвет завершающей иконки на основе класса палитры'
      }
    },
    hide: true
  },
  iconTrailingTurnOnly: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.icon,

      description: {
        en: 'Applies rotation only to the trailing icon',
        ru: 'Применяет поворот только к завершающей иконке'
      }
    },
    hide: true
  },
  iconTurn: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.icon,

      description: {
        en: 'Turns the icon',
        ru: 'Поворачивает иконку'
      }
    },
    isDemo: true,
    hide: true
  },
  iconUpload: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for upload button',
        ru: 'Задает иконку для кнопки загрузки'
      }
    },
    hide: true
  },
  iconVisibility: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for visibility on state (show password)',
        ru: 'Задает иконку для состояния видимости (показать пароль)'
      }
    },
    hide: true
  },
  iconVisibilityOff: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for visibility off state (hide password)',
        ru: 'Задает иконку для состояния скрытия (скрыть пароль)'
      }
    },
    hide: true
  },
  iconWarning: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Sets icon for warning',
        ru: 'Задает иконку для предупреждения'
      }
    },
    hide: true
  },
  iconWhenSelected: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Shows the icon only when the element is selected',
        ru: 'Показывает иконку только при выборе элемента'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      selected: 'apple'
    }
  }
}
