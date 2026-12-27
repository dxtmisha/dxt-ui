import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { RippleInclude } from '../Ripple'
import { SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { CalendarItemSlotProps } from './basicTypes'
import type { CalendarItemProps } from './props'
import type {
  CalendarItemComponents,
  CalendarItemEmits,
  CalendarItemSlots
} from './types'

/** CalendarItem dependency constructors type / Тип конструкторов зависимостей CalendarItem */
export type CalendarItemConstructors = {
  /** Enabled state include constructor / Конструктор помощника состояния активности */
  enabled: typeof EnabledInclude
  /** Ripple wave effect include constructor / Конструктор помощника эффекта волны */
  ripple: typeof RippleInclude
  /** Skeleton loading state include constructor / Конструктор помощника скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Standalone reusable calendar day cell orchestrator.
 * Manages gridcell ARIA semantics, button bindings, disabled/readonly state, ripple effect, and skeleton loading.
 *
 * Самостоятельный переиспользуемый оркестратор ячейки дня календаря.
 * Управляет ARIA-семантикой gridcell, привязками кнопки, состояниями disabled/readonly, эффектом волны и скелетоном.
 */
export class CalendarItem extends DesignLogicAbstract<
  HTMLDivElement,
  CalendarItemComponents,
  CalendarItemEmits,
  CalendarItemSlots,
  CalendarItemProps,
  CalendarItemConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CalendarItemConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    ripple: {
      item: RippleInclude,
      canCreate: () => !this.props.isSkeleton && !this.props.hidden && RippleInclude.is(this.props),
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
        ['classBackground']
      ]
    }
  }

  /**
   * Returns WAI-ARIA gridcell attributes for the root element.
   *
   * Возвращает атрибуты WAI-ARIA gridcell для корневого элемента.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    if (this.props.hidden) {
      return {
        ...AriaStaticInclude.role('gridcell'),
        ...AriaStaticInclude.hidden()
      }
    }

    const disabled = this.isDisabled()

    return {
      ...AriaStaticInclude.role('gridcell'),
      ...(disabled ? {} : AriaStaticInclude.selected(Boolean(this.props.selected))),
      ...AriaStaticInclude.disabled(disabled)
    }
  }

  /**
   * Returns attribute bindings for the root gridcell container.
   *
   * Возвращает привязки атрибутов для корневого контейнера gridcell.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    const binds: ConstrBind = {
      'data-value': this.props.value,
      ...this.aria
    }

    if (!this.props.hidden) {
      binds.onMouseenter = this.onMouseenter
    }

    return binds
  }

  /**
   * Returns attribute bindings for the inner day button element.
   *
   * Возвращает привязки атрибутов для внутренней кнопки дня.
   * @returns button element bindings / привязки элемента кнопки
   */
  get buttonBinds(): ConstrBind {
    const disabled = this.isDisabled()

    return {
      'type': 'button',
      'disabled': disabled || undefined,
      'tabindex': this.getTabIndex(),
      'aria-label': this.props.ariaLabel,
      'aria-current': this.props.today ? 'date' : undefined,
      'data-value': this.props.value,
      'onClick': this.onClick,
      'onFocus': this.onFocus
    }
  }

  /**
   * Returns dynamic root classes for the gridcell element.
   *
   * Возвращает динамические классы корневого элемента ячейки.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return {}
  }

  /**
   * Returns dynamic classes for the inner circular day button (such as skeleton background).
   *
   * Возвращает динамические классы внутренней круглой кнопки дня (например, фон скелетона).
   * @returns day button classes object / объект классов кнопки дня
   */
  get dayClasses(): ConstrClassObject {
    return this.callInstance('skeleton', item => item.classes, {})
  }

  /**
   * Returns structured slot payload shared between default and extra slots.
   *
   * Возвращает структурированные данные, общие для слотов default и extra.
   * @returns slot props object / объект свойств слота
   */
  get slotProps(): CalendarItemSlotProps {
    return {
      value: this.props.value,
      label: this.props.label,
      item: this.props.item,
      selected: Boolean(this.props.selected),
      today: Boolean(this.props.today),
      disabled: this.isDisabled(),
      outside: Boolean(this.props.outside)
    }
  }

  /**
   * Checks whether interaction with this day cell is disabled.
   *
   * Проверяет, отключено ли взаимодействие с этой ячейкой дня.
   * @returns true if disabled / true, если отключена
   */
  isDisabled(): boolean {
    return this.i('enabled').isDisabled
  }

  /**
   * Returns the effective roving tabindex for the inner button.
   *
   * Возвращает эффективный roving tabindex для внутренней кнопки.
   * @returns tabindex integer / целое число tabindex
   */
  getTabIndex(): number {
    return this.isDisabled() ? -1 : (this.props.tabindex ?? 0)
  }

  /**
   * Moves DOM focus to the inner day button element.
   *
   * Перемещает DOM-фокус на внутреннюю кнопку дня.
   */
  readonly focus = (): void => {
    this.element.value?.querySelector<HTMLButtonElement>('button')?.focus()
  }

  /**
   * Handles click on the day button and emits select when enabled.
   *
   * Обрабатывает клик по кнопке дня и отправляет select, если взаимодействие разрешено.
   * @param event native mouse event / нативное событие мыши
   */
  readonly onClick = (event: MouseEvent): void => {
    if (!this.props.hidden && this.i('enabled').isEnabled) {
      this.emits?.('select', event, this.props.value)
    }
  }

  /**
   * Handles focus on the day button and emits focus when visible.
   *
   * Обрабатывает получение фокуса кнопкой дня и отправляет focus, если ячейка видима.
   * @param event native focus event / нативное событие фокуса
   */
  readonly onFocus = (event: FocusEvent): void => {
    if (!this.props.hidden) {
      this.emits?.('focus', event, this.props.value)
    }
  }

  /**
   * Handles pointer enter on the day cell and emits hover when visible.
   *
   * Обрабатывает наведение указателя на ячейку дня и отправляет hover, если ячейка видима.
   * @param event native mouse event / нативное событие мыши
   */
  readonly onMouseenter = (event: MouseEvent): void => {
    if (!this.props.hidden) {
      this.emits?.('hover', event, this.props.value)
    }
  }
}
