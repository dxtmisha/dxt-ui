import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiTimeline object contains descriptions of all properties for the Timeline component
 *
 * Объект wikiTimeline содержит описание всех свойств для компонента Timeline
 */
export const wikiTimeline: StorybookArgsToList = {
  'timeline.items': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      type: ['TimelineItem[]'],
      description: {
        en: 'Ordered list of timeline events',
        ru: 'Упорядоченный список событий таймлайна'
      }
    },
    hide: true
  },
  'timeline.direction': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['vertical', 'horizontal'],
      description: {
        en: 'Renders the event rail vertically or horizontally',
        ru: 'Отображает линию событий вертикально или горизонтально'
      }
    }
  },
  'timeline.align': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['string'],
      options: ['start', 'alternate', 'end'],
      description: {
        en: 'Positions content relative to the rail (start, alternating sides, or end)',
        ru: 'Располагает контент относительно линии (в начале, поочерёдно или в конце)'
      }
    }
  },
  'timeline.compact': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Reduces spacing between timeline entries',
        ru: 'Уменьшает вертикальные отступы между записями'
      }
    }
  },
  'timeline.reverse': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Displays items in reverse chronological order',
        ru: 'Отображает записи в обратном порядке'
      }
    }
  },
  'timeline.pending': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.status,
      type: ['boolean', 'string'],
      description: {
        en: 'Appends a pulsing pending node (string sets its label)',
        ru: 'Добавляет пульсирующий ожидающий узел (строка задаёт подпись)'
      }
    }
  },
  'timeline.iconAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object'],
      description: {
        en: 'Additional attributes passed to embedded Icon components',
        ru: 'Дополнительные атрибуты для встроенных компонентов Icon'
      }
    },
    hide: true
  }
}
