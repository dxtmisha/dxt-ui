import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiMap object contains descriptions of properties for the Map component.
 *
 * Объект wikiMap содержит описания свойств для компонента Map.
 */
export const wikiMap: StorybookArgsToList = {
  'map.mapView': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Explicit MapView instance overriding automatic useMapView() provider resolution',
        ru: 'Явный экземпляр MapView, переопределяющий автоматический выбор провайдера через useMapView()'
      }
    },
    hide: true
  },
  'map.geolocation': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Explicit geolocation service instance used by map controls and locateUser()',
        ru: 'Явный экземпляр сервиса геолокации для контролов карты и метода locateUser()'
      }
    },
    hide: true
  },
  'map.provider': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Map provider name override (e.g., google, yandex, openstreetmap, mapbox, goong, vietmap)',
        ru: 'Переопределение имени провайдера карт (например, google, yandex, openstreetmap, mapbox, goong, vietmap)'
      }
    }
  },
  'map.providerCountryCode': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'ISO country code override used by MapConfig to select a regional map provider',
        ru: 'ISO-код страны для выбора регионального провайдера карт в MapConfig'
      }
    },
    hide: true
  },
  'map.mapId': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Optional provider map identifier (e.g. Google Maps Map ID)',
        ru: 'Необязательный идентификатор карты провайдера (например, Google Maps Map ID)'
      }
    },
    hide: true
  },
  'map.mapStyle': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Custom provider map style URL or identifier',
        ru: 'Пользовательский URL или идентификатор стиля карты провайдера'
      }
    },
    hide: true
  },
  'map.showMainMarker': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Creates the provider main marker at the map center',
        ru: 'Создаёт основную метку провайдера в центре карты'
      }
    },
    hide: true
  },
  'map.moveMarkerOnClick': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Moves the provider main marker to clicked map coordinates',
        ru: 'Перемещает основную метку провайдера в точку клика по карте'
      }
    },
    hide: true
  },
  'map.nativeControls': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Provider-specific native controls configuration override',
        ru: 'Явное переопределение нативных элементов управления провайдера'
      }
    },
    hide: true
  },
  'map.iconEmpty': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Icon displayed inside the empty state overlay',
        ru: 'Иконка, отображаемая в пустом состоянии карты'
      }
    },
    hide: true
  },
  'map.bordered': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Displays an outline border around the map container',
        ru: 'Отображает контурную рамку вокруг контейнера карты'
      }
    }
  },
  'map.elevated': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Applies surface elevation shadow to the map container',
        ru: 'Добавляет тень возвышения к контейнеру карты'
      }
    }
  },
  'map.center': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Map viewport center coordinates ({ latitude, longitude }), syncable via v-model:center',
        ru: 'Координаты центра области просмотра карты ({ latitude, longitude }) с поддержкой v-model:center'
      }
    }
  },
  'map.zoom': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Current zoom level, syncable via v-model:zoom',
        ru: 'Текущий уровень масштабирования карты с поддержкой v-model:zoom'
      }
    }
  },
  'map.minZoom': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Minimum allowed zoom level',
        ru: 'Минимально допустимый уровень масштаба'
      }
    }
  },
  'map.maxZoom': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Maximum allowed zoom level',
        ru: 'Максимально допустимый уровень масштаба'
      }
    }
  },
  'map.mapType': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      options: ['roadmap', 'satellite', 'hybrid', 'terrain'],
      description: {
        en: 'Active base map layer type, syncable via v-model:mapType',
        ru: 'Активный тип базового слоя карты с поддержкой v-model:mapType'
      }
    }
  },
  'map.theme': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['light', 'dark', 'auto'],
      description: {
        en: 'Visual color theme forwarded to the underlying map provider',
        ru: 'Цветовая тема оформления, передаваемая провайдеру карт'
      }
    }
  },
  'map.aspectRatio': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['wide', 'standard', 'square', 'auto'],
      description: {
        en: 'Map container aspect ratio preset',
        ru: 'Пресет соотношения сторон контейнера карты'
      }
    }
  },
  'map.controlsMode': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      options: ['custom', 'native'],
      description: {
        en: 'Controls mode: custom modular controls or provider native UI controls',
        ru: 'Режим элементов управления: пользовательские модульные контролы или нативные контролы провайдера'
      }
    }
  },
  'map.showControls': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Automatically renders the built-in MapControls toolbar in custom controls mode',
        ru: 'Автоматически рендерит встроенную панель MapControls в режиме пользовательских контролов'
      }
    }
  },
  'map.controlsPosition': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['topStart', 'topEnd', 'bottomStart', 'bottomEnd'],
      description: {
        en: 'Corner position of the auto-rendered MapControls toolbar',
        ru: 'Угловая позиция автоматически отображаемой панели MapControls'
      }
    }
  },
  'map.controlsDirection': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['vertical', 'horizontal'],
      description: {
        en: 'Flex direction of the auto-rendered MapControls toolbar',
        ru: 'Направление расположения кнопок автоматической панели MapControls'
      }
    }
  },
  'map.showZoom': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows zoom in/out buttons inside the auto-rendered controls toolbar',
        ru: 'Показывает кнопки масштабирования внутри автоматической панели контролов'
      }
    }
  },
  'map.showGeolocation': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows current-location button inside the auto-rendered controls toolbar',
        ru: 'Показывает кнопку определения геолокации внутри автоматической панели контролов'
      }
    }
  },
  'map.showMapType': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows base map layer switcher inside the auto-rendered controls toolbar',
        ru: 'Показывает переключатель типов слоёв внутри автоматической панели контролов'
      }
    }
  },
  'map.showScale': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows geodesic scale bar control in scalePosition corner',
        ru: 'Показывает линейку геодезического масштаба в углу scalePosition'
      }
    }
  },
  'map.scalePosition': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['topStart', 'topEnd', 'bottomStart', 'bottomEnd'],
      description: {
        en: 'Corner position of the auto-rendered scale bar',
        ru: 'Угловая позиция автоматически отображаемой линейки масштаба'
      }
    }
  },
  'map.showSearch': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows place search input control in searchPosition corner',
        ru: 'Показывает поле поиска мест на карте в углу searchPosition'
      }
    }
  },
  'map.searchPosition': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['topStart', 'topEnd', 'bottomStart', 'bottomEnd'],
      description: {
        en: 'Corner position of the auto-rendered place search input',
        ru: 'Угловая позиция автоматически отображаемого поля поиска мест'
      }
    }
  },
  'map.searchPlaceholder': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Placeholder override for the auto-rendered place search input',
        ru: 'Плейсхолдер для автоматически отображаемого поля поиска мест'
      }
    }
  },
  'map.mapControlSearchAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to the built-in MapControlSearch component',
        ru: 'Дополнительные атрибуты для встроенного компонента MapControlSearch'
      }
    },
    hide: true
  },
  'map.showFullscreen': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows fullscreen toggle button inside auto-rendered controls',
        ru: 'Показывает кнопку полноэкранного режима в автоматической панели контролов'
      }
    }
  },
  'map.showFitMarkers': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows fit-all-markers button inside auto-rendered controls',
        ru: 'Показывает кнопку подгонки области просмотра под все метки'
      }
    }
  },
  'map.markers': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Declarative list of map markers rendered on the map',
        ru: 'Декларативный список меток, отображаемых на карте'
      }
    },
    hide: true
  },
  'map.polylines': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Declarative list of polyline routes rendered on the map',
        ru: 'Декларативный список полилиний и маршрутов, отображаемых на карте'
      }
    },
    hide: true
  },
  'map.polygons': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Declarative list of filled polygons rendered on the map',
        ru: 'Декларативный список многоугольников, отображаемых на карте'
      }
    },
    hide: true
  },
  'map.circles': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Declarative list of geographic radius circles rendered on the map',
        ru: 'Декларативный список географических окружностей, отображаемых на карте'
      }
    },
    hide: true
  },
  'map.error': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Forces the map error overlay state externally',
        ru: 'Принудительно активирует состояние ошибки карты'
      }
    }
  },
  'map.errorMessage': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Custom message rendered inside the error state overlay',
        ru: 'Пользовательское сообщение в оверлее ошибки карты'
      }
    }
  }
}
