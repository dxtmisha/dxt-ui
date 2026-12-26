import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiCarousel object contains descriptions of own properties for the Carousel component
 *
 * Объект wikiCarousel содержит описание собственных свойств для компонента Carousel
 */
export const wikiCarousel: StorybookArgsToList = {
  'carousel.arrowsPosition': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['inside', 'outside', 'bottom', 'top'],
      description: {
        en: 'Placement of navigation arrow controls relative to the viewport',
        ru: 'Расположение кнопок навигации относительно области просмотра'
      }
    },
    hide: true
  },
  'carousel.autoplay': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      type: ['number', 'boolean'],
      description: {
        en: 'Enables autoplay; a positive number defines the interval in milliseconds',
        ru: 'Включает автовоспроизведение; положительное число задаёт интервал в мс'
      }
    },
    hide: true
  },
  'carousel.autoplayDelay': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Default autoplay interval in milliseconds when autoplay is true',
        ru: 'Интервал автовоспроизведения по умолчанию в мс при autoplay: true'
      }
    },
    hide: true
  },
  'carousel.autoplayDirection': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: ['next', 'previous'],
      description: {
        en: 'Autoplay movement direction',
        ru: 'Направление движения автовоспроизведения'
      }
    },
    hide: true
  },
  'carousel.drag': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables desktop mouse pointer drag-to-scroll',
        ru: 'Включает перетаскивание мышью для прокрутки на десктопе'
      }
    },
    hide: true
  },
  'carousel.hideArrowsIfFit': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hides navigation arrows when all slides fit within the viewport',
        ru: 'Скрывает стрелки, когда все слайды помещаются в область просмотра'
      }
    },
    hide: true
  },
  'carousel.hideDisabledArrows': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hides disabled arrow controls instead of keeping them disabled',
        ru: 'Скрывает отключённые стрелки вместо отображения в неактивном состоянии'
      }
    },
    hide: true
  },
  'carousel.hideUnselected': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.aria,
      description: {
        en: 'Hides off-screen unselected slides from assistive technologies',
        ru: 'Скрывает неактивные слайды вне экрана от вспомогательных технологий'
      }
    },
    hide: true
  },
  'carousel.list': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Optional list of slide items rendered via CarouselItem',
        ru: 'Необязательный список слайдов, отображаемых через CarouselItem'
      },
      value: [
        { image: 'https://picsum.photos/1200/700?random=1', imageAttrs: { alt: 'Mountain Sunrise' } },
        { image: 'https://picsum.photos/1200/700?random=2', imageAttrs: { alt: 'Coastal Horizon' } },
        { image: 'https://picsum.photos/1200/700?random=3', imageAttrs: { alt: 'Desert Dunes' } },
        { image: 'https://picsum.photos/1200/700?random=4', imageAttrs: { alt: 'Forest Mist' } },
        { image: 'https://picsum.photos/1200/700?random=5', imageAttrs: { alt: 'City Skyline' } },
        { image: 'https://picsum.photos/1200/700?random=6', imageAttrs: { alt: 'Autumn Trail' } }
      ]
    },
    hide: true
  },
  'carousel.loop': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Wraps navigation and autoplay around start and end edges',
        ru: 'Зацикливает навигацию и автовоспроизведение по краям'
      }
    },
    hide: true
  },
  'carousel.paginationPosition': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['inside', 'outside', 'top'],
      description: {
        en: 'Placement of pagination indicators relative to the viewport',
        ru: 'Расположение индикаторов пагинации относительно области просмотра'
      }
    },
    hide: true
  },
  'carousel.pauseOnFocus': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Pauses autoplay while focus is inside the carousel',
        ru: 'Ставит автовоспроизведение на паузу при фокусе внутри карусели'
      }
    },
    hide: true
  },
  'carousel.pauseOnHover': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Pauses autoplay while pointer hovers the carousel',
        ru: 'Ставит автовоспроизведение на паузу при наведении указателя'
      }
    },
    hide: true
  },
  'carousel.pauseOnInteraction': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Permanently pauses autoplay after manual navigation or scroll interaction',
        ru: 'Останавливает автовоспроизведение после ручного взаимодействия'
      }
    },
    hide: true
  },
  'carousel.selected': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Current 1-based selected slide index',
        ru: 'Текущий выбранный индекс слайда (начиная с 1)'
      },
      value: 1
    },
    hide: true
  },
  'carousel.showArrows': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows previous and next navigation arrow controls',
        ru: 'Отображает кнопки навигации «Назад» и «Вперёд»'
      }
    },
    hide: true
  },
  'carousel.showAutoplayControl': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows play/pause control button when autoplay is enabled',
        ru: 'Отображает кнопку паузы/воспроизведения при включённом autoplay'
      }
    },
    hide: true
  },
  'carousel.showPagination': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows carousel pagination indicators',
        ru: 'Отображает индикаторы пагинации карусели'
      }
    },
    hide: true
  },
  'carousel.smooth': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables smooth scrolling behavior',
        ru: 'Включает плавную прокрутку'
      }
    },
    hide: true
  },
  'carousel.snapAlign': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['none', 'start', 'center', 'end'],
      description: {
        en: 'Scroll snapping alignment for slides',
        ru: 'Выравнивание привязки прокрутки для слайдов'
      }
    },
    hide: true
  },
  'carousel.snapStop': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['normal', 'always'],
      description: {
        en: 'Controls whether scroll snapping stops on every slide',
        ru: 'Определяет, останавливается ли прокрутка с привязкой на каждом слайде'
      }
    },
    hide: true
  },
  'carousel.vertical': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Switches carousel scrolling and layout to vertical orientation',
        ru: 'Переключает прокрутку и расположение карусели в вертикальную ориентацию'
      }
    },
    hide: true
  },
  'carousel.wheel': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Converts vertical mouse wheel scrolling into horizontal scrolling',
        ru: 'Преобразует вертикальную прокрутку колесом мыши в горизонтальную'
      }
    },
    hide: true
  }
}
