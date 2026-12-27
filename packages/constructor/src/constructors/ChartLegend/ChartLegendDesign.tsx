import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartMath } from '../../classes/Chart/ChartMath'
import { ChartLegend } from './ChartLegend'

import type { ChartLegendPropsBasic } from './props'
import type {
  ChartLegendClasses,
  ChartLegendComponents,
  ChartLegendEmits,
  ChartLegendExpose,
  ChartLegendSlots
} from './types'

/**
 * ChartLegendDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartLegendDesign.
 */
export class ChartLegendDesign<
  COMP extends ChartLegendComponents,
  EXPOSE extends ChartLegendExpose,
  CLASSES extends ChartLegendClasses,
  P extends ChartLegendPropsBasic
> extends DesignConstructorAbstract<
    HTMLUListElement,
    COMP,
    ChartLegendEmits,
    EXPOSE,
    ChartLegendSlots,
    CLASSES,
    P
  > {
  /** ChartLegend logic orchestrator / Логический оркестратор ChartLegend */
  protected readonly item: ChartLegend

  /**
   * Constructor for creating a ChartLegendDesign instance.
   *
   * Конструктор для создания экземпляра ChartLegendDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartLegendEmits, P>,
    ItemConstructor: typeof ChartLegend = ChartLegend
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
   * Renders all legend list items with color swatch and label.
   *
   * Рендерит все элементы списка легенды с цветным маркером и подписью.
   * @returns array of legend item VNodes / массив VNode элементов легенды
   */
  readonly renderItems = (): VNode[] => {
    const entries = this.item.items
    const itemClass = this.classes?.value.item
    const colorClass = this.classes?.value.color
    const labelClass = this.classes?.value.label
    const usedKeys = new Set<string>()

    return entries.map((entry, index) => {
      const content: VNode[] = []

      if (this.slots?.item) {
        this.initSlot('item', content, { item: entry, index })
      } else {
        content.push(
          h('span', { 'class': colorClass, 'aria-hidden': 'true' }),
          h('span', { class: labelClass }, entry.label)
        )
      }

      return h(
        'li',
        {
          key: ChartMath.getUniqueKey(entry.name || `${entry.label}-${index}`, usedKeys),
          class: this.item.getPaletteClasses(entry.palette),
          role: 'listitem'
        },
        [
          h(
            'button',
            {
              type: 'button',
              class: [
                itemClass,
                entry.variant && itemClass ? `${itemClass}--variant--${entry.variant}` : undefined
              ],
              onClick: () => this.item.onSelect(entry)
            },
            content
          )
        ]
      )
    })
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
   * Initializes class names for ChartLegend.
   *
   * Инициализирует имена классов для ChartLegend.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item'),
        color: this.naming.getSubClass('color'),
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartLegend.
   *
   * Инициализирует стили для ChartLegend.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartLegend list element.
   *
   * Рендерит корневой элемент списка ChartLegend.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
    return h(
      'ul',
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
