import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiInputPlace object contains descriptions of properties for the InputPlace component.
 *
 * Объект wikiInputPlace содержит описания свойств для компонента InputPlace.
 */
export const wikiInputPlace: StorybookArgsToList = {
  'inputPlace.placeType': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      options: ['country', 'region', 'city', 'district', 'street', 'address', 'pointOfInterest'],
      description: {
        en: 'Target geographic entity kind used to filter suggestions and extract the primary string value',
        ru: 'Тип выбираемого географического объекта для фильтрации подсказок и извлечения строкового значения'
      }
    }
  },
  'inputPlace.valueMode': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      options: ['string', 'object'],
      description: {
        en: 'Primary v-model payload mode: specific extracted string or full MapPlaceData object',
        ru: 'Режим основного v-model: конкретная извлечённая строка или полный объект MapPlaceData'
      }
    }
  },
  'inputPlace.country': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hidden country name prepended to outgoing server queries without showing in the input',
        ru: 'Скрытое название страны, добавляемое к запросу на сервер без отображения в поле ввода'
      }
    }
  },
  'inputPlace.countryCode': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'ISO 3166-1 alpha-2 country code filter passed to the places service',
        ru: 'Код страны ISO 3166-1 alpha-2 для фильтрации в сервисе мест'
      }
    }
  },
  'inputPlace.region': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hidden region or province name prepended to outgoing server queries',
        ru: 'Скрытое название области или региона, добавляемое к запросу на сервер'
      }
    }
  },
  'inputPlace.city': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hidden city name prepended to outgoing server queries and forwarded as city filter',
        ru: 'Скрытое название города, добавляемое к запросу на сервер и передаваемое в фильтр города'
      }
    }
  },
  'inputPlace.district': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hidden district name prepended to outgoing server queries',
        ru: 'Скрытое название района, добавляемое к запросу на сервер'
      }
    }
  },
  'inputPlace.street': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hidden street name prepended to outgoing server queries',
        ru: 'Скрытое название улицы, добавляемое к запросу на сервер'
      }
    }
  },
  'inputPlace.queryPrefix': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Additional custom hidden prefix string or list prepended before geographic context',
        ru: 'Дополнительный скрытый префикс (строка или массив), добавляемый перед географическим контекстом'
      }
    },
    hide: true
  },
  'inputPlace.querySeparator': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Separator string joining hidden context segments and user input',
        ru: 'Разделитель между скрытыми сегментами контекста и вводом пользователя'
      }
    },
    hide: true
  },
  'inputPlace.placesService': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Explicit PlacesServiceContract instance overriding useMapPlacesService()',
        ru: 'Явный экземпляр PlacesServiceContract, переопределяющий useMapPlacesService()'
      }
    },
    hide: true
  },
  'inputPlace.provider': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Map provider name override used to resolve the places service',
        ru: 'Переопределение имени провайдера карт для получения сервиса мест'
      }
    }
  },
  'inputPlace.providerCountryCode': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'ISO country code used by MapConfig to select a regional provider',
        ru: 'ISO-код страны для выбора регионального провайдера через MapConfig'
      }
    },
    hide: true
  },
  'inputPlace.language': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Response language override for autocomplete and place details',
        ru: 'Переопределение языка ответа для автодополнения и деталей места'
      }
    },
    hide: true
  },
  'inputPlace.limit': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Maximum number of autocomplete suggestions requested from the provider',
        ru: 'Максимальное количество подсказок автодополнения, запрашиваемых у провайдера'
      }
    }
  },
  'inputPlace.strict': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Restricts provider suggestions strictly to the configured placeType when supported',
        ru: 'Строго ограничивает подсказки провайдера заданным типом placeType при поддержке'
      }
    }
  },
  'inputPlace.fetchDetails': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Whether to call getPlaceById() on suggestion selection to resolve full coordinates and components',
        ru: 'Загружать ли полные координаты и компоненты места через getPlaceById() при выборе подсказки'
      }
    }
  },
  'inputPlace.minQuery': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Minimum visible character count required before sending a search query',
        ru: 'Минимальное количество видимых символов для отправки поискового запроса'
      }
    }
  },
  'inputPlace.delay': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Debounce delay in milliseconds before querying the places service',
        ru: 'Задержка debounce в миллисекундах перед запросом к сервису мест'
      }
    }
  },
  'inputPlace.openOnFocus': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Re-opens existing autocomplete suggestions when the field receives focus',
        ru: 'Повторно открывает существующий список подсказок при получении фокуса'
      }
    }
  },
  'inputPlace.place': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Controlled MapPlaceData object bound via v-model:place',
        ru: 'Управляемый объект MapPlaceData, привязанный через v-model:place'
      }
    },
    hide: true
  },
  'inputPlace.coordinates': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Controlled MapCoordinates object bound via v-model:coordinates',
        ru: 'Управляемый объект координат MapCoordinates, привязанный через v-model:coordinates'
      }
    },
    hide: true
  },
  'inputPlace.near': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Bias coordinates ({ latitude, longitude }) prioritizing nearby place suggestions',
        ru: 'Координаты смещения ({ latitude, longitude }) для приоритета ближайших подсказок'
      }
    },
    hide: true
  },
  'inputPlace.radius': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Search bias radius in meters around near coordinates',
        ru: 'Радиус приоритета поиска в метрах вокруг координат near'
      }
    },
    hide: true
  },
  'inputPlace.bounds': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Geographic bounding box restricting or biasing autocomplete suggestions',
        ru: 'Географические границы области для ограничения или смещения подсказок'
      }
    },
    hide: true
  },
  'inputPlace.rules': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Custom validation rules executed on field validation',
        ru: 'Пользовательские правила валидации поля'
      }
    },
    hide: true
  }
}
