import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  isFilledOrNumber,
  isFunction
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { DescriptionInclude } from '../../classes/DescriptionInclude'
import { LabelInclude } from '../../classes/LabelInclude'
import { TextInclude } from '../../classes/TextInclude'
import { ActionsInclude } from '../Actions'
import { BadgeInclude } from '../Badge'
import { IconInclude } from '../Icon'
import { PriceInclude } from '../Price'
import { SkeletonInclude } from '../Skeleton'

import { PricingCardFeatures } from './PricingCardFeatures'

import type { PricingCardProps } from './props'
import type {
  PricingCardComponents,
  PricingCardEmits,
  PricingCardSlots
} from './types'

/** PricingCard dependency constructors type / Тип конструкторов зависимостей PricingCard */
export type PricingCardConstructors = {
  /** Buttons constructor / Конструктор кнопок */
  actions: typeof ActionsInclude
  /** Badge constructor / Конструктор метки */
  badge: typeof BadgeInclude
  /** Description constructor / Конструктор описания */
  description: typeof DescriptionInclude
  /** Features list constructor / Конструктор списка возможностей */
  features: typeof PricingCardFeatures
  /** Icon of a missing feature / Конструктор иконки отсутствующей возможности */
  iconExcluded: typeof IconInclude
  /** Icon of an included feature / Конструктор иконки входящей возможности */
  iconIncluded: typeof IconInclude
  /** Plan name constructor / Конструктор названия тарифа */
  label: typeof LabelInclude
  /** Price constructor / Конструктор цены */
  price: typeof PriceInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
  /** Text manager constructor / Конструктор менеджера текста */
  text: typeof TextInclude
}

/**
 * PricingCard orchestrator: one plan with a name, a price, a list of features and buttons.
 *
 * Оркестратор PricingCard: один тариф с названием, ценой, списком возможностей и кнопками.
 */
export class PricingCard extends DesignLogicAbstract<
  HTMLElement,
  PricingCardComponents,
  PricingCardEmits,
  PricingCardSlots,
  PricingCardProps,
  PricingCardConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<PricingCardConstructors> = {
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
    badge: {
      item: BadgeInclude,
      canCreate: () => BadgeInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getSkeletonBinds()
      ]
    },
    description: DescriptionInclude.getConstrItem(
      this.props,
      this.naming,
      this.slots,
      () => this.callInstance('skeleton', item => item)
    ),
    features: {
      item: PricingCardFeatures,
      parameters: () => [this.props]
    },
    iconExcluded: {
      item: IconInclude,
      parameters: () => [
        () => ({ icon: this.props.iconExcluded }),
        this.naming,
        this.components
      ]
    },
    iconIncluded: {
      item: IconInclude,
      parameters: () => [
        () => ({ icon: this.props.iconIncluded }),
        this.naming,
        this.components
      ]
    },
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.getLabelSlots()),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        undefined,
        true,
        () => this.callInstance('skeleton', item => item),
        () => this.getHeadingTag()
      ]
    },
    price: {
      item: PriceInclude,
      canCreate: () => PriceInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getPriceBinds()
      ]
    },
    skeleton: SkeletonInclude.getConstrItem(this.props, this.naming, ['classText']),
    text: TextInclude.getConstrItem(this.props)
  }

  /** Bindings of the root element / Привязки корневого элемента */
  get binds(): ConstrBind {
    // A generic `div` must not be named
    const labelId = this.tag === 'div'
      ? undefined
      : this.callInstance('label', item => (item.is ? item.id : undefined))

    return {
      ...AriaStaticInclude.labelledby(labelId)
    }
  }

  /** Root HTML tag name / Имя корневого HTML-тега */
  get tag(): string {
    return this.props.tag?.trim() || 'article'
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

  /** Semantic tag of the plan name / Семантический тег названия тарифа */
  protected getHeadingTag(): string {
    return this.props.tagHeader?.trim() || 'h3'
  }

  /** Only the `#label` slot, for `LabelInclude.is()` / Только слот `#label`, для `LabelInclude.is()` */
  protected getLabelSlots(): Pick<PricingCardSlots, 'label'> | undefined {
    return isFunction(this.slots?.label)
      ? { label: this.slots.label }
      : undefined
  }

  /** Billing period and skeleton state of the price / Период оплаты и состояние скелетона цены */
  protected getPriceBinds(): ConstrBind {
    return {
      ...isFilledOrNumber(this.props.period) ? { suffix: String(this.props.period) } : {},
      ...this.getSkeletonBinds()
    }
  }

  /** Skeleton state passed to embedded components / Состояние скелетона для вложенных компонентов */
  protected getSkeletonBinds(): { isSkeleton?: boolean } {
    return this.props.isSkeleton ? { isSkeleton: true } : {}
  }
}
