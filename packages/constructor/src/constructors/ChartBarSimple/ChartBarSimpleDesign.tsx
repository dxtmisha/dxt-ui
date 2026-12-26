import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartBarSimple } from './ChartBarSimple'

import type { ChartBarSimplePropsBasic } from './props'
import type {
  ChartBarSimpleClasses,
  ChartBarSimpleComponents,
  ChartBarSimpleEmits,
  ChartBarSimpleExpose,
  ChartBarSimpleSlots
} from './types'

/**
 * ChartBarSimpleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartBarSimpleDesign.
 */
export class ChartBarSimpleDesign<
  COMP extends ChartBarSimpleComponents,
  EXPOSE extends ChartBarSimpleExpose,
  CLASSES extends ChartBarSimpleClasses,
  P extends ChartBarSimplePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartBarSimpleEmits,
    EXPOSE,
    ChartBarSimpleSlots,
    CLASSES,
    P
  > {
  /** ChartBarSimple logic orchestrator / Логический оркестратор ChartBarSimple */
  protected readonly item: ChartBarSimple

  /**
   * Constructor for creating a ChartBarSimpleDesign instance.
   *
   * Конструктор для создания экземпляра ChartBarSimpleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartBarSimpleEmits, P>,
    ItemConstructor: typeof ChartBarSimple = ChartBarSimple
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
   * Renders proportional bar items with value and category labels.
   *
   * Рендерит пропорциональные столбцы с подписями значений и категорий.
   * @returns bar item VNode array / массив VNode элементов столбцов
   */
  readonly renderItems = (): VNode[] => {
    const entries = this.item.i('data').items.value
    const styleHeight = this.item.styleHeight
    const itemClass = this.classes?.value.item
    const labelValueClass = this.classes?.value.labelValue
    const barClass = this.classes?.value.bar
    const labelClass = this.classes?.value.label

    return entries.map(entry => h(
      'div',
      {
        key: entry.key,
        class: [
          itemClass,
          this.item.getPaletteClasses(entry.palette)
        ],
        style: {
          [styleHeight]: entry.percent
        }
      },
      [
        h('div', { class: labelValueClass }, [h('span', {}, entry.labelValueFormatted)]),
        h('div', { 'class': barClass, 'aria-hidden': 'true' }),
        h('div', { class: labelClass }, [h('span', {}, entry.label ?? '')])
      ]
    ))
  }

  /**
   * Initializes exposed properties.
   *
   * Инициализирует экспортируемые свойства.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * Initializes class names for ChartBarSimple.
   *
   * Инициализирует имена классов для ChartBarSimple.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item'),
        labelValue: this.naming.getSubClass('labelValue'),
        bar: this.naming.getSubClass('bar'),
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartBarSimple.
   *
   * Инициализирует стили для ChartBarSimple.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartBarSimple element.
   *
   * Рендерит корневой элемент ChartBarSimple.
   * @returns root VNode / корневой VNode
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
      this.renderItems()
    )
  }
}
