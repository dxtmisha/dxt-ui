import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { SocialList } from './SocialList'

import {
  type SocialListPropsBasic
} from './props'
import {
  type SocialListClasses,
  type SocialListComponents,
  type SocialListEmits,
  type SocialListExpose,
  type SocialListSlots
} from './types'

/**
 * SocialListDesign rendering and composition class.
 *
 * Класс рендеринга и композиции SocialListDesign.
 */
export class SocialListDesign<
  COMP extends SocialListComponents,
  EXPOSE extends SocialListExpose,
  CLASSES extends SocialListClasses,
  P extends SocialListPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    SocialListEmits,
    EXPOSE,
    SocialListSlots,
    CLASSES,
    P
  > {
  /** SocialList logic constructor / Логический конструктор SocialList */
  protected readonly item: SocialList

  /**
   * Constructor for creating a SocialListDesign instance.
   *
   * Конструктор для создания экземпляра SocialListDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, SocialListEmits, P>,
    ItemConstructor: typeof SocialList = SocialList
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
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Renders the group of social links followed by the default slot content.
   *
   * Рендерит группу ссылок на социальные сети и содержимое слота по умолчанию.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const children: VNode[] = [
      ...this.item.callInstance('list', item => item.render(), [])
    ]

    this.initSlot('default', children)

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.aria,
        this.getRootBindings()
      ),
      children
    )
  }
}
