import type { NumberOrString, NumberOrStringOrDate } from '@dxtmisha/functional'

/** Data passed to the ArticleCard slots / Данные, передаваемые в слоты ArticleCard */
export type ArticleCardSlotData = {
  /** Title of the article / Заголовок статьи */
  label?: NumberOrString
  /** Category of the article / Рубрика статьи */
  rubric?: string
  /** Author name / Имя автора */
  author?: string
  /** Publication date / Дата публикации */
  date?: NumberOrStringOrDate
}
