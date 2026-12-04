import { type StorybookArgsToList, StorybookCategory, StorybookControl } from '../../types/storybookTypes'

export const wikiForm: StorybookArgsToList = {
  accept: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      description: {
        en: 'Specifies acceptable file types/MIME types for file input or dropzone (e.g., "image/*,.pdf")',
        ru: 'Указывает допустимые типы файлов/MIME типы для файлового ввода или dropzone (например, "image/*,.pdf")'
      }
    },
    hide: true
  },
  action: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      description: {
        en: 'URL or endpoint for form submission',
        ru: 'URL или эндпоинт для отправки формы'
      }
    },
    hide: true
  },
  arrow: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      options: ['auto', 'carousel', 'stepper', 'none'],
      description: {
        en: 'Arrow controls type for numeric input (auto, carousel, stepper, none)',
        ru: 'Тип стрелочных элементов управления для числового ввода (auto, carousel, stepper, none)'
      }
    },
    isDemo: true
  },
  arrowAlign: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      options: ['center', 'right', 'left'],
      description: {
        en: 'Sets alignment position of arrow buttons within the field',
        ru: 'Задает позицию выравнивания кнопок-стрелок внутри поля'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      arrow: 'carousel',
      arrowCarousel: true
    }
  },
  arrowStep: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.form,
      type: ['number', 'string'],
      description: {
        en: 'Step size for input arrows (type="number" only) when using increment/decrement buttons',
        ru: 'Размер шага для стрелок ввода (только для type="number") при использовании кнопок увеличения/уменьшения'
      }
    },
    hide: true
  },
  autocapitalize: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      description: {
        en: 'Auto capitalization mode for text input (off, none, sentences, words, characters)',
        ru: 'Режим автоматической капитализации для текстового ввода (off, none, sentences, words, characters)'
      }
    },
    hide: true
  },
  autocomplete: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      description: {
        en: 'Autocomplete hint for browser autofill feature (e.g., email, name, tel)',
        ru: 'Подсказка автозаполнения для функции автозаполнения браузера (например, email, name, tel)'
      }
    },
    hide: true
  },
  autocorrect: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      description: {
        en: 'Autocorrect mode for iOS/Safari (on or off)',
        ru: 'Режим автокоррекции для iOS/Safari (on или off)'
      }
    },
    hide: true
  },
  autofocus: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.form,

      description: {
        en: 'Automatically focuses the element when the page loads',
        ru: 'Автоматически устанавливает фокус на элемент при загрузке страницы'
      }
    },
    hide: true
  },
  capture: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: ['string', 'boolean'],
      description: {
        en: 'Specifies capture mode for media input on mobile devices (e.g., "user", "environment")',
        ru: 'Указывает режим захвата медиафайлов на мобильных устройствах (например, "user", "environment")'
      }
    },
    hide: true
  },
  cols: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.form,
      type: ['number', 'string'],
      description: {
        en: 'Specifies the visible width of the text area',
        ru: 'Указывает видимую ширину текстовой области'
      }
    },
    hide: true
  },
  enctype: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      options: ['application/x-www-form-urlencoded', 'multipart/form-data', 'text/plain'],
      description: {
        en: 'Encoding type used when submitting the form to the server',
        ru: 'Тип кодирования данных при отправке формы на сервер'
      }
    },
    hide: true
  },
  enterKeyHint: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      options: ['enter', 'done', 'go', 'next', 'previous', 'search', 'send'],
      description: {
        en: 'Hint for the enter key label on virtual keyboards',
        ru: 'Подсказка для метки клавиши Enter на виртуальных клавиатурах'
      }
    },
    hide: true
  },
  fieldSizing: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['content', 'fixed'],
      description: {
        en: 'CSS property that enables automatic sizing of the element based on its content',
        ru: 'CSS свойство, которое включает автоматическое изменение размера элемента в зависимости от его содержимого'
      }
    },
    hide: true
  },
  for: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      description: {
        en: 'ID of the element the label is bound to',
        ru: 'ID элемента, к которому привязана метка'
      }
    },
    hide: true
  },
  form: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      description: {
        en: 'ID of the form element this input belongs to',
        ru: 'ID элемента формы, к которой относится данный инпут'
      }
    },
    hide: true
  },
  inputMode: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      options: ['none', 'text', 'decimal', 'numeric', 'tel', 'search', 'email', 'url'],
      description: {
        en: 'Hint for the type of virtual keyboard to display',
        ru: 'Подсказка для типа виртуальной клавиатуры'
      }
    },
    hide: true
  },
  match: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      description: {
        en: 'Reference to another field for value matching validation (e.g., password confirmation)',
        ru: 'Ссылка на другое поле для валидации совпадения значений (например, подтверждение пароля)'
      }
    },
    hide: true
  },
  max: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.form,
      type: ['number', 'string'],
      description: {
        en: 'Maximum value',
        ru: 'Максимальное значение'
      }
    },
    hide: true
  },
  maxlength: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.form,
      type: ['number', 'string'],
      description: {
        en: 'Maximum allowed characters',
        ru: 'Максимально допустимое количество символов'
      },
      value: 100
    },
    hide: true
  },
  method: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      options: ['get', 'post', 'dialog'],
      description: {
        en: 'HTTP method used for form submission',
        ru: 'HTTP-метод для отправки формы'
      }
    },
    hide: true
  },
  min: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.form,
      type: ['number', 'string'],
      description: {
        en: 'Minimum value',
        ru: 'Минимальное значение'
      }
    },
    hide: true
  },
  minimumDistance: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.form,
      type: ['number', 'string'],
      description: {
        en: 'Minimum required distance between thumbs in range mode',
        ru: 'Минимальное допустимое расстояние между ползунками в режиме диапазона'
      }
    },
    hide: true
  },
  minlength: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.form,
      type: ['number', 'string'],
      description: {
        en: 'Minimum required characters',
        ru: 'Минимально необходимое количество символов'
      }
    },
    hide: true
  },
  minQuery: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.form,
      type: ['number', 'string'],
      description: {
        en: 'Minimum number of characters to trigger search',
        ru: 'Минимальное количество символов для запуска поиска'
      }
    },
    hide: true
  },
  multiple: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.form,
      description: {
        en: 'Enables multiple selection mode',
        ru: 'Включает режим множественного выбора'
      }
    },
    isDemo: true,
    hide: true
  },
  name: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      description: {
        en: 'Name attribute for the input field',
        ru: 'Атрибут name для поля ввода'
      },
      value: 'name'
    },
    hide: true
  },
  pattern: {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      description: {
        en: 'Regular expression pattern for input validation',
        ru: 'Регулярное выражение для валидации ввода'
      }
    },
    hide: true
  },
  required: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.form,
      description: {
        en: 'Marks the field as required and shows the required indicator',
        ru: 'Помечает поле как обязательное и показывает индикатор обязательности'
      }
    },
    isDemo: true,
    hide: true
  },
  rows: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.form,
      type: ['number', 'string'],
      description: {
        en: 'Specifies the visible height of the text area',
        ru: 'Указывает видимую высоту текстовой области'
      }
    },
    hide: true
  },
  spellcheck: {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.form,
      description: {
        en: 'Enables or disables spell checking for the input',
        ru: 'Включает или отключает проверку орфографии для ввода'
      }
    },
    hide: true
  },
  step: {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.form,
      type: ['number', 'string'],
      description: {
        en: 'Step size for numeric inputs',
        ru: 'Размер шага для числовых инпутов'
      }
    },
    hide: true
  },
  target: {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.form,
      type: 'string',
      options: ['_self', '_blank', '_parent', '_top'],
      description: {
        en: 'Target browsing context or window where the form response will be displayed',
        ru: 'Контекст перехода или окно, в котором будет отображен ответ формы'
      }
    },
    hide: true
  },
  validationCode: {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.form,
      type: ['string', 'object'],
      description: {
        en: 'Custom validation error messages or validity state map',
        ru: 'Пользовательские сообщения об ошибках валидации или карта состояний валидности'
      }
    },
    hide: true
  }
}
