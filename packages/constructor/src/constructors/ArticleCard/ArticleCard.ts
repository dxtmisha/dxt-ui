import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  getElementId,
  isFilled,
  isFilledOrNumber
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { DescriptionInclude } from '../../classes/DescriptionInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { ActionsInclude } from '../Actions'
import { ArticleMetaInclude } from '../ArticleMeta'
import { CardMediaImage, CardMediaInclude } from '../CardMedia'
import { SkeletonInclude } from '../Skeleton'

import { ArticleCardSchema } from './ArticleCardSchema'

import type { ArticleCardSlotData } from './basicTypes'
import type { ArticleCardProps } from './props'
import type { ArticleCardComponents, ArticleCardEmits, ArticleCardSlots } from './types'

/** ArticleCard dependency constructors type / Тип конструкторов зависимостей ArticleCard */
export type ArticleCardConstructors = {
  /** Footer buttons constructor / Конструктор кнопок подвала */
  actions: typeof ActionsInclude
  /** Description constructor / Конструктор анонса */
  description: typeof DescriptionInclude
  /** Title link constructor / Конструктор ссылки заголовка */
  event: typeof EventClickInclude
  /** Media area constructor / Конструктор медиаобласти */
  media: typeof CardMediaInclude
  /** Author and date constructor / Конструктор автора и даты */
  meta: typeof ArticleMetaInclude
  /** Microdata constructor / Конструктор микроразметки */
  schema: typeof ArticleCardSchema
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * ArticleCard orchestrator: composes media, category, title, announcement and metadata of an article.
 *
 * Оркестратор ArticleCard: собирает медиа, рубрику, заголовок, анонс и метаданные статьи.
 */
export class ArticleCard extends DesignLogicAbstract<
  HTMLDivElement,
  ArticleCardComponents,
  ArticleCardEmits,
  ArticleCardSlots,
  ArticleCardProps,
  ArticleCardConstructors
> {
  /** Identifier of the title / Идентификатор заголовка */
  readonly titleId: string = getElementId()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ArticleCardConstructors> = {
    actions: {
      item: ActionsInclude,
      canCreate: () => ActionsInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getSkeletonActionsBinds(),
        undefined,
        this.emits
      ]
    },
    description: DescriptionInclude.getConstrItem(
      this.props,
      this.naming,
      this.slots,
      () => this.callInstance('skeleton', item => item)
    ),
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        undefined,
        this.emits
      ]
    },
    media: {
      item: CardMediaInclude,
      parameters: () => [
        () => this.getMediaProps(),
        this.naming,
        this.components,
        () => this.getSkeletonBinds(),
        this.emits
      ]
    },
    meta: {
      item: ArticleMetaInclude,
      canCreate: () => ArticleMetaInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getSkeletonBinds()
      ]
    },
    schema: {
      item: ArticleCardSchema,
      parameters: () => [
        this.props,
        () => this.i('event').binds.href,
        () => this.getDateTime()
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classText'])
  }

  /** Bindings of the root element / Привязки корневого элемента */
  get binds(): ConstrBind {
    return {
      ...this.i('schema').binds,
      ...(isFilledOrNumber(this.props.label) || this.slots?.title)
        ? AriaStaticInclude.labelledby(this.titleId)
        : {}
    }
  }

  /** State classes of the root element / Классы состояний корневого элемента */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('link')]: this.isLink()
    }
  }

  /** Data passed to slots / Данные для слотов */
  get slotData(): ArticleCardSlotData {
    return {
      label: this.props.label,
      rubric: this.props.rubric,
      author: this.props.author,
      date: this.props.date
    }
  }

  /** Whether the title is a link / Является ли заголовок ссылкой */
  isLink(): boolean {
    return isFilled(this.props.href) || isFilled(this.props.to)
  }

  /** Whether there is something to show in the media area / Есть ли что показать в медиаобласти */
  isMedia(): boolean {
    return CardMediaInclude.is(this.props)
      || Boolean(this.slots?.media || this.slots?.badges || this.slots?.mediaActions)
  }

  /**
   * Publication date in a machine-readable form.
   *
   * Дата публикации в машиночитаемом виде.
   * @returns date string or undefined / строка даты или undefined
   */
  protected getDateTime(): string | undefined {
    const value = this.props.date

    if (typeof value === 'string') {
      return value || undefined
    }

    const date = value === undefined || value === null ? undefined : new Date(value)

    return date && !Number.isNaN(date.getTime()) ? date.toISOString() : undefined
  }

  /** Properties of the media area / Свойства медиаобласти */
  protected getMediaProps(): ArticleCardProps {
    const label = this.props.label
    const defaults = isFilledOrNumber(label) ? { alt: String(label) } : {}

    return {
      ...this.props,
      imageAttrs: CardMediaImage.getAttrs(defaults, this.props.image, this.props.imageAttrs),
      carouselAttrs: CardMediaImage.getCarouselAttrs(defaults, this.props.carouselAttrs)
    }
  }

  /** Skeleton state of the footer buttons / Состояние скелетона кнопок подвала */
  protected getSkeletonActionsBinds(): ConstrBind {
    // Actions passes the state to its buttons only through their attributes
    return this.props.isSkeleton
      ? {
          buttonAttrs: { ...this.props.actionsAttrs?.buttonAttrs, isSkeleton: true },
          buttonSecondaryAttrs: { ...this.props.actionsAttrs?.buttonSecondaryAttrs, isSkeleton: true }
        }
      : {}
  }

  /** Skeleton state passed to embedded components / Состояние скелетона для вложенных компонентов */
  protected getSkeletonBinds(): { isSkeleton?: boolean } {
    return this.props.isSkeleton ? { isSkeleton: true } : {}
  }
}
