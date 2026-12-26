import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  getElementId,
  isFilled,
  isFilledOrNumber,
  isObjectNotArray,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { LabelInclude } from '../../classes/LabelInclude'

import { BadgeInclude } from '../Badge'
import { IconTrailingInclude } from '../Icon'
import { ProgressInclude } from '../Progress'
import { RippleInclude } from '../Ripple'
import { SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { TabItemPropsBasic } from './props'
import type { TabItemComponents, TabItemEmits, TabItemSlots } from './types'

/** TabItem dependency constructors type / Тип конструкторов зависимостей TabItem */
export type TabItemConstructors = {
  /** Badge constructor / Конструктор бейджа */
  badge: typeof BadgeInclude
  /** Enabled status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Event click constructor / Конструктор события клика */
  event: typeof EventClickInclude
  /** Icon trailing constructor / Конструктор иконки и завершающей иконки */
  icon: typeof IconTrailingInclude
  /** Label constructor / Конструктор метки */
  label: typeof LabelInclude
  /** Progress constructor / Конструктор индикатора прогресса */
  progress: typeof ProgressInclude
  /** Ripple constructor / Конструктор эффекта волны */
  ripple: typeof RippleInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/** Roles that support the `aria-selected` attribute per WAI-ARIA 1.2 / Роли, поддерживающие атрибут `aria-selected` согласно WAI-ARIA 1.2 */
const ARIA_SELECTED_ROLES: ReadonlySet<string> = /* #__PURE__ */ new Set([
  'columnheader',
  'gridcell',
  'option',
  'row',
  'rowheader',
  'tab',
  'treeitem'
])

/**
 * Class representing the business logic and structure of the TabItem component (orchestrator).
 * It orchestrates label, icon, badge, progress loading, skeleton loading, click events, accessibility, and ripple states.
 *
 * Класс, представляющий бизнес-логику и структуру компонента TabItem (оркестратор).
 * Координирует метку, иконку, бейдж, индикатор загрузки, скелетон, события клика, доступность и состояние ripple.
 */
export class TabItem extends DesignLogicAbstract<
  HTMLDivElement,
  TabItemComponents,
  TabItemEmits,
  TabItemSlots,
  TabItemPropsBasic,
  TabItemConstructors
> {
  /** Default badge element identifier (lazily initialized on demand) / Идентификатор элемента бейджа по умолчанию (лениво инициализируется по требованию) */
  protected badgeIdDefault?: string

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<TabItemConstructors> = {
    badge: {
      item: BadgeInclude,
      canCreate: () => BadgeInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          id: this.getBadgeId(),
          overlap: 'static'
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
      item: IconTrailingInclude,
      canCreate: () => IconTrailingInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({ disabled: this.props.disabled })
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
   * Returns list of ARIA attributes for the tab item element.
   *
   * Возвращает список ARIA-атрибутов для элемента вкладки.
   * @returns list of ARIA attributes / список ARIA-атрибутов
   */
  get aria(): AriaList {
    const labelId = this.callInstance('label', item => (item.is ? item.id : undefined))
    const labelledby = labelId && this.hasVisibleBadgeLabel()
      ? `${labelId} ${this.getBadgeId()}`
      : labelId
    const supportsSelected = ARIA_SELECTED_ROLES.has(this.props.role ?? '')

    const aria: AriaList = {
      tabindex: this.props.tabindex === '' ? -1 : (this.props.tabindex ?? -1),
      ...AriaStaticInclude.role(this.props.role),
      ...AriaStaticInclude.labelledby(labelledby),
      ...(supportsSelected ? AriaStaticInclude.selected(Boolean(this.props.selected)) : {}),
      ...AriaStaticInclude.disabled(Boolean(this.props.disabled))
    }

    const progressAria = this.callInstance('progress', item => item.aria.value)

    if (progressAria) {
      Object.assign(aria, progressAria)
    }

    return aria
  }

  /**
   * Returns binding attributes for the main element.
   *
   * Возвращает атрибуты привязки для главного элемента.
   * @returns element binding attributes / атрибуты привязки элемента
   */
  get binds(): ConstrBind {
    const eventBinds = this.i('event').binds
    const isLinkDisabled = Boolean(
      (this.props.href || this.props.to)
      && !this.i('enabled').isEnabled
    )

    return {
      'type': this.tag === 'button' ? 'button' : undefined,
      'data-value': this.props.index ?? this.props.value,
      ...eventBinds,
      ...(isLinkDisabled ? { href: undefined } : {}),
      ...this.aria
    }
  }

  /**
   * Returns dynamic status classes for the main element.
   *
   * Возвращает динамические классы состояний для главного элемента.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('loading')]: this.callInstanceBoolean('progress', item => item.is)
    }
  }

  /**
   * Returns the HTML tag name for the element.
   *
   * Возвращает название HTML-тега для элемента.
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

    return 'button'
  }

  /**
   * Checks whether a visible non-dot badge with textual label or accessible `ariaLabel` is configured.
   * Used to include the badge ID in `aria-labelledby` so visible badge text aligns with the tab's accessible name.
   *
   * Проверяет, задан ли видимый бейдж (не в режиме точки) с текстовой меткой или `ariaLabel`.
   * Используется для включения ID бейджа в `aria-labelledby`, чтобы видимый текст бейджа учитывался в доступном имени вкладки.
   * @returns true if visible badge label exists / true, если задан видимый текст или ariaLabel бейджа
   */
  protected hasVisibleBadgeLabel(): boolean {
    if (!BadgeInclude.is(this.props)) {
      return false
    }

    const badge = this.props.badge
    const badgeAttrs = this.props.badgeAttrs
    const isBadgeObject = isObjectNotArray(badge)

    const isHidden = badgeAttrs?.hide !== undefined
      ? Boolean(badgeAttrs.hide)
      : isBadgeObject && Boolean(badge.hide)

    const isDot = badgeAttrs?.dot !== undefined
      ? Boolean(badgeAttrs.dot)
      : Boolean(this.props.badgeDot) || (isBadgeObject && Boolean(badge.dot))

    if (isHidden || isDot) {
      return false
    }

    const effectiveLabel = badgeAttrs?.label !== undefined
      ? badgeAttrs.label
      : this.props.badgeDot
        ? undefined
        : isBadgeObject
          ? badge.label
          : badge

    const effectiveAriaLabel = badgeAttrs?.ariaLabel !== undefined
      ? badgeAttrs.ariaLabel
      : this.props.badgeDot
        ? undefined
        : isBadgeObject
          ? badge.ariaLabel
          : undefined

    return Boolean(
      isFilledOrNumber(effectiveLabel)
      || (isString(effectiveAriaLabel) && effectiveAriaLabel.trim())
    )
  }

  /**
   * Resolves badge element identifier, honoring explicit overrides (`badgeAttrs.id`, `badge.id`)
   * before falling back to the lazily generated SSR-safe identifier.
   *
   * Разрешает идентификатор элемента бейджа, учитывая явные переопределения (`badgeAttrs.id`, `badge.id`)
   * и иначе возвращая лениво сгенерированный SSR-безопасный идентификатор.
   * @returns badge element ID / идентификатор элемента бейджа
   */
  protected getBadgeId(): string {
    const attrsId = this.props.badgeAttrs?.id

    if (
      isString(attrsId)
      && isFilled(attrsId, true)
    ) {
      return attrsId
    }

    if (isObjectNotArray(this.props.badge)) {
      const badgeId = this.props.badge.id

      if (
        isString(badgeId)
        && isFilled(badgeId, true)
      ) {
        return badgeId
      }
    }

    this.badgeIdDefault ??= getElementId()
    return this.badgeIdDefault
  }
}
