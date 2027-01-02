import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  getElementId,
  isFilled,
  isFilledOrNumber,
  isFunction
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { DescriptionInclude } from '../../classes/DescriptionInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { ActionsInclude } from '../Actions'
import { IconInclude } from '../Icon'
import { ImageInclude } from '../Image'
import { SkeletonInclude } from '../Skeleton'

import type { FeatureCardProps } from './props'
import type {
  FeatureCardComponents,
  FeatureCardEmits,
  FeatureCardSlots
} from './types'

/** FeatureCard dependency constructors type / Тип конструкторов зависимостей FeatureCard */
export type FeatureCardConstructors = {
  /** Buttons constructor / Конструктор кнопок */
  actions: typeof ActionsInclude
  /** Description constructor / Конструктор описания */
  description: typeof DescriptionInclude
  /** Title link constructor / Конструктор ссылки заголовка */
  event: typeof EventClickInclude
  /** Icon constructor / Конструктор иконки */
  icon: typeof IconInclude
  /** Illustration constructor / Конструктор иллюстрации */
  image: typeof ImageInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * FeatureCard orchestrator: one advantage of a product with an icon, a title, a description and actions.
 *
 * Оркестратор FeatureCard: одно преимущество продукта с иконкой, заголовком, описанием и действиями.
 */
export class FeatureCard extends DesignLogicAbstract<
  HTMLElement,
  FeatureCardComponents,
  FeatureCardEmits,
  FeatureCardSlots,
  FeatureCardProps,
  FeatureCardConstructors
> {
  /** Identifier of the title / Идентификатор заголовка */
  readonly titleId: string = getElementId()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<FeatureCardConstructors> = {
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
    icon: {
      item: IconInclude,
      canCreate: () => IconInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    image: {
      item: ImageInclude,
      canCreate: () => ImageInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        this.emits,
        // A real image tag is indexed by search engines and read by screen readers
        () => ({ tagImg: true })
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classText'])
  }

  /** Bindings of the root element / Привязки корневого элемента */
  get binds(): ConstrBind {
    // A generic `div` must not be named
    return this.tag !== 'div' && this.isTitle()
      ? { ...AriaStaticInclude.labelledby(this.titleId) }
      : {}
  }

  /** State classes of the root element / Классы состояний корневого элемента */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('image')]: this.isImage(),
      [this.naming.getStatusClass('link')]: this.isLink()
    }
  }

  /** Root HTML tag name / Имя корневого HTML-тега */
  get tag(): string {
    return this.props.tag?.trim() || 'article'
  }

  /** Semantic tag of the title / Семантический тег заголовка */
  get tagHeader(): string {
    return this.props.tagHeader?.trim() || 'h3'
  }

  /** Whether the card shows an illustration of the `image` prop / Показывает ли карточка иллюстрацию из свойства `image` */
  isImage(): boolean {
    return !isFunction(this.slots?.media) && ImageInclude.is(this.props)
  }

  /** Whether the title is a link / Является ли заголовок ссылкой */
  isLink(): boolean {
    return this.isTitle() && (isFilled(this.props.href) || isFilled(this.props.to))
  }

  /** Whether the card has a title / Есть ли у карточки заголовок */
  isTitle(): boolean {
    return isFunction(this.slots?.label) || isFilledOrNumber(this.props.label)
  }

  /** Skeleton state of the buttons / Состояние скелетона кнопок */
  protected getActionsBinds(): ConstrBind {
    // Actions passes the state to its buttons only through their attributes
    return this.props.isSkeleton
      ? {
          buttonAttrs: { ...this.props.actionsAttrs?.buttonAttrs, isSkeleton: true },
          buttonSecondaryAttrs: { ...this.props.actionsAttrs?.buttonSecondaryAttrs, isSkeleton: true }
        }
      : {}
  }
}
