import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Share } from './Share'

import {
  type SharePropsBasic
} from './props'
import {
  type ShareClasses,
  type ShareComponents,
  type ShareEmits,
  type ShareExpose,
  type ShareSlots
} from './types'

/**
 * ShareDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ShareDesign.
 */
export class ShareDesign<
  COMP extends ShareComponents,
  EXPOSE extends ShareExpose,
  CLASSES extends ShareClasses,
  P extends SharePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ShareEmits,
    EXPOSE,
    ShareSlots,
    CLASSES,
    P
  > {
  /** Share logic constructor / Логический конструктор Share */
  protected readonly item: Share

  /**
   * Constructor for creating a ShareDesign instance.
   *
   * Конструктор для создания экземпляра ShareDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ShareEmits, P>,
    ItemConstructor: typeof Share = Share
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders one button inside a list item.
   *
   * Рендерит одну кнопку внутри элемента списка.
   * @param key unique key of the button / уникальный ключ кнопки
   * @param binds button properties / свойства кнопки
   * @param onClick handler of the click on the list item / обработчик клика по элементу списка
   * @returns virtual node / виртуальный узел
   */
  readonly renderButton = (
    key: string,
    binds: ConstrBind,
    onClick?: (event: MouseEvent) => void
  ): VNode => h(
    'li',
    { key, onClick },
    this.item.i('button').render(undefined, binds, () => true)
  )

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
        list: this.naming.getSubClass('list'),
        button: this.naming.getSubClass('button'),
        status: this.naming.getSubClass('status')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const buttons: VNode[] = []

    if (this.item.isNative()) {
      buttons.push(this.renderButton('native', this.item.getNativeBinds()))
    }

    this.item.getNetworks().forEach((network) => {
      buttons.push(this.renderButton(
        network,
        this.item.getNetworkBinds(network),
        (event: MouseEvent) => this.item.onNetworkClick(event, network)
      ))
    })

    if (!this.props.copyHide) {
      buttons.push(this.renderButton('copy', this.item.getCopyBinds()))
    }

    const children: VNode[] = [
      h('ul', this.getKeyClass('list'), buttons),
      ...this.props.copyHide ? [] : this.item.i('status').render()
    ]

    this.initSlot('default', children, {})

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        this.getRootBindings()
      ),
      children
    )
  }
}
