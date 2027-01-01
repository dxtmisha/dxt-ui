import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { SocialItem } from './SocialItem'

import {
  type SocialItemPropsBasic
} from './props'
import {
  type SocialItemClasses,
  type SocialItemComponents,
  type SocialItemEmits,
  type SocialItemExpose,
  type SocialItemSlots
} from './types'

/**
 * SocialItemDesign rendering and composition class.
 *
 * Класс рендеринга и композиции SocialItemDesign.
 */
export class SocialItemDesign<
  COMP extends SocialItemComponents,
  EXPOSE extends SocialItemExpose,
  CLASSES extends SocialItemClasses,
  P extends SocialItemPropsBasic
> extends DesignConstructorAbstract<
    HTMLAnchorElement | HTMLSpanElement,
    COMP,
    SocialItemEmits,
    EXPOSE,
    SocialItemSlots,
    CLASSES,
    P
  > {
  /** SocialItem logic constructor / Логический конструктор SocialItem */
  protected readonly item: SocialItem

  /**
   * Constructor for creating a SocialItemDesign instance.
   *
   * Конструктор для создания экземпляра SocialItemDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, SocialItemEmits, P>,
    ItemConstructor: typeof SocialItem = SocialItem
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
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
        icon: this.naming.getSubClass('icon'),
        label: this.naming.getSubClass('label'),
        name: this.naming.getSubClass('name')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Renders the link with the network icon, text and default slot content.
   *
   * Рендерит ссылку с иконкой сети, текстом и содержимым слота по умолчанию.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const children: VNode[] = [
      ...this.item.callInstance('icon', item => item.renderIcon(), []),
      ...this.item.callInstance('label', item => item.render(), []),
      ...this.renderName()
    ]

    this.initSlot('default', children)

    return h(
      this.item.tag,
      // Attributes set by the caller (aria-label, rel) take priority over the computed ones
      mergeProps(
        this.item.binds,
        this.getAttrs(),
        this.getRootBindings()
      ),
      children
    )
  }

  /**
   * Renders the visually hidden network name.
   *
   * Рендерит визуально скрытое название сети.
   * @returns virtual node list / список виртуальных узлов
   */
  protected readonly renderName = (): VNode[] => {
    const name = this.item.hiddenName

    if (!name) {
      return []
    }

    return [h('span', { key: 'name', class: this.classes?.value.name }, name)]
  }
}
