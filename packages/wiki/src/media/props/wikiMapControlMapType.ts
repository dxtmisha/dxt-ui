import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiMapControlMapType object contains descriptions of properties for the MapControlMapType component.
 *
 * Объект wikiMapControlMapType содержит описания свойств для компонента MapControlMapType.
 */
export const wikiMapControlMapType: StorybookArgsToList = {
  'mapControlMapType.types': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Ordered list of selectable base map layer types (roadmap, satellite, hybrid, terrain)',
        ru: 'Список доступных типов базовых слоёв карты (roadmap, satellite, hybrid, terrain)'
      }
    }
  },
  'mapControlMapType.mode': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['menu', 'buttons'],
      description: {
        en: 'Presentation mode: compact dropdown menu or inline toggle button group',
        ru: 'Режим отображения: компактное выпадающее меню или ряд кнопок-переключателей'
      }
    }
  },
  'mapControlMapType.direction': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      options: ['horizontal', 'vertical'],
      description: {
        en: 'Layout direction of layer buttons in buttons mode',
        ru: 'Направление расположения кнопок слоёв в режиме buttons'
      }
    }
  },
  'mapControlMapType.mapType': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      options: ['roadmap', 'satellite', 'hybrid', 'terrain'],
      description: {
        en: 'Active base map layer type (falls back to parent Map context)',
        ru: 'Активный тип базового слоя карты (по умолчанию берётся из контекста Map)'
      }
    }
  },
  'mapControlMapType.iconMapType': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Custom icon for the dropdown menu trigger button',
        ru: 'Пользовательская иконка кнопки-триггера выпадающего меню слоёв'
      }
    }
  }
}
