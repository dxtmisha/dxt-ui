import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiMapControlZoom object contains descriptions of properties for the MapControlZoom component.
 *
 * Объект wikiMapControlZoom содержит описания свойств для компонента MapControlZoom.
 */
export const wikiMapControlZoom: StorybookArgsToList = {
  'mapControlZoom.zoom': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Explicit current zoom level override (falls back to parent Map context)',
        ru: 'Явное переопределение текущего уровня масштаба (по умолчанию берётся из контекста Map)'
      }
    }
  },
  'mapControlZoom.minZoom': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Minimum zoom boundary disabling the zoom-out button when reached',
        ru: 'Нижняя граница масштаба, отключающая кнопку уменьшения при достижении'
      }
    }
  },
  'mapControlZoom.maxZoom': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Maximum zoom boundary disabling the zoom-in button when reached',
        ru: 'Верхняя граница масштаба, отключающая кнопку увеличения при достижении'
      }
    }
  },
  'mapControlZoom.step': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Zoom delta applied per click',
        ru: 'Шаг изменения масштаба за одно нажатие'
      }
    }
  },
  'mapControlZoom.showLevel': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Displays the rounded numeric zoom level between zoom-in and zoom-out buttons',
        ru: 'Отображает округлённое числовое значение масштаба между кнопками увеличения и уменьшения'
      }
    }
  },
  'mapControlZoom.direction': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['vertical', 'horizontal'],
      description: {
        en: 'Orientation of the zoom buttons stack',
        ru: 'Ориентация расположения кнопок масштабирования'
      }
    }
  },
  'mapControlZoom.iconZoomIn': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Custom icon for the zoom-in button',
        ru: 'Пользовательская иконка кнопки увеличения масштаба'
      }
    }
  },
  'mapControlZoom.iconZoomOut': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Custom icon for the zoom-out button',
        ru: 'Пользовательская иконка кнопки уменьшения масштаба'
      }
    }
  }
}
