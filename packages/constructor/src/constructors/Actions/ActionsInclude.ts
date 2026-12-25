// ai-none

import { mergeProps } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type DesignComponents,
  type DesignName,
  isFilled
} from '@dxtmisha/functional'

import { ComponentIncludeAbstract } from '../../classes/ComponentIncludeAbstract'
import { EventClickInclude } from '../../classes/EventClickInclude'

import type { ComponentIncludeExtra, ComponentIncludeProps } from '../../types/componentInclude'
import type { EventClickValue } from '../../types/eventClickTypes'
import type { ActionsComponentInclude, ActionsEmitsInclude, ActionsPropsInclude } from './basicTypes'
import type { ActionsProps } from './props'
import type { ActionsExpose, ActionsSlots } from './types'

/**
 * ActionsInclude class provides functionality for conditionally rendering actions components
 * within other components. It manages the logic for determining when to display actions
 * and configures the appropriate properties.
 *
 * Класс ActionsInclude предоставляет функциональность для условного рендеринга компонентов
 * действий внутри других компонентов. Он управляет логикой определения необходимости
 * отображения действий и настраивает соответствующие свойства.
 */
export class ActionsInclude extends ComponentIncludeAbstract<
  ActionsPropsInclude,
  ActionsProps,
  ActionsExpose,
  ActionsSlots
> {
  /**
   * Checks whether actions are present in props and not hidden.
   *
   * Проверяет наличие действий в свойствах и что они не скрыты.
   * @param props actions properties / свойства действий
   * @returns true if actions should be created / true, если действия должны быть созданы
   */
  static is(props?: ActionsPropsInclude): boolean {
    return Boolean(
      !props?.actionsHide
      && (
        isFilled(props?.actionsList)
        || isFilled(props?.actionsAttrs?.list)
        || this.isSecondary(props)
      )
    )
  }

  /**
   * Checks whether secondary actions are present in props.
   *
   * Проверяет наличие вторичных действий в свойствах.
   * @param props actions properties / свойства действий
   * @returns true if secondary actions are provided / true, если вторичные действия заданы
   */
  static isSecondary(props?: ActionsPropsInclude): boolean {
    const listSecondary = props?.actionsSecondary !== undefined
      ? props.actionsSecondary
      : props?.actionsAttrs?.listSecondary

    return isFilled(listSecondary)
  }

  /** Component name / Имя компонента */
  protected override readonly name = 'actions'
  /** Property name for attributes / Имя свойства для атрибутов */
  protected override readonly propsAttrsName = 'actionsAttrs'

  /**
   * Constructor for ActionsInclude class.
   *
   * Конструктор для класса ActionsInclude.
   * @param props input parameter / входной параметр
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param extra additional parameter or property name / дополнительный параметр или имя свойства
   * @param index index identifier / идентификатор индекса
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   */
  constructor(
    props: ComponentIncludeProps<ActionsPropsInclude>,
    naming: DesignName,
    components?: DesignComponents<ActionsComponentInclude, ActionsPropsInclude>,
    extra?: ComponentIncludeExtra<ActionsProps>,
    index?: string,
    protected readonly emits?: ConstrEmit<ActionsEmitsInclude>
  ) {
    super(props, naming, components, extra, index)
  }

  /**
   * Checks whether actions should be displayed.
   *
   * Проверяет, нужно ли отображать действия.
   * @returns visibility status / статус видимости
   */
  override get is(): boolean {
    const props = this.getProps()

    return Boolean(
      !props.actionsHide
      && (
        isFilled(this.binds.value.list)
        || isFilled(this.binds.value.listSecondary)
      )
    )
  }

  /**
   * Handles click events from Actions and emits related events.
   *
   * Обрабатывает клики по действиям и испускает связанные события.
   * @param event native mouse event / нативное событие мыши
   * @param value payload with event details / данные события с подробностями
   */
  readonly onClick = (event: MouseEvent, value: EventClickValue): void => {
    EventClickInclude.forward(this.emits, 'actions', event, value)
  }

  /**
   * Re-emits route navigation of an action as `actionsTo`.
   *
   * Пробрасывает переход по маршруту из действия как `actionsTo`.
   * @param value click payload / данные события клика
   */
  readonly onClickTo = (value: EventClickValue): void => {
    EventClickInclude.forwardTo(this.emits, 'actions', value)
  }

  /**
   * Combines input attributes with internal component bindings.
   *
   * Объединяет входные атрибуты со внутренними привязками компонента.
   * @returns resolved bindings / разрешенные привязки
   */
  protected override toBinds(): Partial<ConstrBind<ActionsProps>> {
    const props = this.getProps()
    const binds = super.toBinds()

    return mergeProps(
      binds,
      {
        ...(props.actionsList !== undefined ? { list: props.actionsList } : {}),
        ...(props.actionsSecondary !== undefined ? { listSecondary: props.actionsSecondary } : {}),
        onClick: this.onClick,
        onClickTo: this.onClickTo
      }
    )
  }
}
