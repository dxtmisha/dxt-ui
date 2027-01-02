import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { ActionsInclude, type ActionsPropsInclude } from '../Actions'
import { CarouselInclude } from '../Carousel'
import { ImageInclude } from '../Image'
import { SkeletonInclude } from '../Skeleton'
import { CardMediaAutoplayOnHover } from './CardMediaAutoplayOnHover'
import { CardMediaBadges } from './CardMediaBadges'
import { CardMediaImage } from './CardMediaImage'

import type { CardMediaSlotData } from './basicTypes'
import type { CardMediaProps } from './props'
import type { CardMediaComponents, CardMediaEmits, CardMediaSlots } from './types'

/** CardMedia dependency constructors type / Тип конструкторов зависимостей CardMedia */
export type CardMediaConstructors = {
  /** Action buttons constructor / Конструктор кнопок действий */
  actions: typeof ActionsInclude
  /** Autoplay on hover constructor / Конструктор автовоспроизведения по наведению */
  autoplayOnHover: typeof CardMediaAutoplayOnHover
  /** Badge list constructor / Конструктор списка бейджей */
  badges: typeof CardMediaBadges
  /** Carousel constructor / Конструктор карусели */
  carousel: typeof CarouselInclude
  /** Image constructor / Конструктор изображения */
  image: typeof ImageInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * CardMedia orchestrator: image or carousel with badges, actions and overlay.
 *
 * Оркестратор CardMedia: изображение или карусель с бейджами, действиями и наложением.
 */
export class CardMedia extends DesignLogicAbstract<
  HTMLDivElement,
  CardMediaComponents,
  CardMediaEmits,
  CardMediaSlots,
  CardMediaProps,
  CardMediaConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CardMediaConstructors> = {
    actions: {
      item: ActionsInclude,
      canCreate: () => ActionsInclude.is(this.props),
      parameters: () => [
        () => this.getActionsProps(),
        this.naming,
        this.components,
        () => this.props.actionsInert ? { inert: true } : {},
        undefined,
        this.emits
      ]
    },
    autoplayOnHover: {
      item: CardMediaAutoplayOnHover,
      canCreate: () => CardMediaAutoplayOnHover.is(this.props),
      parameters: () => [this.props]
    },
    badges: {
      item: CardMediaBadges,
      parameters: () => [
        this.props,
        this.components
      ]
    },
    carousel: {
      item: CarouselInclude,
      canCreate: () => CarouselInclude.is(this.props),
      parameters: () => [
        () => ({
          ...this.props,
          carouselAttrs: CardMediaImage.getCarouselAttrs(
            { tagImg: true },
            this.callInstance(
              'autoplayOnHover',
              item => item.carouselAttrs,
              this.props.carouselAttrs
            )
          )
        }),
        this.naming,
        this.components
      ]
    },
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        () => ({
          ...this.props,
          // A real image tag is indexed by search engines and read by screen readers
          imageAttrs: CardMediaImage.getAttrs({ tagImg: true }, this.props.image, this.props.imageAttrs)
        }),
        this.naming,
        this.components,
        this.emits
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classBackground'])
  }

  /** Bindings of the root element / Привязки корневого элемента */
  get binds(): ConstrBind {
    return this.callInstance('autoplayOnHover', item => item.binds, {}) ?? {}
  }

  /** State classes of the root element / Классы состояний корневого элемента */
  get classes(): ConstrClassObject {
    return {
      ...this.callInstance('skeleton', item => item.classes, {})
    }
  }

  /** Data passed to slots / Данные для слотов */
  get slotData(): CardMediaSlotData {
    return {
      badges: this.props.badges ?? [],
      badgesDirection: this.props.badgesDirection ?? 'vertical'
    }
  }

  /**
   * Returns the button props, with skeleton buttons in the loading state.
   *
   * Возвращает свойства кнопок, в состоянии загрузки — с кнопками-скелетонами.
   * @returns actions inclusion properties / свойства подключения действий
   */
  protected getActionsProps(): ActionsPropsInclude {
    return this.props.isSkeleton
      ? ActionsInclude.getSkeletonProps(this.props)
      : this.props
  }
}
