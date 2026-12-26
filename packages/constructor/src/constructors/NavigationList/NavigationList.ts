import type { Ref } from 'vue'
import type {
  ConstrBind,
  ConstrEmit,
  DesignComp,
  DesignName,
  ListDataItem
} from '@dxtmisha/functional'

import { List, ListControl, type ListConstructors } from '../List'

import type { NavigationListProps } from './props'
import type { NavigationListComponents, NavigationListEmits, NavigationListSlots } from './types'

/**
 * NavigationList class constructor managing its child elements, attributes, classes, and accessibility.
 * Inherits all functionality from List.
 *
 * Класс-конструктор NavigationList, управляющий его дочерними элементами, атрибутами, классами и доступностью.
 * Наследует всю функциональность List.
 */
export class NavigationList extends List {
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
    props: Readonly<NavigationListProps>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComp<NavigationListComponents, NavigationListProps>,
    slots?: NavigationListSlots,
    emits?: ConstrEmit<NavigationListEmits>,
    constructors?: Partial<ListConstructors>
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
  }

  /**
   * Computed root element attributes and focus event bindings.
   *
   * Вычисляемые атрибуты корневого элемента и обработчики фокуса.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind<NavigationListProps> {
    return {
      ...this.aria,
      ...ListControl.getRootBinds(this.props, callback => this.callInstance('control', callback))
    }
  }

  /**
   * Resolves the disabled state of a group or menu.
   *
   * Определяет состояние блокировки группы или меню.
   * @param item list item / элемент списка
   * @returns disabled state / состояние блокировки
   */
  override getItemDisabled(item: ListDataItem): boolean {
    return Boolean(this.props.disabled || item.disabled)
  }
}
