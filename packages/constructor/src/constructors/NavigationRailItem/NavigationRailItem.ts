import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { getClassTagAStatic } from '../../functions/getClassTagAStatic'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { LabelInclude } from '../../classes/LabelInclude'

import { BadgeInclude } from '../Badge'
import { IconInclude } from '../Icon'
import { ProgressInclude } from '../Progress'
import { RippleInclude } from '../Ripple'
import { SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { NavigationRailItemPropsBasic } from './props'
import type {
  NavigationRailItemComponents,
  NavigationRailItemEmits,
  NavigationRailItemSlots
} from './types'

/** NavigationRailItem dependency constructors type / Тип конструкторов зависимостей NavigationRailItem */
export type NavigationRailItemConstructors = {
  /** Badge constructor / Конструктор бейджа */
  badge: typeof BadgeInclude
  /** Enabled status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Event click constructor / Конструктор события клика */
  event: typeof EventClickInclude
  /** Icon constructor / Конструктор иконки */
  icon: typeof IconInclude
  /** Label constructor / Конструктор метки */
  label: typeof LabelInclude
  /** Progress constructor / Конструктор индикатора прогресса */
  progress: typeof ProgressInclude
  /** Ripple constructor / Конструктор эффекта волны */
  ripple: typeof RippleInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Constructor class for the NavigationRailItem component, managing its child elements, attributes, classes, and accessibility.
 *
 * Класс-конструктор для компонента NavigationRailItem, управляющий его дочерними элементами, атрибутами, классами и доступностью.
 */
export class NavigationRailItem extends DesignLogicAbstract<
  HTMLDivElement,
  NavigationRailItemComponents,
  NavigationRailItemEmits,
  NavigationRailItemSlots,
  NavigationRailItemPropsBasic,
  NavigationRailItemConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<NavigationRailItemConstructors> = {
    badge: {
      item: BadgeInclude,
      canCreate: () => BadgeInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          overlap: this.callInstance('icon', item => item.isIcon(), false) ? 'circular' : 'static'
        })
      ]
    },
    enabled: {
      item: EnabledInclude,
      parameters: () => [
        this.props,
        () => this.callInstance('progress', item => item)
      ]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    },
    icon: {
      item: IconInclude,
      canCreate: () => IconInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        { isSkeleton: true }
      ]
    },
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        undefined,
        undefined,
        () => this.callInstance('skeleton', item => item)
      ]
    },
    progress: {
      item: ProgressInclude,
      canCreate: () => ProgressInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        {
          circular: true
        }
      ]
    },
    ripple: {
      item: RippleInclude,
      canCreate: () => RippleInclude.is(this.props),
      parameters: () => [
        this.naming,
        () => this.i('enabled'),
        this.components
      ]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classTextVariant']
      ]
    }
  }

  /**
   * Values for aria attributes.
   *
   * Значения для атрибутов aria.
   * @returns list of aria properties / список свойств aria
   */
  get aria(): AriaList {
    const aria: AriaList = {
      tabindex: this.props.tabindex,
      ...AriaStaticInclude.role(this.getRole()),
      ...AriaStaticInclude.disabled(!this.i('enabled').isEnabled)
    }

    const progressAria = this.callInstance('progress', item => item.aria.value)

    if (progressAria) {
      Object.assign(aria, progressAria)
    }

    switch (this.props.role) {
      case 'menuitemradio':
      case 'menuitemcheckbox':
        return {
          ...aria,
          ...AriaStaticInclude.checked(Boolean(this.props.selected))
        }
      case 'option':
      case 'tab':
      case 'treeitem':
      case 'gridcell':
      case 'row':
      case 'columnheader':
      case 'rowheader':
        return {
          ...aria,
          ...AriaStaticInclude.selected(Boolean(this.props.selected))
        }
    }

    return aria
  }

  /**
   * Values for attributes.
   *
   * Значения для атрибутов.
   * @returns element binding attributes / атрибуты привязки элемента
   */
  get binds(): ConstrBind {
    const event = this.i('event').binds

    return {
      'type': this.tag === 'button' ? 'button' : undefined,
      'data-value': this.props.index ?? this.props.value,
      'data-divider': this.props.divider ? 'active' : undefined,
      'data-parent': this.props.parent,
      'data-list-id': this.props.listId,
      // Omit href when the item is unavailable so secondary clicks cannot navigate
      ...(this.i('enabled').isEnabled ? event : { onClick: event.onClick, onKeydown: event.onKeydown }),
      ...this.aria
    }
  }

  /**
   * Values for the class.
   *
   * Значения для класса.
   * @returns classes values / значения классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('selected')]: Boolean(this.props.selected),
      [this.naming.getStatusClass('loading')]: this.callInstance('progress', item => item.is, false),
      [getClassTagAStatic(this.naming.getDesign())]: true
    }
  }

  /**
   * Tag type.
   *
   * Тип тега.
   * @returns tag name / название тега
   */
  get tag(): string {
    if (this.props.tag) {
      return this.props.tag
    }

    if (
      this.props.to
      || this.props.href
    ) {
      return 'a'
    }

    return 'div'
  }

  /**
   * Computes the semantic role attribute, falling back to 'link' for unavailable links.
   *
   * Вычисляет семантический атрибут роли, используя 'link' для недоступных ссылок.
   * @returns ARIA role / ARIA-роль
   */
  protected getRole(): string | undefined {
    if (this.props.role) {
      return this.props.role
    }

    if (
      this.tag === 'a'
      && (this.props.to || this.props.href)
      && !this.i('enabled').isEnabled
    ) {
      return 'link'
    }

    return undefined
  }
}
