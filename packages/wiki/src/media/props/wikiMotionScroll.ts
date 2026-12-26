import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of MotionScroll properties
 *
 * Описания свойств MotionScroll
 */
export const wikiMotionScroll: StorybookArgsToList = {
  'motionScroll.maxPage': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Maximum allowed page index',
        ru: 'Максимальный допустимый индекс страницы'
      }
    }
  },
  'motionScroll.minPage': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Minimum allowed page index',
        ru: 'Минимальный допустимый индекс страницы'
      }
    }
  },
  'motionScroll.modelPage': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Active page index for two-way binding via v-model:modelPage (takes precedence over page)',
        ru: 'Активный индекс страницы для двусторонней привязки v-model:modelPage (имеет приоритет над page)'
      }
    },
    hide: true
  },
  'motionScroll.page': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Active page index for two-way binding via v-model:page',
        ru: 'Активный индекс страницы для двусторонней привязки v-model:page'
      }
    }
  },
  'motionScroll.preserveScroll': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Preserves visual scroll offset when content is prepended at the top edge',
        ru: 'Сохраняет визуальную позицию прокрутки при добавлении содержимого сверху'
      }
    }
  },
  'motionScroll.step': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Number of pages shifted per edge trigger',
        ru: 'Количество страниц смещения за одно срабатывание границы'
      }
    }
  },
  'motionScroll.tag': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: ['div', 'section', 'article', 'main', 'aside'],
      description: {
        en: 'Root HTML tag name for the scroll container',
        ru: 'Имя корневого HTML-тега для контейнера прокрутки'
      }
    }
  },
  'motionScroll.threshold': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'IntersectionObserver rootMargin around the scroll container',
        ru: 'Значение rootMargin наблюдателя IntersectionObserver относительно контейнера прокрутки'
      }
    }
  }
}
