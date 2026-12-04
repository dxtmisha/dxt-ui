import { type StorybookArgsToList, StorybookCategory, StorybookControl } from '../../types/storybookTypes'

export const wikiInformation: StorybookArgsToList = {
  alt: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Alternative text for image',
        ru: 'Альтернативный текст для изображения'
      }
    },
    hide: true
  },
  button: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.information,
      type: ['string', 'number', 'ConstrBind<ButtonPropsBasic>', 'null'],
      description: {
        en: 'Button configuration (string for label, number, or full button props object)',
        ru: 'Конфигурация кнопки (строка для метки, число или полный объект свойств кнопки)'
      }
    },
    hide: true
  },
  buttonClose: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.information,
      type: ['string', 'ConstrBind<ButtonPropsBasic>', 'null'],
      description: {
        en: 'Close button configuration (string for label or full button props object, null to hide)',
        ru: 'Конфигурация кнопки закрытия (строка для метки или объект свойств кнопки, null для скрытия)'
      }
    },
    hide: true
  },
  buttonOk: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.information,
      type: ['string', 'ConstrBind<ButtonPropsBasic>', 'null'],
      description: {
        en: 'OK button configuration (string for label or full button props object, null to hide)',
        ru: 'Конфигурация кнопки OK (строка для метки или объект свойств кнопки, null для скрытия)'
      }
    },
    hide: true
  },
  caption: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Caption text for additional information',
        ru: 'Текст подписи для дополнительной информации'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'Caption text'
  },
  component: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.information,
      type: 'any',
      description: {
        en: 'Component to be rendered',
        ru: 'Компонент для рендеринга'
      }
    },
    hide: true
  },
  componentProps: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.information,
      type: 'object',
      description: {
        en: 'Properties for the rendered component',
        ru: 'Свойства для рендеримого компонента'
      }
    },
    hide: true
  },
  description: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Description text providing additional context',
        ru: 'Текст описания, предоставляющий дополнительный контекст'
      },
      value: 'Here is a detailed description of the component'
    },
    hide: true
  },
  dropzoneDescription: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: ['string', 'number'],
      description: {
        en: 'Dropzone description text',
        ru: 'Текст описания для Dropzone'
      }
    },
    hide: true
  },
  dropzoneLabel: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: ['string', 'number'],
      description: {
        en: 'Dropzone label text',
        ru: 'Текст метки для Dropzone'
      }
    },
    hide: true
  },
  forceShowMessage: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.information,
      description: {
        en: 'Forces display of a helper / validation message ignoring usual visibility rules',
        ru: 'Принудительно показывает сообщение (helper / validation), игнорируя обычные условия видимости'
      }
    },
    hide: true
  },
  headline: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Headline text',
        ru: 'Текст заголовка'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'Headline text'
  },
  helperMessage: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Helper text providing guidance or additional information',
        ru: 'Вспомогательный текст, предоставляющий руководство или дополнительную информацию'
      },
      value: 'This is a helpful message'
    },
    hide: true
  },
  html: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'HTML content to be rendered',
        ru: 'HTML-контент для рендеринга'
      }
    },
    hide: true
  },
  image: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string | File | ImageProps',
      description: {
        en: 'Specifies the image value for the component',
        ru: 'Указывает значение изображения для компонента'
      }
    },
    isDemo: true,
    demo: 'https://picsum.photos/800/600?random=1'
  },
  label: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Text label for the component',
        ru: 'Текстовая метка для компонента'
      },
      value: 'Label'
    },
    hide: true
  },
  labelLeading: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Text displayed before the component content',
        ru: 'Текст, отображаемый перед содержимым компонента'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'Leading'
  },
  labelTrailing: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Text displayed after the component content',
        ru: 'Текст, отображаемый после содержимого компонента'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'Trailing'
  },
  labelSeparator: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Separator between label title and value',
        ru: 'Разделитель между заголовком метки и значением'
      }
    },
    isDemo: true,
    hide: true,
    demo: ' - '
  },
  links: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'List of link configurations for rendering within the component',
        ru: 'Список настроек ссылок для рендеринга внутри компонента'
      }
    },
    hide: true
  },
  placeholder: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Placeholder text shown when the input is empty',
        ru: 'Текст подсказки, отображаемый при пустом вводе'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'Placeholder text'
  },
  prefix: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Prefix text displayed before the main content',
        ru: 'Текст префикса, отображаемый перед основным содержимым'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'Prefix text'
  },
  suffix: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Suffix text displayed after the main content',
        ru: 'Текст суффикса, отображаемый после основного содержимого'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'Suffix text',
    demoOptions: {
      value: 'Value'
    }
  },
  tooltipDescription: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      description: {
        en: 'Tooltip description text',
        ru: 'Текст описания подсказки'
      }
    },
    hide: true
  },
  tooltipLabel: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      description: {
        en: 'Tooltip label text',
        ru: 'Текст ярлыка подсказки'
      }
    },
    hide: true
  },
  validationMessage: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Error or validation message text',
        ru: 'Текст сообщения об ошибке или валидации'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'Validation message'
  },
  warningMessage: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string',
      description: {
        en: 'Non-blocking warning message text',
        ru: 'Текст предупреждающего сообщения, не блокирующего валидацию'
      }
    },
    isDemo: true,
    hide: true,
    demo: 'Warning message'
  }
}
