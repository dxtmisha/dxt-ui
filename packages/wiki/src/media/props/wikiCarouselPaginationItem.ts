import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of CarouselPaginationItem properties
 *
 * Описания свойств CarouselPaginationItem
 */
export const wikiCarouselPaginationItem: StorybookArgsToList = {
  'carouselPaginationItem.scale': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['none', 'xs', 'sm', 'md'],
      description: {
        en: 'Scale variant for dynamic pagination indicators',
        ru: 'Вариант масштаба для динамических индикаторов пагинации'
      },
      value: 'md'
    },
    isDemo: true
  },
  'carouselPaginationItem.type': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['bullet', 'dot', 'line'],
      description: {
        en: 'Visual indicator style: bullet (expands when selected), dot (fixed circle), or line (elongated bar)',
        ru: 'Визуальный тип индикатора: bullet (расширяется при выборе), dot (фиксированная точка) или line (линия)'
      },
      value: 'dot'
    },
    isDemo: true
  },
  'carouselPaginationItem.vertical': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Vertical orientation for bullet and line indicators',
        ru: 'Вертикальная ориентация для индикаторов типов bullet и line'
      }
    },
    isDemo: true
  },
  'carouselPaginationItem.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Slide index or identifier associated with the pagination indicator',
        ru: 'Индекс или идентификатор слайда, связанный с индикатором пагинации'
      },
      value: '1'
    },
    hide: true
  }
}
