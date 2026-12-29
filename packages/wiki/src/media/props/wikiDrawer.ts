import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiDrawer object contains descriptions of all properties for the Drawer component
 *
 * Объект wikiDrawer содержит описание всех свойств для компонента Drawer
 */
export const wikiDrawer: StorybookArgsToList = {
  'drawer.position': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['right', 'left', 'top', 'bottom'],
      description: {
        en: 'Screen edge from which the drawer panel slides in',
        ru: 'Край экрана, с которого выезжает панель Drawer'
      }
    }
  },
  'drawer.divider': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Displays divider lines separating header, body, and footer',
        ru: 'Отображает разделители между заголовком, содержимым и подвалом'
      }
    }
  },
  'drawer.open': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Controls whether the drawer panel is currently open',
        ru: 'Управляет открытием и закрытием панели Drawer'
      }
    },
    hide: true
  },
  'drawer.modelOpen': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Open state bound via v-model:modelOpen',
        ru: 'Состояние открытия, связанное через v-model:modelOpen'
      }
    },
    hide: true
  },
  'drawer.width': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['sm', 'md', 'lg', 'full', 'auto'],
      description: {
        en: 'Width preset for left and right side drawers',
        ru: 'Пресет ширины для боковых панелей left и right'
      }
    }
  }
}
