import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartSeriesScatter } from './ChartSeriesScatter'

import type { ChartSeriesScatterPropsBasic } from './props'
import type {
  ChartSeriesScatterClasses,
  ChartSeriesScatterComponents,
  ChartSeriesScatterEmits,
  ChartSeriesScatterExpose,
  ChartSeriesScatterSlots
} from './types'

/**
 * ChartSeriesScatterDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartSeriesScatterDesign.
 */
export class ChartSeriesScatterDesign<
  COMP extends ChartSeriesScatterComponents,
  EXPOSE extends ChartSeriesScatterExpose,
  CLASSES extends ChartSeriesScatterClasses,
  P extends ChartSeriesScatterPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartSeriesScatterEmits,
    EXPOSE,
    ChartSeriesScatterSlots,
    CLASSES,
    P
  > {
  /** ChartSeriesScatter logic orchestrator / Логический оркестратор ChartSeriesScatter */
  protected readonly item: ChartSeriesScatter

  /**
   * Constructor for creating a ChartSeriesScatterDesign instance.
   *
   * Конструктор для создания экземпляра ChartSeriesScatterDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartSeriesScatterEmits, P>,
    ItemConstructor: typeof ChartSeriesScatter = ChartSeriesScatter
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
   * Renders the vector shape element matching the active scatter marker shape.
   *
   * Рендерит векторную фигуру, соответствующую выбранной форме маркера.
   * @returns SVG shape VNode / VNode векторной фигуры
   */
  readonly renderMarkerShape = (): VNode => {
    switch (this.item.getShape()) {
      case 'square':
        return h('rect', {
          x: 3,
          y: 3,
          width: 18,
          height: 18,
          rx: 3
        })
      case 'diamond':
        return h('polygon', {
          points: '12,2 22,12 12,22 2,12'
        })
      case 'triangle':
        return h('polygon', {
          points: '12,2 22,20 2,20'
        })
      case 'circle':
      default:
        return h('circle', {
          cx: 12,
          cy: 12,
          r: 9
        })
    }
  }

  /**
   * Renders the optional OLS linear regression trend line overlay.
   *
   * Рендерит опциональную линию линейного тренда (МНК).
   * @returns trend line SVG VNode array / массив VNode линии тренда
   */
  readonly renderTrendLine = (): VNode[] => {
    const trend = this.item.i('points').trendLine.value

    if (!trend) {
      return []
    }

    return [
      h(
        'svg',
        {
          'class': this.classes?.value.trendSvg,
          'aria-hidden': 'true',
          'focusable': 'false'
        },
        [
          h('line', {
            class: this.classes?.value.trendLine,
            x1: trend.x1,
            y1: trend.y1,
            x2: trend.x2,
            y2: trend.y2
          })
        ]
      )
    ]
  }

  /**
   * Renders positioned scatter or bubble point markers.
   *
   * Рендерит позиционированные маркеры точечного или пузырькового графика.
   * @returns points layer VNode array / массив VNode слоя точек
   */
  readonly renderPoints = (): VNode[] => {
    const items = this.item.i('points').items.value

    if (items.length === 0) {
      return []
    }

    const styleX = this.item.styleX
    const styleY = this.item.styleY
    const styleSize = this.item.styleSize
    const pointClass = this.classes?.value.point
    const markerClass = this.classes?.value.marker
    const focusClass = this.naming.getStatusClass('focus')

    return [
      h(
        'div',
        {
          'class': this.classes?.value.points,
          'aria-hidden': 'true'
        },
        items.map(point => h(
          'span',
          {
            key: point.key,
            class: [
              pointClass,
              point.isFocus ? focusClass : undefined,
              this.item.getPaletteClasses(point.palette)
            ],
            style: {
              [styleX]: point.percentX,
              [styleY]: point.percentY,
              [styleSize]: point.sizePx
            }
          },
          [
            h(
              'svg',
              {
                class: markerClass,
                viewBox: '0 0 24 24',
                focusable: 'false'
              },
              [this.renderMarkerShape()]
            )
          ]
        ))
      )
    ]
  }

  /**
   * Renders positioned value labels above scatter points.
   *
   * Рендерит позиционированные подписи значений над точками графика.
   * @returns labels layer VNode array / массив VNode слоя подписей
   */
  readonly renderLabels = (): VNode[] => {
    const labels = this.item.i('labels').items.value

    if (labels.length === 0) {
      return []
    }

    const styleX = this.item.styleX
    const styleY = this.item.styleY
    const styleSize = this.item.styleSize
    const labelClass = this.classes?.value.label

    return [
      h(
        'div',
        { class: this.classes?.value.labels },
        labels.map(entry => h(
          'span',
          {
            'key': entry.key,
            'class': [
              labelClass,
              this.item.getPaletteClasses(entry.palette)
            ],
            'data-priority': entry.priority ? 'true' : undefined,
            'style': {
              [styleX]: entry.percentX,
              [styleY]: entry.percentY,
              [styleSize]: entry.sizePx
            }
          },
          entry.label
        ))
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
   * Initializes class names for ChartSeriesScatter.
   *
   * Инициализирует имена классов для ChartSeriesScatter.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        trendSvg: this.naming.getSubClass('trendSvg'),
        trendLine: this.naming.getSubClass('trendLine'),
        points: this.naming.getSubClass('points'),
        point: this.naming.getSubClass('point'),
        marker: this.naming.getSubClass('marker'),
        labels: this.naming.getSubClass('labels'),
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartSeriesScatter.
   *
   * Инициализирует стили для ChartSeriesScatter.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartSeriesScatter element.
   *
   * Рендерит корневой элемент ChartSeriesScatter.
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
        ...this.renderTrendLine(),
        ...this.renderPoints(),
        ...this.renderLabels()
      ]
    )
  }
}
