import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartGrid } from './ChartGrid'

import type { ChartGridPropsBasic } from './props'
import type {
  ChartGridClasses,
  ChartGridComponents,
  ChartGridEmits,
  ChartGridExpose,
  ChartGridSlots
} from './types'

/**
 * ChartGridDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartGridDesign.
 */
export class ChartGridDesign<
  COMP extends ChartGridComponents,
  EXPOSE extends ChartGridExpose,
  CLASSES extends ChartGridClasses,
  P extends ChartGridPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartGridEmits,
    EXPOSE,
    ChartGridSlots,
    CLASSES,
    P
  > {
  /** ChartGrid logic orchestrator / Логический оркестратор ChartGrid */
  protected readonly item: ChartGrid

  /**
   * Constructor for creating a ChartGridDesign instance.
   *
   * Конструктор для создания экземпляра ChartGridDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartGridEmits, P>,
    ItemConstructor: typeof ChartGrid = ChartGrid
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
   * Renders the SVG element containing grid lines.
   *
   * Рендерит SVG-элемент с линиями сетки.
   * @returns SVG virtual nodes array / массив виртуальных узлов SVG
   */
  readonly renderSvg = (): VNode[] => {
    const linesController = this.item.i('lines')
    const lineItems = linesController.allLines.value
    const strokeWidth = linesController.strokeWidth.value
    const lineClass = this.classes?.value.line

    return [
      h(
        'svg',
        {
          class: this.classes?.value.svg,
          viewBox: linesController.viewBox.value,
          preserveAspectRatio: 'none'
        },
        lineItems.map(line => h('line', {
          'key': line.key,
          'class': lineClass,
          'stroke-linecap': 'round',
          'stroke-width': strokeWidth,
          'x1': line.x1,
          'x2': line.x2,
          'y1': line.y1,
          'y2': line.y2
        }))
      )
    ]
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
   * Initializes class names for ChartGrid.
   *
   * Инициализирует имена классов для ChartGrid.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        svg: this.naming.getSubClass('svg'),
        line: this.naming.getSubClass('line')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartGrid.
   *
   * Инициализирует стили для ChartGrid.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartGrid element.
   *
   * Рендерит корневой элемент ChartGrid.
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
      this.renderSvg()
    )
  }
}
