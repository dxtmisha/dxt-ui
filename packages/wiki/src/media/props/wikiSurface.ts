import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/** Surface style controls / Настройки оформления панели Surface */
export const wikiSurface: StorybookArgsToList = {
  'surface.elevation': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: [],
      description: {
        en: 'Sets the shadow size and corner radius of the surface',
        ru: 'Задаёт размер тени и радиус скругления углов панели'
      }
    },
    isDemo: true
  },
  'surface.secondary': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Applies a translucent background and a border in the selected palette color',
        ru: 'Добавляет полупрозрачный фон и рамку в цвете выбранной палитры'
      }
    },
    isDemo: true
  }
}
