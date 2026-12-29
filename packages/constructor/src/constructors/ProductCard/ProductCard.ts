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
import { TextInclude } from '../../classes/TextInclude'
import { ActionsInclude } from '../Actions'
import { CardMediaAutoplayOnHover, CardMediaImage, CardMediaInclude } from '../CardMedia'
import { PriceInclude } from '../Price'
import { RatingInclude } from '../Rating'
import { SkeletonInclude } from '../Skeleton'

import { ProductCardSchema } from './ProductCardSchema'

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
  /** Microdata constructor / Конструктор микроразметки */
  schema: typeof ProductCardSchema
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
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
        () => this.getActionsBinds(),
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
    schema: {
      item: ProductCardSchema,
      parameters: () => [
        this.props,
        () => this.i('event').binds.href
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
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /** Bindings of the root element / Привязки корневого элемента */
  get binds(): ConstrBind {
    return {
      ...this.i('schema').binds,
      ...this.callInstance('autoplayOnHover', item => item.binds, {}),
      ...isFilledOrNumber(this.props.label) || this.slots?.title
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
        || this.slots?.mediaBottomActions
        || this.slots?.overlay
      )
  }

  /**
   * Text telling screen readers that the product is unavailable.
   *
   * Текст для программ чтения с экрана о том, что товар недоступен.
   * @returns text or undefined / текст или undefined
   */
  getUnavailableLabel(): string | undefined {
    // A visible availability text or an own slot already says it
    if (
      !this.props.unavailable
      || isFilled(this.props.stock)
      || this.slots?.stock
    ) {
      return undefined
    }

    return this.i('text').unavailable
  }

  /** Skeleton and inert state of the footer buttons / Состояния скелетона и `inert` кнопок подвала */
  protected getActionsBinds(): ConstrBind {
    // Actions passes the state to its buttons only through their attributes
    return {
      ...this.props.unavailable ? { inert: true } : {},
      ...this.props.isSkeleton
        ? {
            buttonAttrs: { ...this.props.actionsAttrs?.buttonAttrs, isSkeleton: true },
            buttonSecondaryAttrs: { ...this.props.actionsAttrs?.buttonSecondaryAttrs, isSkeleton: true }
          }
        : {}
    }
  }

  /**
   * Properties of the media area. The whole card is hovered, because the stretched link
   * covers the media, so autoplay on hover is handled here and not passed further.
   *
   * Свойства медиаобласти. Наводятся на всю карточку, потому что растянутая ссылка
   * накрывает медиа, поэтому автовоспроизведение по наведению обрабатывается здесь и не передаётся дальше.
   */
  protected getMediaProps(): ProductCardProps {
    const autoplayOnHover = this.callInstance(
      'autoplayOnHover',
      item => ({
        autoplayOnHover: undefined,
        carouselAttrs: item.carouselAttrs
      }),
      {}
    )
    const props = { ...this.props, ...autoplayOnHover }
    const label = this.props.label
    const defaults = isFilledOrNumber(label) ? { alt: String(label) } : {}

    // Carousels of different cards need different names for screen readers
    const carouselAttrs = props.carouselAttrs && isFilledOrNumber(label)
      ? { ariaLabel: String(label), ...props.carouselAttrs }
      : props.carouselAttrs

    return {
      ...props,
      actionsInert: Boolean(this.props.unavailable),
      imageAttrs: CardMediaImage.getAttrs(defaults, props.image, props.imageAttrs),
      carouselAttrs: CardMediaImage.getCarouselAttrs(defaults, carouselAttrs)
    }
  }

  /** Skeleton state passed to embedded components / Состояние скелетона для вложенных компонентов */
  protected getSkeletonBinds(): { isSkeleton?: boolean } {
    return this.props.isSkeleton ? { isSkeleton: true } : {}
  }
}
