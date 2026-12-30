import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiMapControls object contains descriptions of properties for the MapControls component.
 *
 * Объект wikiMapControls содержит описания свойств для компонента MapControls.
 */
export const wikiMapControls: StorybookArgsToList = {
  'mapControls.position': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['topStart', 'topEnd', 'bottomStart', 'bottomEnd'],
      description: {
        en: 'Corner anchor position inside the parent Map container (RTL-aware)',
        ru: 'Угловая позиция панели внутри родительского контейнера Map (с поддержкой RTL)'
      }
    }
  },
  'mapControls.direction': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['vertical', 'horizontal'],
      description: {
        en: 'Flex arrangement direction of child map controls',
        ru: 'Направление расположения дочерних контролов карты'
      }
    }
  },
  'mapControls.showZoom': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Auto-renders MapControlZoom when no custom default slot is provided',
        ru: 'Автоматически отображает MapControlZoom при отсутствии пользовательского слота'
      }
    }
  },
  'mapControls.showGeolocation': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Auto-renders MapControlGeolocation inside the toolbar',
        ru: 'Автоматически отображает MapControlGeolocation внутри панели'
      }
    }
  },
  'mapControls.showMapType': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Auto-renders MapControlMapType layer switcher inside the toolbar',
        ru: 'Автоматически отображает переключатель слоёв MapControlMapType внутри панели'
      }
    }
  },
  'mapControls.showScale': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Auto-renders MapControlScale inside the toolbar',
        ru: 'Автоматически отображает линейку масштаба MapControlScale внутри панели'
      }
    }
  },
  'mapControls.showFullscreen': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Auto-renders a fullscreen toggle button connected to parent Map',
        ru: 'Автоматически отображает кнопку полноэкранного режима, связанную с родительским Map'
      }
    }
  },
  'mapControls.showFitMarkers': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Auto-renders a fit-all-markers action button connected to parent Map',
        ru: 'Автоматически отображает кнопку подгонки всех меток, связанную с родительским Map'
      }
    }
  },
  'mapControls.iconFullscreen': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Custom icon for entering fullscreen mode',
        ru: 'Пользовательская иконка входа в полноэкранный режим'
      }
    }
  },
  'mapControls.iconFullscreenExit': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Custom icon for exiting fullscreen mode',
        ru: 'Пользовательская иконка выхода из полноэкранного режима'
      }
    }
  },
  'mapControls.iconFitMarkers': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Custom icon for the fit-all-markers button',
        ru: 'Пользовательская иконка кнопки показа всех меток'
      }
    }
  }
}
