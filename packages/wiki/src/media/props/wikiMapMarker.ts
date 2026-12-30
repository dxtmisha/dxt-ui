import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiMapMarker object contains descriptions of properties for the MapMarker component.
 *
 * Объект wikiMapMarker содержит описания свойств для компонента MapMarker.
 */
export const wikiMapMarker: StorybookArgsToList = {
  'mapMarker.id': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Stable identifier of the marker registered inside parent Map',
        ru: 'Постоянный идентификатор метки, регистрируемой в родительском Map'
      }
    }
  },
  'mapMarker.coordinates': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Marker geographic position ({ latitude, longitude }), syncable via v-model:coordinates',
        ru: 'Географические координаты метки ({ latitude, longitude }) с поддержкой v-model:coordinates'
      }
    }
  },
  'mapMarker.title': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Tooltip or accessible title of the marker',
        ru: 'Подсказка или доступный заголовок метки'
      }
    }
  },
  'mapMarker.description': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Popup description content displayed when the marker popup opens',
        ru: 'Текст описания во всплывающем окне метки'
      }
    }
  },
  'mapMarker.label': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Short text label rendered on the marker pin',
        ru: 'Короткая текстовая подпись на самой метке'
      }
    }
  },
  'mapMarker.icon': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Custom marker icon descriptor ({ url, size, anchor })',
        ru: 'Конфигурация пользовательской иконки метки ({ url, size, anchor })'
      }
    },
    hide: true
  },
  'mapMarker.color': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Accent color of the default provider marker pin',
        ru: 'Акцентный цвет стандартной метки провайдера'
      }
    }
  },
  'mapMarker.draggable': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables dragging the marker on the map and emitting dragEnd / update:coordinates',
        ru: 'Разрешает перетаскивание метки на карте с генерацией dragEnd и update:coordinates'
      }
    }
  },
  'mapMarker.openPopup': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Automatically opens the marker popup after registration',
        ru: 'Автоматически открывает всплывающее окно метки после регистрации'
      }
    }
  },
  'mapMarker.zIndex': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Stacking order priority relative to sibling markers',
        ru: 'Приоритет наложения относительно соседних меток'
      }
    }
  }
}
