import {
  computed,
  mergeProps,
  nextTick,
  toRef
} from 'vue'
import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  ListDataRef,
  type ListDataItem,
  type ListList,
  ServerStorage
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'

import { ListControl, ListFocus, ListGo, type ListProps } from '../List'

import type { AriaList } from '../../types/ariaTypes'
import type { NavigationRailProps } from './props'
import type { NavigationRailComponents, NavigationRailEmits, NavigationRailSlots } from './types'

/** NavigationRail dependency constructors type / Тип конструкторов зависимостей NavigationRail */
export type NavigationRailConstructors = {
  /** Control constructor / Конструктор управления */
  control: typeof ListControl
  /** List data constructor / Конструктор данных списка */
  data: typeof ListDataRef
  /** Enabled state constructor / Конструктор состояния активности */
  enabled: typeof EnabledInclude
  /** Event click constructor / Конструктор события клика */
  event: typeof EventClickInclude
  /** Focus constructor / Конструктор фокусировки */
  focus: typeof ListFocus
  /** Navigation constructor / Конструктор навигации */
  go: typeof ListGo
}

/**
 * NavigationRail class constructor managing side navigation rail states, item rendering bindings, focus, and selection data.
 *
 * Класс-конструктор NavigationRail, управляющий состояниями боковой панели навигации, привязками рендеринга элементов, фокусом и данными выбора.
 */
export class NavigationRail extends DesignLogicAbstract<
  HTMLElement,
  NavigationRailComponents,
  NavigationRailEmits,
  NavigationRailSlots,
  NavigationRailProps,
  NavigationRailConstructors
> {
  /** Unique list identifier isolated per SSR request / Уникальный идентификатор списка с изоляцией SSR-запросов */
  protected readonly id: number = ++ServerStorage.get<{ id: number }>('__ui:navigation-rail-id__', () => ({ id: 1 })).id

  /** Whether the component has been unmounted / Был ли компонент размонтирован */
  protected isDestroyed = false

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<NavigationRailConstructors> = {
    control: {
      item: ListControl,
      conditions: () => ListControl.is(this.props as ListProps),
      canCreate: () => !this.props.disabled,
      parameters: () => [
        this.props as ListProps,
        this.element,
        () => this.i('data'),
        () => this.i('go')
      ]
    },
    data: {
      item: ListDataRef,
      parameters: () => [
        toRef(this.props, 'list'),
        this.i('focus').focus,
        undefined,
        undefined,
        undefined,
        toRef(this.props, 'selected'),
        toRef(this.props, 'keyValue'),
        toRef(this.props, 'keyLabel')
      ]
    },
    enabled: {
      item: EnabledInclude,
      canCreate: () => Boolean(this.props.disabled),
      parameters: () => [this.props]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        undefined,
        () => this.callInstance('enabled', item => item),
        this.emits
      ]
    },
    focus: {
      item: ListFocus,
      parameters: () => [
        this.props as ListProps,
        this.element,
        this.id
      ]
    },
    go: {
      item: ListGo,
      parameters: () => [
        this.props as ListProps,
        this.element,
        () => this.i('data'),
        () => this.i('focus'),
        this.emits
      ]
    }
  }

  /** Computed binding properties for list items / Вычисляемые привязочные свойства для элементов списка */
  protected readonly itemBinds = computed<ConstrBind<ListDataItem>>(() => {
    return mergeProps(
      {
        tag: this.props.tag,
        divider: this.props.divider,
        ...EventClickInclude.getForwardBinds(this.i('event'))
      },
      this.props.itemAttrs ?? {},
      {
        listId: this.id
      }
    ) as ConstrBind<ListDataItem>
  })

  /**
   * Computed ARIA attributes for the navigation rail container.
   *
   * Вычисляемые ARIA-атрибуты контейнера боковой панели навигации.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role(this.props.role),
      ...(this.props.ariaMultiselectable !== undefined && this.isMultiselectableAllowed()
        ? AriaStaticInclude.multiselectable(this.props.ariaMultiselectable)
        : {}),
      ...AriaStaticInclude.disabled(Boolean(this.props.disabled))
    }
  }

  /**
   * Computed root element attributes and focus event bindings.
   *
   * Вычисляемые атрибуты корневого элемента и обработчики фокуса.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind<NavigationRailProps> {
    return {
      ...this.aria,
      ...ListControl.getRootBinds(this.props as ListProps, callback => this.callInstance('control', callback))
    }
  }

  /**
   * Computed list data.
   *
   * Вычисляемые данные списка.
   * @returns list data / данные списка
   */
  get list(): ListList {
    return this.i('data').fullData.value
  }

  /**
   * Returns information about the opening status of a group item.
   *
   * Возвращает информацию о статусе открытия группового элемента.
   * @param item list item data / данные элемента списка
   * @returns boolean flag indicating group open state / флаг открытого состояния группы
   */
  isOpenGroup(
    item: ConstrBind<ListDataItem>
  ): boolean {
    const data = this.i('data').getSubList(item)

    return data.isSelected.value
      || data.isFocus()
  }

  /**
   * Gets binding properties for a list item.
   *
   * Получает привязочные свойства для элемента списка.
   * @param item list item data / данные элемента списка
   * @returns binding properties object / объект свойств привязки
   */
  getItem(
    item: ConstrBind<ListDataItem>
  ): ConstrBind<ListDataItem> {
    const itemOverrides: Partial<ConstrBind<ListDataItem>> = {
      'key': item.index ?? item.value,
      ...this.getItemRole(item, this.props.itemAttrs),
      'data-item': true
    }

    return mergeProps(
      this.itemBinds.value,
      item,
      this.withDisabled(itemOverrides)
    ) as ConstrBind<ListDataItem>
  }

  /**
   * Gets binding properties for a menu management item with optional right arrow inside nested menus.
   *
   * Получает привязочные свойства для элемента управления меню со стрелкой вправо внутри вложенных меню.
   * @param item list item data / данные элемента списка
   * @param open whether the menu is open / открыто ли меню
   * @param inMenu whether the menu is nested inside another menu / находится ли меню внутри другого меню
   * @returns binding properties object for management item / объект свойств привязки элемента управления
   */
  getItemManagementFormMenu(
    item: ConstrBind<ListDataItem>,
    open: boolean,
    inMenu: boolean = false
  ): ConstrBind<ListDataItem> {
    return this.getItemManagement(
      item,
      open,
      inMenu ? this.props.iconArrowRight : undefined,
      inMenu
    )
  }

  /**
   * Gets binding properties for a menu item in the list.
   *
   * Получает привязочные свойства для элемента меню в списке.
   * @param item list item data / данные элемента списка
   * @returns binding properties object / объект свойств привязки
   */
  getItemMenu(
    item: ConstrBind<ListDataItem>
  ): ConstrBind<ListDataItem> {
    const menuOverrides: Partial<ConstrBind<ListDataItem>> = {
      'key': item.index ?? item.value,
      'class': this.naming.getSubClass('menu'),
      ...this.getItemMenuRole(item, this.props.itemMenuAttrs),
      'data-item': true
    }

    return mergeProps(
      this.itemBinds.value,
      this.props.itemMenuAttrs ?? {},
      item,
      this.withDisabled(menuOverrides)
    ) as ConstrBind<ListDataItem>
  }

  /**
   * Determines whether the current root role permits `aria-multiselectable` under WAI-ARIA 1.2.
   *
   * Определяет, допускает ли текущая корневая роль атрибут `aria-multiselectable` по WAI-ARIA 1.2.
   * @returns true for listbox/grid/tree/treegrid roles / true для ролей listbox/grid/tree/treegrid
   */
  protected isMultiselectableAllowed(): boolean {
    return (
      this.props.role === 'listbox'
      || this.props.role === 'grid'
      || this.props.role === 'tree'
      || this.props.role === 'treegrid'
    )
  }

  /**
   * Internal method to create management item binding properties.
   *
   * Внутренний метод для создания привязочных свойств элемента управления.
   * @param item list item data / данные элемента списка
   * @param open whether the item is open / открыт ли элемент
   * @param iconTrailing optional trailing icon / необязательная завершающая иконка
   * @param inMenu whether the menu is nested inside another menu / находится ли меню внутри другого меню
   * @returns binding properties for management item / привязочные свойства элемента управления
   */
  protected getItemManagement(
    item: ConstrBind<ListDataItem>,
    open: boolean,
    iconTrailing?: NavigationRailProps['iconArrowRight'],
    inMenu: boolean = false
  ): ConstrBind<ListDataItem> {
    const managementOverrides: Partial<ConstrBind<ListDataItem>> = {
      'class': this.naming.getSubClass('management'),
      'focus': item.index !== undefined && item.index === this.i('focus').focus.value,
      'selectedChild': this.isOpenGroup(item),
      open,
      ...this.getItemManagementRole(item, inMenu),
      'data-status': open ? 'open' : 'close',
      'selectionStyle': 'none'
    }

    if (iconTrailing !== undefined) {
      managementOverrides.iconTrailing = iconTrailing
    }

    return mergeProps(
      this.itemBinds.value,
      this.props.itemManagementAttrs ?? {},
      item,
      this.withDisabled(managementOverrides)
    ) as ConstrBind<ListDataItem>
  }

  /**
   * Returns the ARIA role binding for a menu management trigger item.
   *
   * Возвращает привязку ARIA-роли для элемента-триггера управления меню.
   * @param item list item data / данные элемента списка
   * @param inMenu whether the menu is nested inside another menu / находится ли меню внутри другого меню
   * @returns role binding object / объект привязки роли
   */
  protected getItemManagementRole(
    item: ConstrBind<ListDataItem>,
    inMenu: boolean
  ): { role?: string } {
    if (
      inMenu
      || this.props.role === 'menu'
      || this.props.role === 'menubar'
    ) {
      return this.getItemMenuRole(item, this.props.itemManagementAttrs)
    }

    if (
      this.props.role === 'navigation'
      && item.role === undefined
      && this.props.itemManagementAttrs?.role === undefined
      && (this.props.roleItem === undefined || this.props.roleItem === 'option')
    ) {
      return { role: 'button' }
    }

    return this.getItemRole(item, this.props.itemManagementAttrs)
  }

  /**
   * Returns the ARIA role binding for items inside a `ListMenu` (`role="menu"`) popup.
   * Prevents leaking `NavigationItem`'s default `role="option"` into a `role="menu"` container.
   *
   * Возвращает привязку ARIA-роли для элементов внутри всплывающего меню `ListMenu` (`role="menu"`).
   * Предотвращает утечку роли `option` по умолчанию из `NavigationItem` в контейнер `role="menu"`.
   * @param item list item data / данные элемента списка
   * @param extraAttrs additional item attributes / дополнительные атрибуты элемента
   * @returns role binding object / объект привязки роли
   */
  protected getItemMenuRole(
    item: ConstrBind<ListDataItem>,
    extraAttrs?: { role?: unknown }
  ): { role?: string } {
    if (item.role !== undefined || extraAttrs?.role !== undefined) {
      return {}
    }

    if (this.props.roleItem !== undefined && this.props.roleItem !== 'option') {
      return { role: this.props.roleItem }
    }

    return { role: 'menuitem' }
  }

  /**
   * Returns the fallback `roleItem` binding when neither the item nor its extra attributes define an explicit role.
   *
   * Возвращает резервную привязку `roleItem`, если ни элемент, ни дополнительные атрибуты не задают явную роль.
   * @param item list item data / данные элемента списка
   * @param extraAttrs additional item attributes / дополнительные атрибуты элемента
   * @returns role binding object / объект привязки роли
   */
  protected getItemRole(
    item: ConstrBind<ListDataItem>,
    extraAttrs?: { role?: unknown }
  ): { role?: string } {
    if (item.role !== undefined || extraAttrs?.role !== undefined) {
      return {}
    }

    if (this.props.roleItem !== undefined) {
      return { role: this.props.roleItem }
    }

    if (this.props.role === 'menu' || this.props.role === 'menubar') {
      return { role: 'menuitem' }
    }

    return {}
  }

  /** Mount lifecycle hook preparing selected item / Хук монтирования для подготовки выбранного элемента */
  protected override readonly onMounted = async (): Promise<void> => {
    this.isDestroyed = false

    if (ListControl.is(this.props as ListProps)) {
      await nextTick()

      if (!this.isDestroyed && ListControl.is(this.props as ListProps)) {
        this.i('go').preparationBySelected()
      }
    }
  }

  /** Cleanup lifecycle resources on unmount / Очистка ресурсов жизненного цикла при размонтировании */
  protected override readonly onUnmounted = (): void => {
    this.isDestroyed = true
  }

  /**
   * Attaches disabled state when rail is disabled.
   *
   * Добавляет состояние отключения при отключенной панели навигации.
   * @param target target binding overrides / целевой объект переопределений привязки
   * @returns updated bindings object / обновленный объект привязок
   */
  protected withDisabled(
    target: Partial<ConstrBind<ListDataItem>>
  ): Partial<ConstrBind<ListDataItem>> {
    if (this.props.disabled) {
      target.disabled = true
    }

    return target
  }
}
