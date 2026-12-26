import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiAccordion object contains descriptions of own properties for the Accordion component
 *
 * Объект wikiAccordion содержит описание собственных свойств для компонента Accordion
 */
export const wikiAccordion: StorybookArgsToList = {
  'accordion.group': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Group identifier for mutually exclusive auto-closing',
        ru: 'Идентификатор группы для взаимоисключающего автозакрытия'
      }
    },
    hide: true
  }
}
