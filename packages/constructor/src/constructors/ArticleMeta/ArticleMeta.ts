import { isDangerousProtocol } from '@dxtmisha/media'
import {
  type ConstrItems,
  DesignLogicAbstract,
  GeoIntl,
  GeoRef,
  isFilled,
  isFilledOrNumber
} from '@dxtmisha/functional'

import { TextInclude } from '../../classes/TextInclude'
import { FormattedDateInclude } from '../FormattedDate'
import { ImageInclude } from '../Image'
import { SkeletonInclude } from '../Skeleton'

import type { ArticleMetaSlotData } from './basicTypes'
import type { ArticleMetaProps } from './props'
import type { ArticleMetaComponents, ArticleMetaEmits, ArticleMetaSlots } from './types'

/** ArticleMeta dependency constructors type / Тип конструкторов зависимостей ArticleMeta */
export type ArticleMetaConstructors = {
  /** Publication date constructor / Конструктор даты публикации */
  date: typeof FormattedDateInclude
  /** Author photo constructor / Конструктор фото автора */
  image: typeof ImageInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
}

/**
 * ArticleMeta orchestrator: author, publication date, reading time and views of an article.
 *
 * Оркестратор ArticleMeta: автор, дата публикации, время чтения и просмотры статьи.
 */
export class ArticleMeta extends DesignLogicAbstract<
  HTMLDivElement,
  ArticleMetaComponents,
  ArticleMetaEmits,
  ArticleMetaSlots,
  ArticleMetaProps,
  ArticleMetaConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ArticleMetaConstructors> = {
    date: {
      item: FormattedDateInclude,
      canCreate: () => this.hasDate(),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          value: this.props.date,
          language: this.props.language,
          ...(this.props.isSkeleton ? { isSkeleton: true } : {})
        })
      ]
    },
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        undefined,
        () => (this.props.isSkeleton ? { isSkeleton: true } : {})
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classText']),
    text: TextInclude.getConstrItem(this.props)
  }

  /** Data passed to slots / Данные для слотов */
  get slotData(): ArticleMetaSlotData {
    return {
      author: this.props.author,
      date: this.props.date,
      readingTime: this.props.readingTime,
      views: this.props.views
    }
  }

  /** Whether the publication date is set / Задана ли дата публикации */
  hasDate(): boolean {
    return this.props.date !== undefined
      && this.props.date !== null
      && this.props.date !== ''
  }

  /**
   * Address of the author page. Dangerous protocols are rejected.
   *
   * Адрес страницы автора. Опасные протоколы отклоняются.
   * @returns address or undefined / адрес или undefined
   */
  getAuthorHref(): string | undefined {
    const href = this.props.authorHref

    return isFilled(href) && !isDangerousProtocol(href) ? href : undefined
  }

  /**
   * Text with the reading time.
   *
   * Текст со временем чтения.
   * @returns text or undefined / текст или undefined
   */
  getReadingTimeText(): string | undefined {
    const minutes = this.props.readingTime

    if (!isFilledOrNumber(minutes)) {
      return undefined
    }

    return this.i('text').readingTime?.replace('[minutes]', String(minutes))
  }

  /**
   * Text with the localized number of views.
   *
   * Текст с локализованным количеством просмотров.
   * @returns text or undefined / текст или undefined
   */
  getViewsText(): string | undefined {
    const views = this.props.views

    if (!isFilledOrNumber(views)) {
      return undefined
    }

    const count = GeoIntl.getInstance(
      isFilled(this.props.language) ? this.props.language : GeoRef.getLocation().value
    ).number(views)

    return this.i('text').viewsCount?.replace('[count]', count)
  }
}
