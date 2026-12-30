import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { MapControlScale } from './MapControlScale'

import type { MapControlScalePropsBasic } from './props'
import type {
  MapControlScaleClasses,
  MapControlScaleComponents,
  MapControlScaleEmits,
  MapControlScaleExpose,
  MapControlScaleSlots
} from './types'

/**
 * MapControlScaleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции MapControlScaleDesign.
 */
export class MapControlScaleDesign<
  COMP extends MapControlScaleComponents,
  EXPOSE extends MapControlScaleExpose,
  CLASSES extends MapControlScaleClasses,
  P extends MapControlScalePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    MapControlScaleEmits,
    EXPOSE,
    MapControlScaleSlots,
    CLASSES,
    P
  > {
  /** MapControlScale logic constructor / Логический конструктор MapControlScale */
  protected readonly item: MapControlScale

  /**
   * Constructor for creating a MapControlScaleDesign instance.
   *
   * Конструктор для создания экземпляра MapControlScaleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, MapControlScaleEmits, P>,
    ItemConstructor: typeof MapControlScale = MapControlScale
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
   * Renders the inner scale bar track and distance label.
   *
   * Рендерит внутреннюю линейку масштаба и подпись расстояния.
   * @returns scale bar VNode / VNode линейки масштаба
   */
  readonly renderBar = (): VNode => {
    const scale = this.item.scale.value
    const slot = this.initSlot('default', undefined, scale)

    return h(
      'div',
      {
        key: 'bar',
        class: this.classes?.value.bar
      },
      [
        h(
          'span',
          {
            key: 'label',
            class: this.classes?.value.label
          },
          slot ? [slot] : scale.label
        )
      ]
    )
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
        bar: this.naming.getSubClass('bar'),
        label: this.naming.getSubClass('label')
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
      [this.renderBar()]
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
