import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import type { MenuControlItem } from '../Menu'
import { MapControlMapType } from './MapControlMapType'

import type { MapControlMapTypePropsBasic } from './props'
import type {
  MapControlMapTypeClasses,
  MapControlMapTypeComponents,
  MapControlMapTypeEmits,
  MapControlMapTypeExpose,
  MapControlMapTypeSlots
} from './types'

/**
 * MapControlMapTypeDesign rendering and composition class.
 *
 * Класс рендеринга и композиции MapControlMapTypeDesign.
 */
export class MapControlMapTypeDesign<
  COMP extends MapControlMapTypeComponents,
  EXPOSE extends MapControlMapTypeExpose,
  CLASSES extends MapControlMapTypeClasses,
  P extends MapControlMapTypePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MapControlMapTypeEmits,
    EXPOSE,
    MapControlMapTypeSlots,
    CLASSES,
    P
  > {
  /** MapControlMapType logic constructor / Логический конструктор MapControlMapType */
  protected readonly item: MapControlMapType

  /**
   * Constructor for creating a MapControlMapTypeDesign instance.
   *
   * Конструктор для создания экземпляра MapControlMapTypeDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MapControlMapTypeEmits, P>,
    ItemConstructor: typeof MapControlMapType = MapControlMapType
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders inline toggle buttons for every configured map layer type.
   *
   * Рендерит группу кнопок-переключателей для всех настроенных типов слоёв карты.
   * @returns group VNode / VNode группы кнопок
   */
  readonly renderButtons = (): VNode => {
    const children: VNode[] = []

    for (const option of this.item.options.value) {
      const binds = mergeProps(
        this.props.buttonAttrs ?? {},
        this.item.getOptionButtonBinds(option),
        { class: this.classes?.value.button }
      )
      const slot = this.initSlot('option', undefined, option)
      const componentNodes = this.components?.render(
        'button',
        binds,
        { default: () => (slot ? [slot] : [option.label]) },
        `mapType-${option.value}`
      )

      if (componentNodes && componentNodes.length > 0) {
        children.push(...componentNodes)
      } else {
        const { selected: _selected, ...nativeBinds } = binds
        children.push(
          h('button', { key: `mapType-${option.value}`, ...nativeBinds }, slot ? [slot] : option.label)
        )
      }
    }

    return h(
      'div',
      {
        key: 'group',
        class: this.classes?.value.group
      },
      children
    )
  }

  /**
   * Renders the dropdown Menu mode with trigger button.
   *
   * Рендерит режим выпадающего меню Menu с кнопкой-триггером.
   * @returns array of Menu VNodes / массив VNode меню
   */
  readonly renderMenu = (): VNode[] => {
    return this.components?.render(
      'menu',
      mergeProps(
        {
          list: this.item.menuList.value,
          selected: this.item.mapType,
          tag: 'button',
          roleList: 'menu',
          roleItem: 'menuitemradio',
          autoClose: true,
          disabled: this.item.isDisabled(),
          ...(this.props.disableFocusReturn ? { disableFocusReturn: true } : {}),
          onClickLite: this.item.onMenuSelect,
          class: this.classes?.value.menu
        },
        this.props.menuAttrs ?? {}
      ),
      {
        control: (controlProps: MenuControlItem) => this.renderTriggerButton(controlProps)
      },
      'mapTypeMenu'
    ) ?? []
  }

  /**
   * Renders the menu trigger button.
   *
   * Рендерит кнопку-триггер выпадающего меню.
   * @param controlProps menu control bindings / привязки элемента управления меню
   * @returns array of trigger button VNodes / массив VNode кнопки-триггера
   */
  readonly renderTriggerButton = (controlProps: MenuControlItem): VNode[] => {
    const binds = mergeProps(
      this.props.buttonAttrs ?? {},
      controlProps.binds,
      this.item.triggerButtonBinds,
      { class: this.classes?.value.button }
    )
    const slot = this.initSlot('trigger', undefined, {
      mapType: this.item.mapType,
      label: this.item.activeLabel,
      disabled: this.item.isDisabled()
    })
    const componentNodes = this.components?.render(
      'button',
      binds,
      slot
        ? { default: () => [slot] }
        : (this.props.iconMapType ? undefined : { default: () => [this.item.activeLabel] }),
      'mapTypeTrigger'
    )

    if (componentNodes && componentNodes.length > 0) {
      return componentNodes
    }

    const { icon: _icon, ...nativeBinds } = binds

    return [
      h('button', { key: 'mapTypeTrigger', ...nativeBinds }, slot ? [slot] : this.item.activeLabel)
    ]
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        button: this.naming.getSubClass('button'),
        menu: this.naming.getSubClass('menu'),
        group: this.naming.getSubClass('group')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed properties / открытые свойства
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const content: VNode[] = this.item.isButtonsMode()
      ? [this.renderButtons()]
      : this.renderMenu()

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      content
    )
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
