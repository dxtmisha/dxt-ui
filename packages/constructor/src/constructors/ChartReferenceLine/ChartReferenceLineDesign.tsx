import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartReferenceLine } from './ChartReferenceLine'

import type { ChartReferenceLinePropsBasic } from './props'
import type {
  ChartReferenceLineClasses,
  ChartReferenceLineComponents,
  ChartReferenceLineEmits,
  ChartReferenceLineExpose,
  ChartReferenceLineSlots
} from './types'

/**
 * ChartReferenceLineDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartReferenceLineDesign.
 */
export class ChartReferenceLineDesign<
  COMP extends ChartReferenceLineComponents,
  EXPOSE extends ChartReferenceLineExpose,
  CLASSES extends ChartReferenceLineClasses,
  P extends ChartReferenceLinePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartReferenceLineEmits,
    EXPOSE,
    ChartReferenceLineSlots,
    CLASSES,
    P
  > {
  /** ChartReferenceLine logic orchestrator / Логический оркестратор ChartReferenceLine */
  protected readonly item: ChartReferenceLine

  /**
   * Constructor for creating a ChartReferenceLineDesign instance.
   *
   * Конструктор для создания экземпляра ChartReferenceLineDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartReferenceLineEmits, P>,
    ItemConstructor: typeof ChartReferenceLine = ChartReferenceLine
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
   * Renders positioned guideline lines and optional angled badge labels.
   *
   * Рендерит позиционированные линии-направляющие и необязательные метки.
   * @returns guideline item VNode array / массив VNode направляющих
   */
  readonly renderItems = (): VNode[] => {
    const items = this.item.i('items').items.value
    const styleY = this.item.stylePositionY

    return items.map(entry => h(
      'div',
      {
        key: entry.key,
        class: this.classes?.value.item,
        style: {
          [styleY]: entry.percentY
        }
      },
      entry.label
        ? [h('div', { class: this.classes?.value.label }, entry.label)]
        : undefined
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
   * Initializes class names for ChartReferenceLine.
   *
   * Инициализирует имена классов для ChartReferenceLine.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item'),
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartReferenceLine.
   *
   * Инициализирует стили для ChartReferenceLine.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartReferenceLine element.
   *
   * Рендерит корневой элемент ChartReferenceLine.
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
