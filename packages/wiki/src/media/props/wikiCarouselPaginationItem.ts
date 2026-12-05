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
