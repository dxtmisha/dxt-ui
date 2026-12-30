import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiMapControlGeolocation object contains descriptions of properties for the MapControlGeolocation component.
 *
 * Объект wikiMapControlGeolocation содержит описания свойств для компонента MapControlGeolocation.
 */
export const wikiMapControlGeolocation: StorybookArgsToList = {
  'mapControlGeolocation.geolocation': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Explicit MapGeolocationContract instance for standalone or custom usage',
        ru: 'Явный экземпляр сервиса геолокации MapGeolocationContract для автономного или кастомного использования'
      }
    },
    hide: true
  },
  'mapControlGeolocation.geolocationOptions': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Browser geolocation options passed to getCoordinates() / getPlace()',
        ru: 'Параметры браузерной геолокации, передаваемые в getCoordinates() / getPlace()'
      }
    },
    hide: true
  },
  'mapControlGeolocation.provider': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Map provider name override used for standalone geolocation and reverse geocoding',
        ru: 'Переопределение имени провайдера карт для автономной геолокации и обратного геокодирования'
      }
    },
    hide: true
  },
  'mapControlGeolocation.providerCountryCode': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'ISO country code override used by MapConfig to select the geolocation provider',
        ru: 'ISO-код страны для выбора провайдера геолокации через MapConfig'
      }
    },
    hide: true
  },
  'mapControlGeolocation.flyTo': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Smoothly pans and zooms parent Map to located coordinates upon success',
        ru: 'Плавно перемещает родительскую карту к найденным координатам после определения'
      }
    }
  },
  'mapControlGeolocation.zoom': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Target zoom level applied when moving the map to located coordinates',
        ru: 'Целевой уровень масштаба при перемещении карты к найденным координатам'
      }
    }
  },
  'mapControlGeolocation.resolvePlace': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Performs reverse geocoding to include PlaceAbstract and MapPlaceData in the locate event',
        ru: 'Выполняет обратное геокодирование для включения PlaceAbstract и MapPlaceData в событие locate'
      }
    }
  },
  'mapControlGeolocation.iconGeolocation': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Custom icon for the locate-me trigger button',
        ru: 'Пользовательская иконка кнопки определения местоположения'
      }
    }
  }
}
