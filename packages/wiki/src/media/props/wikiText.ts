import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiText object contains descriptions of all text properties
 *
 * Объект wikiText содержит описание всех текстовых свойств
 */
export const wikiText: StorybookArgsToList = {
  textActions: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for the action group',
        ru: 'Доступное имя группы действий'
      }
    },
    hide: true
  },
  textAm: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'AM text',
        ru: 'Текст AM'
      }
    },
    hide: true
  },
  textBreadcrumb: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Breadcrumb text',
        ru: 'Текст хлебных крошек'
      }
    },
    hide: true
  },
  textCancel: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Cancel text',
        ru: 'Текст отмены'
      }
    },
    hide: true
  },
  textCarousel: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for the carousel region',
        ru: 'Доступная метка области карусели'
      }
    },
    hide: true
  },
  textChange: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Change text',
        ru: 'Текст изменения'
      }
    },
    hide: true
  },
  textCharacterLimit: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Character limit exceeded text',
        ru: 'Текст о превышении лимита символов'
      }
    },
    hide: true
  },
  textCharacterRemaining: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Remaining characters text',
        ru: 'Текст об оставшихся символах'
      }
    },
    hide: true
  },
  textCharacterWords: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Plural forms of the word for characters (one|two|few|many|other|zero)',
        ru: 'Формы множественного числа слова «символ» (one|two|few|many|other|zero)'
      }
    },
    hide: true
  },
  textChart: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Default accessible label for the chart figure',
        ru: 'Доступное имя фигуры графика по умолчанию'
      }
    },
    hide: true
  },
  textChartLegend: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Default accessible label for the chart legend list',
        ru: 'Доступное имя списка легенды графика по умолчанию'
      }
    },
    hide: true
  },
  textClose: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Close text',
        ru: 'Текст закрытия'
      }
    },
    hide: true
  },
  textCodeSample: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible name of a code block',
        ru: 'Доступное имя блока кода'
      }
    },
    hide: true
  },
  textCopiedClipboard: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Text displayed when content is copied to clipboard',
        ru: 'Текст, отображаемый при копировании содержимого в буфер обмена'
      }
    },
    hide: true
  },
  textCopy: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label of the copy button',
        ru: 'Доступное имя кнопки копирования'
      }
    },
    hide: true
  },
  textCrop: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Crop text',
        ru: 'Текст кадрирования'
      }
    },
    hide: true
  },
  textDecrement: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Text for decreasing value',
        ru: 'Текст для уменьшения значения'
      }
    },
    hide: true
  },
  textDelete: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Delete text',
        ru: 'Текст удаления'
      }
    },
    hide: true
  },
  textDeleteConfirm: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Delete confirmation text',
        ru: 'Текст подтверждения удаления'
      }
    },
    hide: true
  },
  textDropzone: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Dropzone prompt text for dropping or selecting files',
        ru: 'Текст подсказки Dropzone для сброса или выбора файлов'
      }
    },
    hide: true
  },
  textEdit: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Edit text',
        ru: 'Текст редактирования'
      }
    },
    hide: true
  },
  textEnterAddress: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Placeholder prompt for entering a street address',
        ru: 'Подсказка для ввода почтового или уличного адреса'
      }
    },
    hide: true
  },
  textEntriesMatch: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Text for entries mismatch validation message',
        ru: 'Текст сообщения валидации о несовпадении записей'
      }
    },
    hide: true
  },
  textError: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Error text',
        ru: 'Текст ошибки'
      }
    },
    hide: true
  },
  textFavorite: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for the favorite toggle button',
        ru: 'Доступная подпись кнопки избранного'
      }
    },
    hide: true
  },
  textFirst: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'First page text',
        ru: 'Текст первой страницы'
      }
    },
    hide: true
  },
  textHide: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Hide text',
        ru: 'Текст скрытия'
      }
    },
    hide: true
  },
  textIncrement: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Text for increasing value',
        ru: 'Текст для увеличения значения'
      }
    },
    hide: true
  },
  textInfo: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Info text (page range information string)',
        ru: 'Текст информации о диапазоне страниц'
      }
    },
    hide: true
  },
  textInvalidPhone: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Validation error text shown when the phone number is incomplete or does not match phoneMatch',
        ru: 'Текст ошибки валидации при неполном номере телефона или несоответствии правилу phoneMatch'
      }
    },
    hide: true
  },
  textLast: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Last page text',
        ru: 'Текст последней страницы'
      }
    },
    hide: true
  },
  textLoading: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Loading text',
        ru: 'Текст загрузки'
      }
    },
    hide: true
  },
  textLoadingFile: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Loading file text',
        ru: 'Текст загрузки файла'
      }
    },
    hide: true
  },
  textMap: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for the interactive map region',
        ru: 'Доступное имя интерактивной области карты'
      }
    },
    hide: true
  },
  textMapControls: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for map controls toolbar',
        ru: 'Доступное имя панели элементов управления картой'
      }
    },
    hide: true
  },
  textMapEmpty: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Empty state text shown when no map coordinates or markers are provided',
        ru: 'Текст пустого состояния, когда не заданы координаты и метки карты'
      }
    },
    hide: true
  },
  textMapError: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Fallback error message when the map fails to initialize',
        ru: 'Сообщение об ошибке по умолчанию при сбое инициализации карты'
      }
    },
    hide: true
  },
  textMapFitMarkers: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for fitting map bounds to all markers',
        ru: 'Доступная подпись кнопки подгонки области карты под все метки'
      }
    },
    hide: true
  },
  textMapFullscreen: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for entering map fullscreen mode',
        ru: 'Доступная подпись кнопки перехода карты в полноэкранный режим'
      }
    },
    hide: true
  },
  textMapFullscreenExit: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for exiting map fullscreen mode',
        ru: 'Доступная подпись кнопки выхода карты из полноэкранного режима'
      }
    },
    hide: true
  },
  textMapGeolocation: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for locating current user position',
        ru: 'Доступная подпись кнопки определения текущего местоположения'
      }
    },
    hide: true
  },
  textMapHybrid: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Label for hybrid map layer type',
        ru: 'Подпись типа слоя карты «Гибрид»'
      }
    },
    hide: true
  },
  textMapRoadmap: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Label for roadmap base map layer type',
        ru: 'Подпись базового типа слоя карты «Схема»'
      }
    },
    hide: true
  },
  textMapSatellite: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Label for satellite map layer type',
        ru: 'Подпись типа слоя карты «Спутник»'
      }
    },
    hide: true
  },
  textMapScale: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label prefix for map scale bar',
        ru: 'Префикс доступной подписи линейки масштаба карты'
      }
    },
    hide: true
  },
  textMapSearch: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Placeholder and accessible label for map search input',
        ru: 'Плейсхолдер и доступная подпись поля поиска на карте'
      }
    },
    hide: true
  },
  textMapTerrain: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Label for terrain map layer type',
        ru: 'Подпись типа слоя карты «Рельеф»'
      }
    },
    hide: true
  },
  textMapType: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for map layer switcher control',
        ru: 'Доступная подпись переключателя типов слоёв карты'
      }
    },
    hide: true
  },
  textMax: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Maximum value text',
        ru: 'Текст максимального значения'
      }
    },
    hide: true
  },
  textMin: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Minimum value text',
        ru: 'Текст минимального значения'
      }
    },
    hide: true
  },
  textMore: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'More button text',
        ru: 'Текст кнопки "Показать еще"'
      }
    },
    hide: true
  },
  textMorePrev: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Show previous button text',
        ru: 'Текст кнопки "Показать предыдущие"'
      }
    },
    hide: true
  },
  textNavigation: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for the navigation landmark',
        ru: 'Доступная метка области навигации'
      }
    },
    hide: true
  },
  textNext: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Next text',
        ru: 'Текст следующего'
      }
    },
    hide: true
  },
  textNoData: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Empty state text shown when no data is available',
        ru: 'Текст пустого состояния при отсутствии данных'
      }
    },
    hide: true
  },
  textNotFound: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Nothing found text',
        ru: 'Текст о том, что ничего не найдено'
      }
    },
    hide: true
  },
  textNotifications: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Notification text',
        ru: 'Текст уведомления'
      }
    },
    hide: true
  },
  textOk: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'OK text',
        ru: 'Текст подтверждения'
      }
    },
    hide: true
  },
  textPage: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Page text',
        ru: 'Текст страницы'
      }
    },
    hide: true
  },
  textPagination: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Pagination text',
        ru: 'Текст пагинации'
      }
    },
    hide: true
  },
  textPause: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for pausing autoplay',
        ru: 'Доступная метка для паузы автовоспроизведения'
      }
    },
    hide: true
  },
  textPlay: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for starting autoplay',
        ru: 'Доступная метка для запуска автовоспроизведения'
      }
    },
    hide: true
  },
  textPm: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'PM text',
        ru: 'Текст PM'
      }
    },
    hide: true
  },
  textPrevious: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Previous text',
        ru: 'Текст предыдущего'
      }
    },
    hide: true
  },
  textQuantity: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for quantity controls',
        ru: 'Доступная подпись элементов управления количеством'
      }
    },
    hide: true
  },
  textRetry: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Retry text',
        ru: 'Текст повтора'
      }
    },
    hide: true
  },
  textRowsPerPage: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Rows per page text',
        ru: 'Текст количества строк на странице'
      }
    },
    hide: true
  },
  textSearch: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Search text',
        ru: 'Текст поиска'
      }
    },
    hide: true
  },
  textSelectItem: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label prefix for selecting an item',
        ru: 'Префикс доступной подписи выбора элемента'
      }
    },
    hide: true
  },
  textSelectPlace: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Placeholder prompt for selecting a geographic place',
        ru: 'Подсказка для выбора географического места'
      }
    },
    hide: true
  },
  textShow: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Show text',
        ru: 'Текст показа'
      }
    },
    hide: true
  },
  textSlide: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Slide accessible label template (supports [index] placeholder)',
        ru: 'Шаблон доступной метки слайда (поддерживает плейсхолдер [index])'
      }
    },
    hide: true
  },
  textSymbol: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Symbol text',
        ru: 'Текст символа'
      }
    },
    hide: true
  },
  textUnavailable: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Default text shown when an item is unavailable',
        ru: 'Текст по умолчанию для недоступного товара'
      }
    },
    hide: true
  },
  textUploadSuccess: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Upload success text',
        ru: 'Текст успешной загрузки'
      }
    },
    hide: true
  },
  textZoomIn: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for zooming in on the map',
        ru: 'Доступная подпись кнопки увеличения масштаба карты'
      }
    },
    hide: true
  },
  textZoomOut: {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      type: 'string | (() => string)',
      description: {
        en: 'Accessible label for zooming out on the map',
        ru: 'Доступная подпись кнопки уменьшения масштаба карты'
      }
    },
    hide: true
  }
}
