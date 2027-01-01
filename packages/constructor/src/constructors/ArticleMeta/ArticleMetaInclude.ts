import { getObjectNoUndefined, isFilled, isFilledOrNumber } from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'

import type { ArticleMetaPropsInclude } from './basicTypes'
import type { ArticleMetaProps } from './props'
import type { ArticleMetaExpose, ArticleMetaSlots } from './types'

/**
 * Embeds the ArticleMeta component into other components.
 *
 * Подключает компонент ArticleMeta внутри других компонентов.
 */
export class ArticleMetaInclude extends ComponentIncludeAbstract<
  ArticleMetaPropsInclude,
  ArticleMetaProps,
  ArticleMetaExpose,
  ArticleMetaSlots
> {
  /**
   * Checks whether there is any information about the article to show.
   *
   * Проверяет, есть ли какие-то сведения о статье для показа.
   * @param props input properties / входные свойства
   * @returns true if the component should be shown / true, если компонент нужно показать
   */
  static is(props?: ArticleMetaPropsInclude): boolean {
    return isFilled(props?.author)
      || Boolean(props?.date)
      || isFilledOrNumber(props?.readingTime)
      || isFilledOrNumber(props?.views)
      || Boolean(props?.articleMetaAttrs)
  }

  /** Component sub-name / Имя субкомпонента */
  protected override readonly name = 'articleMeta'
  /** Property name with raw attributes / Имя свойства с атрибутами */
  protected override readonly propsAttrsName = 'articleMetaAttrs'
  /** The element reference is not needed / Ссылка на элемент не нужна */
  protected override readonly hasInitElement = false

  /** Whether the component should be displayed / Нужно ли отображать компонент */
  override get is(): boolean {
    return ArticleMetaInclude.is(this.getProps())
  }

  /** Properties built from the parent / Свойства, собранные из родителя */
  protected override getExtra(): Partial<ArticleMetaProps> {
    const props = this.getProps()

    return {
      ...super.getExtra(),
      ...getObjectNoUndefined({
        author: props.author,
        date: props.date,
        readingTime: props.readingTime,
        views: props.views
      })
    }
  }
}
