import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ActionsComponentInclude, ActionsEmitsInclude } from '../Actions'
import type { ArticleMetaComponentInclude } from '../ArticleMeta'
import type { CardMediaComponentInclude, CardMediaEmitsInclude, CardMediaSlotData } from '../CardMedia'
import type { DescriptionSlots } from '../../types/descriptionTypes'
import type { EventClickEmits } from '../../types/eventClickTypes'
import type { ArticleCardSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ArticleCardComponents = ActionsComponentInclude
  & ArticleMetaComponentInclude
  & CardMediaComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ArticleCardEmits = EventClickEmits
  & ActionsEmitsInclude
  & CardMediaEmitsInclude

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ArticleCardExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ArticleCardSlots {
  /** Replaces the image or carousel / Заменяет изображение или карусель */
  media?(props: CardMediaSlotData): any
  /** Replaces the badges / Заменяет бейджи */
  badges?(props: CardMediaSlotData): any
  /** Replaces the buttons over the media / Заменяет кнопки поверх медиа */
  mediaActions?(props: CardMediaSlotData): any
  /** Replaces the category / Заменяет рубрику */
  rubric?(props: ArticleCardSlotData): any
  /** Replaces the title text / Заменяет текст заголовка */
  title?(props: ArticleCardSlotData): any
  /** Additional description content / Дополнительное содержимое описания */
  description?: DescriptionSlots['description']
  /** Replaces the author, date and counters / Заменяет автора, дату и счётчики */
  meta?(props: ArticleCardSlotData): any
  /** Replaces the footer buttons / Заменяет кнопки в подвале */
  actions?(props: ArticleCardSlotData): any
  /** Content after the buttons / Содержимое после кнопок */
  footer?(props: ArticleCardSlotData): any
  /** Additional content of the body / Дополнительное содержимое тела карточки */
  default?(props: ArticleCardSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ArticleCardClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  media: string
  body: string
  rubric: string
  title: string
  link: string
  description: string
  articleMeta: string
  actions: string
  footer: string
  // :classes [!] System label / Системная метка
}
