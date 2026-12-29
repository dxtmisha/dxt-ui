import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartSeriesRange } from './ChartSeriesRange'

import type { ChartSeriesRangePropsBasic } from './props'
import type {
  ChartSeriesRangeClasses,
  ChartSeriesRangeComponents,
  ChartSeriesRangeEmits,
  ChartSeriesRangeExpose,
  ChartSeriesRangeSlots
} from './types'

/**
 * ChartSeriesRangeDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartSeriesRangeDesign.
 */
export class ChartSeriesRangeDesign<
  COMP extends ChartSeriesRangeComponents,
  EXPOSE extends ChartSeriesRangeExpose,
  CLASSES extends ChartSeriesRangeClasses,
  P extends ChartSeriesRangePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartSeriesRangeEmits,
    EXPOSE,
    ChartSeriesRangeSlots,
    CLASSES,
    P
  > {
  /** ChartSeriesRange logic orchestrator / Логический оркестратор ChartSeriesRange */
  protected readonly item: ChartSeriesRange

  /**
   * Constructor for creating a ChartSeriesRangeDesign instance.
   *
   * Конструктор для создания экземпляра ChartSeriesRangeDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartSeriesRangeEmits, P>,
    ItemConstructor: typeof ChartSeriesRange = ChartSeriesRange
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
   * Renders SVG `<defs>` linear gradient when gradient area style is active.
   *
   * Рендерит SVG `<defs>` градиент при включённом градиентном стиле заливки.
   * @returns defs VNode array / массив VNode определений градиента
   */
  readonly renderGradient = (): VNode[] => {
    if (!this.item.isGradient()) {
      return []
    }

    const isDirectionX = this.item.i('context').getDirection() === 'x'

    return [
      h('defs', {}, [
        h(
          'linearGradient',
          {
            id: this.item.gradientId,
            class: this.classes?.value.gradient,
            x1: isDirectionX ? '0%' : '100%',
            y1: '0%',
            x2: '0%',
            y2: isDirectionX ? '100%' : '0%'
          },
          [
            h('stop', { offset: '0%' }),
            h('stop', { offset: '100%' })
          ]
        )
      ])
    ]
  }

  /**
   * Renders the SVG range area polygon and optional upper/lower boundary curves.
   *
   * Рендерит SVG-полосу диапазона и опциональные верхнюю и нижнюю границы.
   * @returns SVG VNode array / массив VNode слоя SVG
   */
  readonly renderSvg = (): VNode[] => {
    const path = this.item.i('path')
    const areaPath = path.areaPath.value

    if (!areaPath || !path.hasViewBox()) {
      return []
    }

    const children: VNode[] = [
      ...this.renderGradient(),
      h('path', {
        class: this.classes?.value.area,
        d: areaPath,
        fill: this.item.isGradient() ? `url(#${this.item.gradientId})` : undefined,
        style: this.item.isGradient() ? { fill: `url(#${this.item.gradientId})` } : undefined
      })
    ]

    if (this.item.isShowBoundaries()) {
      const upperPath = path.upperBoundaryPath.value
      const lowerPath = path.lowerBoundaryPath.value
      const strokeWidth = path.strokeWidth

      if (upperPath) {
        children.push(h('path', {
          'class': this.classes?.value.boundary,
          'd': upperPath,
          'stroke-width': strokeWidth
        }))
      }

      if (lowerPath) {
        children.push(h('path', {
          'class': this.classes?.value.boundary,
          'd': lowerPath,
          'stroke-width': strokeWidth
        }))
      }
    }

    return [
      h(
        'svg',
        {
          'class': this.classes?.value.svg,
          'viewBox': path.viewBox,
          'preserveAspectRatio': 'none',
          'aria-hidden': 'true',
          'focusable': 'false'
        },
        children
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
   * Initializes class names for ChartSeriesRange.
   *
   * Инициализирует имена классов для ChartSeriesRange.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        svg: this.naming.getSubClass('svg'),
        area: this.naming.getSubClass('area'),
        boundary: this.naming.getSubClass('boundary'),
        gradient: this.naming.getSubClass('gradient')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartSeriesRange.
   *
   * Инициализирует стили для ChartSeriesRange.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartSeriesRange element.
   *
   * Рендерит корневой элемент ChartSeriesRange.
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
      [
        ...this.renderSvg()
      ]
    )
  }
}
