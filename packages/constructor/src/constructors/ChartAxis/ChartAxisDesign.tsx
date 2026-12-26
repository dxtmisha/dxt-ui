import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartAxis } from './ChartAxis'

import type { ChartAxisDisplayItem } from './basicTypes'
import type { ChartAxisPropsBasic } from './props'
import type {
  ChartAxisClasses,
  ChartAxisComponents,
  ChartAxisEmits,
  ChartAxisExpose,
  ChartAxisSlots
} from './types'

/**
 * ChartAxisDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartAxisDesign.
 */
export class ChartAxisDesign<
  COMP extends ChartAxisComponents,
  EXPOSE extends ChartAxisExpose,
  CLASSES extends ChartAxisClasses,
  P extends ChartAxisPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartAxisEmits,
    EXPOSE,
    ChartAxisSlots,
    CLASSES,
    P
  > {
  /** ChartAxis logic orchestrator / Логический оркестратор ChartAxis */
  protected readonly item: ChartAxis

  /**
   * Constructor for creating a ChartAxisDesign instance.
   *
   * Конструктор для создания экземпляра ChartAxisDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartAxisEmits, P>,
    ItemConstructor: typeof ChartAxis = ChartAxis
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
   * Renders the inner text elements for either the measurement or visible label container.
   *
   * Рендерит внутренние текстовые элементы для измерительного или видимого контейнера подписи.
   * @param entry formatted axis display item / отформатированный элемент оси
   * @returns array of text VNodes / массив текстовых VNode
   */
  readonly renderItemContent = (entry: ChartAxisDisplayItem): VNode[] => {
    const nodes: VNode[] = [
      h('div', { class: this.classes?.value.label }, entry.label),
      h('div', { class: this.classes?.value.labelShort }, entry.labelShort)
    ]

    if (entry.labelSecondary) {
      nodes.push(
        h('div', { class: this.classes?.value.secondary }, entry.labelSecondary)
      )
    }

    return nodes
  }

  /**
   * Renders all axis tick items with dual measurement and positioned visible containers.
   *
   * Рендерит все элементы делений оси с двойным контейнером (измерительный и позиционированный видимый).
   * @returns array of axis item VNodes / массив VNode элементов оси
   */
  readonly renderItems = (): VNode[] => {
    const entries = this.item.i('items').items.value
    const positionStyleName = this.item.positionStyleName

    return entries.map(entry => h(
      'div',
      {
        key: entry.key,
        class: this.classes?.value.item,
        style: {
          [positionStyleName]: entry.position
        }
      },
      [
        h('div', { class: this.classes?.value.measure }, this.renderItemContent(entry)),
        h(
          'div',
          {
            'class': this.classes?.value.value,
            'data-chart-label': 'true',
            'data-chart-label-priority': entry.priority ? 'true' : undefined
          },
          this.renderItemContent(entry)
        )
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
   * Initializes class names for ChartAxis.
   *
   * Инициализирует имена классов для ChartAxis.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item'),
        measure: this.naming.getSubClass('measure'),
        value: this.naming.getSubClass('value'),
        label: this.naming.getSubClass('label'),
        labelShort: this.naming.getSubClass('labelShort'),
        secondary: this.naming.getSubClass('secondary')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartAxis.
   *
   * Инициализирует стили для ChartAxis.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartAxis element.
   *
   * Рендерит корневой элемент ChartAxis.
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
