import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiMapControlSearch object contains descriptions of properties for the MapControlSearch component.
 *
 * Объект wikiMapControlSearch содержит описания свойств для компонента MapControlSearch.
 */
export const wikiMapControlSearch: StorybookArgsToList = {
  'mapControlSearch.placeType': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      options: ['country', 'region', 'city', 'district', 'street', 'address', 'pointOfInterest'],
      description: {
        en: 'Target geographic entity type used when extracting the string value',
        ru: 'Целевой тип географического объекта при извлечении строкового значения'
      }
    }
  },
  'mapControlSearch.strict': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Restricts provider autocomplete strictly to placeType when supported (false by default for free map search)',
        ru: 'Строго ограничивает подсказки типом placeType (по умолчанию false для свободного поиска по карте)'
      }
    }
  },
  'mapControlSearch.countryCode': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'ISO 3166-1 alpha-2 country code filter forwarded to the places service',
        ru: 'Фильтр по коду страны ISO 3166-1 alpha-2 для сервиса поиска мест'
      }
    }
  },
  'mapControlSearch.region': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hidden region or province name prepended to outgoing search queries',
        ru: 'Скрытое название области/региона, добавляемое к запросам поиска'
      }
    },
    hide: true
  },
  'mapControlSearch.city': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hidden city name prepended to outgoing search queries',
        ru: 'Скрытое название города, добавляемое к запросам поиска'
      }
    },
    hide: true
  },
  'mapControlSearch.queryPrefix': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Additional hidden prefix string or list prepended to outgoing search queries',
        ru: 'Дополнительный скрытый префикс (строка или массив) для поисковых запросов'
      }
    },
    hide: true
  },
  'mapControlSearch.placesService': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Explicit PlacesServiceContract instance overriding automatic provider resolution',
        ru: 'Явный экземпляр PlacesServiceContract вместо автоматического выбора сервиса'
      }
    },
    hide: true
  },
  'mapControlSearch.provider': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Map provider override (defaults to the ancestor Map provider)',
        ru: 'Переопределение провайдера карт (по умолчанию наследуется от родительского Map)'
      }
    }
  },
  'mapControlSearch.providerCountryCode': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'ISO country code override for MapConfig provider resolution',
        ru: 'ISO-код страны для выбора провайдера в MapConfig'
      }
    },
    hide: true
  },
  'mapControlSearch.rules': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Optional place normalization rules (PlaceRules instance, PlaceRuleSet, or array)',
        ru: 'Необязательные правила нормализации мест (PlaceRules, PlaceRuleSet или массив)'
      }
    },
    hide: true
  },
  'mapControlSearch.near': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Reference coordinates for biasing autocomplete suggestions (defaults to parent Map center)',
        ru: 'Опорные координаты для приоритета подсказок (по умолчанию центр родительского Map)'
      }
    },
    hide: true
  },
  'mapControlSearch.radius': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Bias radius in meters around the reference coordinates',
        ru: 'Радиус приоритета подсказок в метрах вокруг опорной точки'
      }
    },
    hide: true
  },
  'mapControlSearch.bounds': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Rectangular geographic bounds restricting autocomplete suggestions',
        ru: 'Прямоугольная географическая область для ограничения подсказок'
      }
    },
    hide: true
  },
  'mapControlSearch.moveMap': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Automatically flies the parent Map viewport to the selected place coordinates',
        ru: 'Автоматически переносит камеру родительского Map к выбранному месту'
      }
    }
  },
  'mapControlSearch.zoom': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Target zoom level applied when flying to a selected place',
        ru: 'Целевой уровень масштаба при перелёте карты к выбранному месту'
      }
    }
  },
  'mapControlSearch.showMarker': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Places and manages a temporary marker at the selected search location',
        ru: 'Ставит и обновляет временный маркер в найденной точке поиска'
      }
    }
  },
  'mapControlSearch.markerId': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Unique marker identifier used when showMarker is enabled',
        ru: 'Идентификатор временного маркера результата поиска'
      }
    },
    hide: true
  },
  'mapControlSearch.clearable': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays the clear button inside the search input',
        ru: 'Отображает кнопку очистки внутри поля поиска'
      }
    }
  },
  'mapControlSearch.place': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Selected place data snapshot, syncable via v-model:place',
        ru: 'Снимок данных выбранного места с поддержкой v-model:place'
      }
    },
    hide: true
  },
  'mapControlSearch.coordinates': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Selected place coordinates, syncable via v-model:coordinates',
        ru: 'Координаты выбранного места с поддержкой v-model:coordinates'
      }
    },
    hide: true
  },
  'mapControlSearch.inputPlaceAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to the embedded InputPlace component',
        ru: 'Дополнительные атрибуты для встроенного компонента InputPlace'
      }
    },
    hide: true
  }
}
