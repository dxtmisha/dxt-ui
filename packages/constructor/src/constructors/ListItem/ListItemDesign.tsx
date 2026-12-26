import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  getBind,
  isFilled,
  isFunction
} from '@dxtmisha/functional'

import { ListItem } from './ListItem'

import type {
  ListItemPropsBasic
} from './props'
import type {
  ListItemClasses,
  ListItemComponents,
  ListItemEmits,
  ListItemExpose,
  ListItemSlots
} from './types'

/**
 * ListItemDesign class responsible for rendering the ListItem component, mapping props to elements, classes, and sub-components.
 *
 * Класс ListItemDesign, отвечающий за рендеринг компонента ListItem, сопоставление свойств с элементами, классами и подкомпонентами.
 */
export class ListItemDesign<
  COMP extends ListItemComponents,
  EXPOSE extends ListItemExpose,
  CLASSES extends ListItemClasses,
  P extends ListItemPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ListItemEmits,
    EXPOSE,
    ListItemSlots,
    CLASSES,
    P
  > {
  /** Instance of the ListItem constructor / Экземпляр конструктора ListItem */
  protected readonly item: ListItem

  /**
   * Constructor
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor item constructor class / класс конструктора элемента
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ListItemEmits, P>,
    ItemConstructor: typeof ListItem = ListItem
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
   * Method for rendering the main part of the component.
   *
   * Метод для рендеринга основной части компонента.
   * @returns array of virtual nodes / массив виртуальных узлов
   */
  readonly renderBody = (): VNode[] => {
    const children: VNode[] = [
      ...this.renderContext(),
      ...this.item.callInstance('description', item => item.render(), [])
    ]

    this.initSlot('body', children)

    return [
      h(
        'div',
        this.getKeyClass('body'),
        children
      )
    ]
  }

  /**
   * Method for rendering the context part of the component.
   * This includes prefix, caption, suffix, badge, and label.
   *
   * Метод для рендеринга контекстной части компонента.
   * Включает в себя префикс, подпись, суффикс, значок и метку.
   * @returns array of virtual nodes / массив виртуальных узлов
   */
  readonly renderContext = (): VNode[] => {
    return [
      h(
        'div',
        this.getKeyClass('context'),
        [
          ...this.item.callInstance('prefix', item => item.render(), []),
          ...this.item.callInstance('label', item => item.render(), []),
          ...this.item.callInstance('caption', item => item.render(), []),
          ...this.item.callInstance('suffix', item => item.render(), []),
          ...this.item.callInstance('badge', item => item.render(), [])
        ]
      )
    ]
  }

  /**
   * Method for rendering the control part of the component.
   *
   * Метод для рендеринга управляющей части компонента.
   * @returns array of virtual nodes / массив виртуальных узлов
   */
  readonly renderControl = (): VNode[] => {
    const children: VNode[] = []

    switch (this.props.selectionStyle) {
      case 'checkbox':
        this.components?.renderAdd(
          children,
          'checkbox',
          mergeProps(
            {
              disabled: this.props.disabled || undefined
            },
            this.props.checkboxAttrs ?? {},
            {
              value: this.props.selected
            }
          )
        )
        break
      case 'radio':
        this.components?.renderAdd(
          children,
          'radio',
          mergeProps(
            {
              disabled: this.props.disabled || undefined
            },
            this.props.radioAttrs ?? {},
            {
              value: this.props.selected
            }
          )
        )
        break
      case 'checkmark':
        if (this.props.selected && isFilled(this.props.iconCheckbox)) {
          this.components?.renderAdd(
            children,
            'icon',
            getBind(this.props.iconCheckbox, 'icon')
          )
        }
        break
    }

    if (children.length > 0) {
      return [
        h(
          'div',
          mergeProps(
            this.getKeyClass('control'),
            {
              'aria-hidden': 'true',
              'inert': true
            }
          ),
          children
        )
      ]
    }

    return []
  }

  /**
   * Method for rendering the trailing slot container.
   *
   * Метод для рендеринга контейнера замыкающего слота.
   * @returns array of virtual nodes / массив виртуальных узлов
   */
  readonly renderTrailing = (): VNode[] => {
    if (isFunction(this.slots?.trailing)) {
      return [
        h(
          'div',
          this.getKeyClass('trailing'),
          this.initSlot('trailing')
        )
      ]
    }

    return []
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        body: this.naming.getSubClass('body'),
        context: this.naming.getSubClass('context'),
        label: this.naming.getSubClass('label'),
        highlight: this.naming.getSubClass('highlight'),
        prefix: this.naming.getSubClass('prefix'),
        caption: this.naming.getSubClass('caption'),
        description: this.naming.getSubClass('description'),
        icon: this.naming.getSubClass('icon'),
        trailing: this.naming.getSubClass('trailing'),
        control: this.naming.getSubClass('control'),
        badge: this.naming.getSubClass('badge')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns expose object / объект экспонирования
   */
  protected initExpose(): EXPOSE {
    return {
      ...this.item.i('event').expose
    } as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered VNode or undefined / отрендеренный VNode или undefined
   */
  protected initRender(): VNode | undefined {
    if (!this.item.isRender()) {
      return undefined
    }

    const children: VNode[] = []

    if (this.item.callInstance('lazy', item => item.is(), true)) {
      this.initSlot('leading', children)
      children.push(...this.renderBody())
      children.push(...this.renderTrailing())

      children.push(
        ...this.item.callInstance('icon', item => item.render(), []),
        ...this.item.callInstance('progress', item => item.render(), []),
        ...this.renderControl(),
        ...this.item.callInstance('ripple', item => item.render(), [])
      )
    }

    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
    )
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns list of styles / список стилей
   */
  protected initStyles(): ConstrStyles {
    return this.item.styles
  }
}
