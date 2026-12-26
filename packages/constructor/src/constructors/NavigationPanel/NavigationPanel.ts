import type { Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName,
  isFilled
} from '@dxtmisha/functional'

import { EventClickInclude } from '../../classes/EventClickInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { TextInclude } from '../../classes/TextInclude'

import { MotionAxisInclude } from '../MotionAxis'
import { MotionFadeInclude } from '../MotionFade'
import { NavigationListInclude } from '../NavigationList'
import { NavigationRailInclude } from '../NavigationRail'

import { NavigationPanelAdaptive } from './NavigationPanelAdaptive'
import { NavigationPanelFocus } from './NavigationPanelFocus'
import { NavigationPanelList } from './NavigationPanelList'
import { NAVIGATION_PANEL_MAIN, NavigationPanelState } from './NavigationPanelState'

import type { AriaList } from '../../types/ariaTypes'
import type { NavigationPanelListRecord } from './basicTypes'
import type { NavigationPanelProps } from './props'
import type {
  NavigationPanelComponents,
  NavigationPanelEmits,
  NavigationPanelExpose,
  NavigationPanelSlots
} from './types'

/** NavigationPanel dependency constructors type / Тип конструкторов зависимостей NavigationPanel */
export type NavigationPanelConstructors = {
  /** Adaptive view constructor / Конструктор адаптивного вида */
  adaptive: typeof NavigationPanelAdaptive
  /** Model of the compact property / Модель свойства compact */
  compactModel: typeof ModelInclude<boolean>
  /** Event click constructor / Конструктор события клика */
  event: typeof EventClickInclude
  /** Focus return constructor / Конструктор возврата фокуса */
  focus: typeof NavigationPanelFocus
  /** Menu lists constructor / Конструктор списков меню */
  list: typeof NavigationPanelList
  /** Model of the menu property / Модель свойства menu */
  menuModel: typeof ModelInclude<string | undefined>
  /** MotionAxis inclusion constructor / Конструктор подключения MotionAxis */
  motionAxis: typeof MotionAxisInclude
  /** MotionFade inclusion constructor, it switches the views / Конструктор подключения MotionFade, переключает виды */
  motionFade: typeof MotionFadeInclude
  /** Bottom list of the full view / Нижний список полного вида */
  navigationListBottom: typeof NavigationListInclude
  /** Top list of the full view / Верхний список полного вида */
  navigationListTop: typeof NavigationListInclude
  /** Bottom list of the compact view / Нижний список компактного вида */
  navigationRailBottom: typeof NavigationRailInclude
  /** Top list of the compact view / Верхний список компактного вида */
  navigationRailTop: typeof NavigationRailInclude
  /** Panel state constructor / Конструктор состояния панели */
  state: typeof NavigationPanelState
  /** Text constructor / Конструктор текстов */
  text: typeof TextInclude
}

/**
 * Orchestrator of the left navigation panel. The panel has a full view (NavigationList)
 * and a compact view (NavigationRail), each with an additional menu taken from slots.
 *
 * Оркестратор левой панели навигации. У панели есть полный вид (NavigationList)
 * и компактный вид (NavigationRail), у каждого — дополнительное меню из слотов.
 */
export class NavigationPanel extends DesignLogicAbstract<
  HTMLDivElement,
  NavigationPanelComponents,
  NavigationPanelEmits,
  NavigationPanelSlots,
  NavigationPanelProps,
  NavigationPanelConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<NavigationPanelConstructors> = {
    adaptive: {
      item: NavigationPanelAdaptive,
      parameters: () => [
        this.props,
        () => this.element.value
      ]
    },
    compactModel: {
      item: ModelInclude<boolean>,
      parameters: () => [
        'compact',
        this.emits
      ]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        undefined,
        undefined,
        this.emits
      ]
    },
    focus: {
      item: NavigationPanelFocus,
      parameters: () => [
        this.element,
        this.naming,
        () => this.i('state')
      ]
    },
    list: {
      item: NavigationPanelList,
      parameters: () => [this.props]
    },
    menuModel: {
      item: ModelInclude<string | undefined>,
      parameters: () => [
        'menu',
        this.emits
      ]
    },
    motionAxis: {
      item: MotionAxisInclude,
      parameters: () => [
        () => ({ motionAxisAttrs: this.props.motionAxisAttrs }),
        this.naming,
        this.components,
        undefined,
        undefined,
        undefined,
        () => this.i('state').getMenu() ?? NAVIGATION_PANEL_MAIN
      ]
    },
    motionFade: {
      item: MotionFadeInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        undefined,
        undefined,
        () => this.i('state').getView()
      ]
    },
    navigationListBottom: {
      item: NavigationListInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getListBinds(this.i('list').bottom.value, 'bottom'),
        'bottom'
      ]
    },
    navigationListTop: {
      item: NavigationListInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getListBinds(this.i('list').top.value, 'top'),
        'top'
      ]
    },
    navigationRailBottom: {
      item: NavigationRailInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getListBinds(this.i('list').bottomShort.value, 'bottom'),
        'bottom'
      ]
    },
    navigationRailTop: {
      item: NavigationRailInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getListBinds(this.i('list').topShort.value, 'top'),
        'top'
      ]
    },
    state: {
      item: NavigationPanelState,
      parameters: () => [
        this.props,
        () => this.i('adaptive'),
        () => this.i('compactModel'),
        () => this.i('menuModel'),
        this.slots
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor
   *
   * Конструктор
   * @param props input data / входные данные
   * @param element input element / элемент ввода
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits the function is called when an event is triggered / функция вызывается, когда срабатывает событие
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<NavigationPanelProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<NavigationPanelComponents, NavigationPanelProps>,
    slots?: NavigationPanelSlots,
    emits?: ConstrEmit<NavigationPanelEmits>,
    constructors?: Partial<NavigationPanelConstructors>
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

    // Both start during setup: the screen is observed and the focus is tracked from the mounting
    this.i('adaptive')
    this.i('focus')
  }

  /**
   * ARIA attributes of the navigation landmark.
   *
   * ARIA-атрибуты навигационной области.
   * @returns ARIA attributes / ARIA-атрибуты
   */
  get aria(): AriaList {
    return {
      'aria-label': this.i('text').navigation
    }
  }

  /**
   * Bindings of the root element.
   *
   * Привязки корневого элемента.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria,
      onKeydown: this.i('state').closeMenuByKey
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
      // The token class comes from the compact property only, the model has to add it itself
      [this.naming.getStatusClass('compact')]: this.i('state').isCompact(),
      [this.naming.getStatusClass('instant')]: this.i('adaptive').isInstant(),
      [this.naming.getStatusClass('menu')]: Boolean(this.i('state').getMenu())
    }
  }

  /**
   * Exposed API of the panel.
   *
   * Экспортируемое API панели.
   * @returns exposed methods / экспортируемые методы
   */
  get expose(): NavigationPanelExpose {
    return {
      openMenu: this.i('state').openMenu,
      closeMenu: this.i('state').closeMenu,
      toggle: this.i('state').toggle,
      setCompact: this.i('state').setCompact
    }
  }

  /**
   * Tag of the root element.
   *
   * Тег корневого элемента.
   * @returns tag name / название тега
   */
  get tag(): string {
    return this.props.tag ?? 'nav'
  }

  /**
   * Checks whether the menu list has items.
   *
   * Проверяет, есть ли пункты в списке меню.
   * @param list source list / исходный список
   * @returns true if the list is filled / true, если список заполнен
   */
  isList(list?: NavigationPanelListRecord): boolean {
    return isFilled(list)
  }

  /**
   * Returns the bindings shared by the menu lists of both views.
   *
   * Возвращает общие привязки списков меню обоих видов.
   * @param list prepared list / подготовленный список
   * @param position list position in the panel / положение списка в панели
   * @returns list bindings / привязки списка
   */
  protected getListBinds(
    list: NavigationPanelListRecord | undefined,
    position: 'top' | 'bottom'
  ): ConstrBind {
    return {
      list,
      class: this.naming.getSubClass(position),
      role: 'group',
      roleItem: 'button',
      selected: this.props.selected,
      disabled: this.props.disabled,
      keyLabel: this.props.keyLabel,
      keyValue: this.props.keyValue,
      ...EventClickInclude.getForwardBinds(this.i('event'))
    }
  }
}
