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
import { CardMediaAutoplayOnHover, CardMediaInclude } from '../CardMedia'
import { PriceInclude } from '../Price'
import { RatingInclude } from '../Rating'
import { SkeletonInclude } from '../Skeleton'

import type { ProductCardSlotData } from './basicTypes'
import type { ProductCardProps } from './props'
import type {
  ProductCardComponents,
  ProductCardEmits,
  ProductCardSlots
} from './types'

/** ProductCard dependency constructors type / Тип конструкторов зависимостей ProductCard */
export type ProductCardConstructors = {
  /** Footer buttons constructor / Конструктор кнопок подвала */
  actions: typeof ActionsInclude
  /** Autoplay on hover constructor / Конструктор автовоспроизведения по наведению */
  autoplayOnHover: typeof CardMediaAutoplayOnHover
  /** Description constructor / Конструктор описания */
  description: typeof DescriptionInclude
  /** Title link constructor / Конструктор ссылки названия */
  event: typeof EventClickInclude
  /** Media area constructor / Конструктор медиаобласти */
  media: typeof CardMediaInclude
  /** Price constructor / Конструктор цены */
  price: typeof PriceInclude
  /** Rating constructor / Конструктор рейтинга */
  rating: typeof RatingInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * ProductCard orchestrator: composes media, rating, price and buttons of a product.
 *
 * Оркестратор ProductCard: собирает медиа, рейтинг, цену и кнопки товара.
 */
export class ProductCard extends DesignLogicAbstract<
  HTMLDivElement,
  ProductCardComponents,
  ProductCardEmits,
  ProductCardSlots,
  ProductCardProps,
  ProductCardConstructors
> {
  /** Identifier of the title / Идентификатор названия */
  readonly titleId: string = getElementId()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ProductCardConstructors> = {
    actions: {
      item: ActionsInclude,
      canCreate: () => ActionsInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getSkeletonBinds(),
        undefined,
        this.emits
      ]
    },
    autoplayOnHover: {
      item: CardMediaAutoplayOnHover,
      canCreate: () => CardMediaAutoplayOnHover.is(this.props),
      parameters: () => [this.props]
    },
    description: {
      item: DescriptionInclude,
      canCreate: () => DescriptionInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item)
      ]
    },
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
    price: {
      item: PriceInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getSkeletonBinds()
      ]
    },
    rating: {
      item: RatingInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getSkeletonBinds()
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classText']
      ]
    }
  }

  /** Bindings of the root element / Привязки корневого элемента */
  get binds(): ConstrBind {
    return {
      ...this.callInstance('autoplayOnHover', item => item.binds, {}),
      ...isFilledOrNumber(this.props.label) || this.slots?.title
        ? AriaStaticInclude.labelledby(this.titleId)
        : {}
    }
  }

  /** Data passed to slots / Данные для слотов */
  get slotData(): ProductCardSlotData {
    return {
      label: this.props.label,
      brand: this.props.brand,
      price: this.props.price,
      priceOld: this.props.priceOld,
      currency: this.props.currency,
      rating: this.props.rating,
      ratingCount: this.props.ratingCount,
      stock: this.props.stock,
      unavailable: Boolean(this.props.unavailable)
    }
  }

  /** State classes of the root element / Классы состояний корневого элемента */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('link')]: this.isLink()
    }
  }

  /** Whether the title is a link / Является ли название ссылкой */
  isLink(): boolean {
    return isFilled(this.props.href) || isFilled(this.props.to)
  }

  /** Whether there is something to show in the media area / Есть ли что показать в медиаобласти */
  isMedia(): boolean {
    return CardMediaInclude.is(this.props)
      || Boolean(
        this.slots?.media
        || this.slots?.badges
        || this.slots?.mediaActions
        || this.slots?.overlay
      )
  }

  /**
   * Properties of the media area. The whole card is hovered, because the stretched link
   * covers the media, so autoplay on hover is handled here and not passed further.
   *
   * Свойства медиаобласти. Наводятся на всю карточку, потому что растянутая ссылка
   * накрывает медиа, поэтому автовоспроизведение по наведению обрабатывается здесь и не передаётся дальше.
   */
  protected getMediaProps(): ProductCardProps {
    return this.callInstance(
      'autoplayOnHover',
      item => ({
        ...this.props,
        autoplayOnHover: undefined,
        carouselAttrs: item.carouselAttrs
      }),
      this.props
    ) ?? this.props
  }

  /** Skeleton state passed to embedded components / Состояние скелетона для вложенных компонентов */
  protected getSkeletonBinds() {
    return this.props.isSkeleton ? { isSkeleton: true } : {}
  }
}
