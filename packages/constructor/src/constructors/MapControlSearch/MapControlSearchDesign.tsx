import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { MapControlSearch } from './MapControlSearch'

import type { MapControlSearchPropsBasic } from './props'
import type {
  MapControlSearchClasses,
  MapControlSearchComponents,
  MapControlSearchEmits,
  MapControlSearchExpose,
  MapControlSearchSlots
} from './types'

/**
 * MapControlSearchDesign rendering and composition class.
 *
 * Класс рендеринга и композиции MapControlSearchDesign.
 */
export class MapControlSearchDesign<
  COMP extends MapControlSearchComponents,
  EXPOSE extends MapControlSearchExpose,
  CLASSES extends MapControlSearchClasses,
  P extends MapControlSearchPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MapControlSearchEmits,
    EXPOSE,
    MapControlSearchSlots,
    CLASSES,
    P
  > {
  /** MapControlSearch logic constructor / Логический конструктор MapControlSearch */
  protected readonly item: MapControlSearch

  /**
   * Constructor for creating a MapControlSearchDesign instance.
   *
   * Конструктор для создания экземпляра MapControlSearchDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MapControlSearchEmits, P>,
    ItemConstructor: typeof MapControlSearch = MapControlSearch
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
   * Renders the embedded InputPlace or a native `<input type="search">` fallback.
   *
   * Рендерит встроенный InputPlace или резервный нативный `<input type="search">`.
   * @returns array of VNodes / массив VNode
   */
  readonly renderInput = (): VNode[] => {
    const inputNodes = this.item.callInstance('inputPlace', item => item.render(), [])
    const children = inputNodes.length > 0
      ? inputNodes
      : [h('input', this.item.getNativeInputBinds())]

    return [
      h(
        'div',
        {
          key: 'input',
          class: this.classes?.value.input
        },
        children
      )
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
        input: this.naming.getSubClass('input')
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
    const slot = this.initSlot('default', undefined, this.item.slotData)
    const children = slot ? [slot] : this.renderInput()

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
    return {}
  }
}
