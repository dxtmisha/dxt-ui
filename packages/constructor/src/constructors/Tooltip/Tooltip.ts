import type { Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { DescriptionInclude } from '../../classes/DescriptionInclude'
import { LabelInclude } from '../../classes/LabelInclude'
import { TabIndexInclude } from '../../classes/TabIndexInclude'
import { TeleportInclude } from '../../classes/TeleportInclude'

import { ArrowInclude } from '../Arrow'

import { TooltipClassesData } from './TooltipClassesData'
import { TooltipEvent } from './TooltipEvent'
import { TooltipOpen } from './TooltipOpen'
import { TooltipPosition } from './TooltipPosition'
import { TooltipStatus } from './TooltipStatus'
import { TooltipStyle } from './TooltipStyle'

import type { AriaList } from '../../types/ariaTypes'
import type { RoleType } from '../../types/roleTypes'
import type { TooltipControl, TooltipControlBinds } from './basicTypes'
import type { TooltipProps } from './props'
import type { TooltipComponents, TooltipEmits, TooltipSlots } from './types'

/** Tooltip dependency constructors type / Тип конструкторов зависимостей Tooltip */
export type TooltipConstructors = {
  /** Arrow manager constructor / Конструктор менеджера стрелки */
  arrow: typeof ArrowInclude
  /** Classes data manager constructor / Конструктор менеджера имен классов */
  classesData: typeof TooltipClassesData
  /** Description manager constructor / Конструктор менеджера описания */
  description: typeof DescriptionInclude
  /** Event manager constructor / Конструктор менеджера событий */
  event: typeof TooltipEvent
  /** Label manager constructor / Конструктор менеджера метки */
  label: typeof LabelInclude
  /** Open state manager constructor / Конструктор менеджера состояния открытия */
  open: typeof TooltipOpen
  /** Position manager constructor / Конструктор менеджера позиции */
  position: typeof TooltipPosition
  /** Status manager constructor / Конструктор менеджера статусов */
  status: typeof TooltipStatus
  /** Style manager constructor / Конструктор менеджера стилей */
  style: typeof TooltipStyle
  /** Focus manager constructor of the tooltip / Конструктор менеджера фокуса тултипа */
  tabIndex: typeof TabIndexInclude
  /** Teleport manager constructor / Конструктор менеджера телепорта */
  teleport: typeof TeleportInclude
}

/**
 * Tooltip controller class managing classes, styles, states, position, teleport, and elements.
 *
 * Класс контроллера Tooltip, управляющий классами, стилями, состояниями, позицией, телепортом и элементами.
 */
export class Tooltip extends DesignLogicAbstract<
  HTMLDivElement,
  TooltipComponents,
  TooltipEmits,
  TooltipSlots,
  TooltipProps,
  TooltipConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<TooltipConstructors> = {
    arrow: {
      item: ArrowInclude,
      canCreate: () => Boolean(this.props.arrowShow) && this.i('status').isArrow(),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        undefined,
        undefined,
        this.i('classesData').getSelectorControl()
      ]
    },
    classesData: {
      item: TooltipClassesData,
      parameters: () => [this.naming]
    },
    description: {
      item: DescriptionInclude,
      canCreate: () => DescriptionInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots
      ]
    },
    event: {
      item: TooltipEvent,
      parameters: () => [
        this.props,
        () => this.i('classesData'),
        () => this.i('open'),
        () => this.i('status'),
        () => this.i('style'),
        () => this.i('tabIndex')
      ]
    },
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots
      ]
    },
    open: {
      item: TooltipOpen,
      conditions: () => TooltipOpen.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('position'),
        () => this.i('status'),
        () => this.i('style'),
        this.emits
      ]
    },
    position: {
      item: TooltipPosition,
      parameters: () => [
        this.props,
        this.element,
        () => this.i('classesData'),
        () => this.i('style')
      ]
    },
    status: {
      item: TooltipStatus,
      parameters: () => [
        this.props,
        this.slots
      ]
    },
    style: {
      item: TooltipStyle,
      parameters: () => [
        this.element,
        this.naming
      ]
    },
    tabIndex: {
      item: TabIndexInclude,
      parameters: () => [this.element]
    },
    teleport: {
      item: TeleportInclude
    }
  }

  /**
   * Constructor for Tooltip.
   * Eagerly initializes `TeleportInclude` during `setup` when not embedded so Vue `inject` captures any SSR teleport target.
   *
   * Конструктор для Tooltip.
   * Немедленно инициализирует `TeleportInclude` во время `setup`, если компонент не встроен (`!embedded`), чтобы `inject` Vue захватил SSR-цель телепорта.
   * @param props input properties / входные свойства
   * @param element root HTML element reference / ссылка на корневой HTML-элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with sub-components / объект для работы с вложенными компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits event emitter function / функция вызова событий
   * @param constructors dependency constructors override map / карта переопределения конструкторов зависимостей
   * @param hasLifecycle whether to register component lifecycle hooks / регистрировать ли хуки жизненного цикла компонента
   */
  constructor(
    props: Readonly<TooltipProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<TooltipComponents, TooltipProps>,
    slots?: TooltipSlots,
    emits?: ConstrEmit<TooltipEmits>,
    constructors?: Partial<TooltipConstructors>,
    hasLifecycle?: boolean
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors,
      hasLifecycle
    )

    if (!this.props.embedded) {
      this.i('teleport')
    }
  }

  /**
   * ARIA attributes for the tooltip element.
   *
   * ARIA-атрибуты для элемента подсказки.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role(this.role),
      ...AriaStaticInclude.labelledby(this.callInstance('label', item => item.is ? item.id : undefined)),
      ...AriaStaticInclude.describedby(this.callInstance('description', item => item.is ? item.id : undefined))
    }
  }

  /**
   * Computed bindings for the tooltip element.
   *
   * Вычисляемые привязки для элемента подсказки.
   * @returns bindings object / объект привязок
   */
  get binds(): ConstrBind {
    const event = this.i('event')

    return {
      id: this.i('classesData').getIdItem(),
      onMouseover: event.onMouseoverTooltip,
      onMouseout: event.onMouseout,
      onFocusout: event.onFocusout,
      onKeydown: event.onKeydownTooltip,
      onTransitionend: event.onTransitionend,
      ...this.aria
    }
  }

  /**
   * Computed bindings for the control element.
   *
   * Вычисляемые привязки для элемента управления.
   * @returns binds control object / объект привязок управления
   */
  get bindsControl(): TooltipControlBinds {
    const classesData = this.i('classesData')
    const event = this.i('event')
    const data = {
      class: classesData.getControl(),
      onClick: event.onClick,
      onFocusin: event.onFocusin,
      onFocusout: event.onFocusout,
      onKeydown: event.onKeydown,
      onMouseover: event.onMouseover,
      onMouseout: event.onMouseout
    }
    const status = this.i('status')
    // The references are added only while the element exists, otherwise they point to nothing
    const idItem = status.isShow() ? classesData.getIdItem() : undefined

    if (this.props.interactive) {
      return {
        ...data,
        ...AriaStaticInclude.expanded(status.open.value),
        ...AriaStaticInclude.controls(idItem),
        ...AriaStaticInclude.describedby(idItem)
      }
    }

    return {
      ...data,
      ...AriaStaticInclude.describedby(idItem)
    }
  }

  /**
   * Computed role for the tooltip.
   *
   * Вычисляемая роль для подсказки.
   * @returns ARIA role / роль ARIA
   */
  get role(): RoleType {
    if (this.props.interactive) {
      return 'region'
    }

    return 'tooltip'
  }

  /**
   * Data for the control slot.
   *
   * Данные для слота управления.
   * @returns control slot data / данные слота управления
   */
  get slotData(): TooltipControl {
    const binds = this.bindsControl

    return {
      ...binds,
      open: this.i('status').open,
      binds
    }
  }

  /**
   * Checks whether the arrow should be displayed.
   *
   * Проверяет, должна ли отображаться стрелка.
   * @returns true if arrow should be displayed / true, если стрелка должна отображаться
   */
  isArrow(): boolean {
    return Boolean(this.props.arrowShow) && this.i('status').isArrow()
  }
}
