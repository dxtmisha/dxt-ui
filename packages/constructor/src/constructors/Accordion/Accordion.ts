import type { Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  type DesignName,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { EventClickInclude } from '../../classes/EventClickInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import {
  type MotionTransformEmitOptions,
  MotionTransformInclude
} from '../MotionTransform'
import { AccordionGroup } from './AccordionGroup'
import { AccordionHead } from './AccordionHead'
import { AccordionOpen } from './AccordionOpen'
import { AccordionSchema } from './AccordionSchema'

import type { AccordionProps } from './props'
import type {
  AccordionComponents,
  AccordionEmits,
  AccordionSlots
} from './types'

/** Accordion dependency constructors type / Тип конструкторов зависимостей Accordion */
export type AccordionConstructors = {
  /** Event click constructor / Конструктор события клика */
  event: typeof EventClickInclude
  /** Group manager constructor / Конструктор менеджера групп */
  group: typeof AccordionGroup
  /** Header cell constructor / Конструктор ячейки заголовка */
  head: typeof AccordionHead
  /** Model synchronization constructor / Конструктор синхронизации модели */
  model: typeof ModelInclude<boolean>
  /** Motion transform manager constructor / Конструктор менеджера анимации переходов */
  motionTransform: typeof MotionTransformInclude
  /** Open state manager constructor / Конструктор менеджера состояния открытия */
  open: typeof AccordionOpen
  /** Microdata constructor / Конструктор микроразметки */
  schema: typeof AccordionSchema
}

/**
 * Class representing the core logic and state manager for the Accordion component.
 * It coordinates panel open/close states, transitions, accessibility identifiers,
 * dynamic cells, and reactive model updates.
 *
 * Класс, представляющий основную логику и менеджер состояния для компонента Accordion.
 * Координирует состояния открытия/закрытия панели, переходы анимации, идентификаторы
 * доступности, динамические ячейки и реактивные обновления модели.
 */
export class Accordion extends DesignLogicAbstract<
  HTMLDivElement,
  AccordionComponents,
  AccordionEmits,
  AccordionSlots,
  AccordionProps,
  AccordionConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<AccordionConstructors> = {
    event: {
      item: EventClickInclude,
      parameters: () => [
        undefined,
        undefined,
        this.emits
      ]
    },
    group: {
      item: AccordionGroup,
      conditions: () => AccordionGroup.is(this.props),
      canCreate: () => AccordionGroup.is(this.props),
      parameters: () => [
        this.props,
        () => this.i('open')
      ]
    },
    head: {
      item: AccordionHead,
      parameters: () => [
        this.props,
        this.slots
      ]
    },
    model: {
      item: ModelInclude<boolean>,
      parameters: () => [
        'open',
        this.emits,
        this.i('open').open
      ]
    },
    motionTransform: {
      item: MotionTransformInclude,
      parameters: () => [
        () => ({
          open: this.i('open').getProp() ?? (AccordionGroup.is(this.props) ? this.i('open').open.value : undefined),
          clickOpen: this.props.cellAttrs?.disabled
            ? false
            : this.props.clickOpen,
          autoClose: this.props.autoClose,
          motionTransformAttrs: this.props.motionTransformAttrs
        }),
        this.naming,
        this.components,
        undefined,
        () => ({
          ...this.i('head').getBindsSection(this.i('open').getProp()),
          headingLevel: this.props.headingLevel,
          onTransform: this.onTransform
        })
      ]
    },
    open: {
      item: AccordionOpen,
      parameters: () => [
        this.props
      ]
    },
    schema: {
      item: AccordionSchema,
      canCreate: () => AccordionSchema.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.slots
      ]
    }
  }

  /**
   * Constructor for initializing Accordion properties and inclusion managers.
   *
   * Конструктор для инициализации свойств Accordion и включенных менеджеров.
   * @param props input data / входные данные
   * @param element input element / элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits the function called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param constructors object with classes / объект с классами
   */
  constructor(
    props: Readonly<AccordionProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<AccordionComponents, AccordionProps>,
    slots?: AccordionSlots,
    emits?: ConstrEmit<AccordionEmits>,
    constructors?: Partial<AccordionConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )

    this.i('model')
  }

  /**
   * Computed bindings for the element.
   *
   * Вычисляемые привязки для элемента.
   * @returns element bindings / привязки элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.i('model').getBinds(),
      ...this.callInstance('schema', item => item.binds, {})
    }
  }

  /**
   * Returns bindings for the header cell.
   *
   * Возвращает привязки для ячейки заголовка.
   * @returns bindings object / объект привязок
   */
  get bindsCell(): ConstrBind {
    return this.i('head').binds
  }

  /**
   * Handles MotionTransform `transform` event, syncs open state, and emits transform events.
   * Activation of the header by mouse or keyboard also emits click events.
   *
   * Обрабатывает событие `transform` у MotionTransform, синхронизирует состояние открытия и вызывает события трансформации.
   * Активация заголовка мышью или клавиатурой также вызывает события клика.
   * @param event native event / нативное событие
   * @param options transform emit options / параметры события трансформации
   */
  protected readonly onTransform = (
    event: Event | undefined,
    options: MotionTransformEmitOptions
  ): void => {
    this.i('open').sync(options?.open)

    if (
      event
      && options?.type === 'head'
    ) {
      this.i('event').onClick(event as MouseEvent)
    }

    this.emits?.('transform', event, options)
    this.emits?.('transformLite', options)
  }
}
