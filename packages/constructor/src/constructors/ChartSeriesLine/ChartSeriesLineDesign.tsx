import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartSeriesLine } from './ChartSeriesLine'

import type { ChartSeriesLinePropsBasic } from './props'
import type {
  ChartSeriesLineClasses,
  ChartSeriesLineComponents,
  ChartSeriesLineEmits,
  ChartSeriesLineExpose,
  ChartSeriesLineSlots
} from './types'

/**
 * ChartSeriesLineDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartSeriesLineDesign.
 */
export class ChartSeriesLineDesign<
  COMP extends ChartSeriesLineComponents,
  EXPOSE extends ChartSeriesLineExpose,
  CLASSES extends ChartSeriesLineClasses,
  P extends ChartSeriesLinePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartSeriesLineEmits,
    EXPOSE,
    ChartSeriesLineSlots,
    CLASSES,
    P
  > {
  /** ChartSeriesLine logic orchestrator / Логический оркестратор ChartSeriesLine */
  protected readonly item: ChartSeriesLine

  /**
   * Constructor for creating a ChartSeriesLineDesign instance.
   *
   * Конструктор для создания экземпляра ChartSeriesLineDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartSeriesLineEmits, P>,
    ItemConstructor: typeof ChartSeriesLine = ChartSeriesLine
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
   * Renders SVG gradient definitions for area fill and stroke gradient.
   *
   * Рендерит SVG-определения градиентов для заливки области и обводки линии.
   * @returns defs virtual nodes / виртуальные узлы defs
   */
  readonly renderDefs = (): VNode[] => {
    const gradient = this.item.i('gradient')
    const pathController = this.item.i('path')
    const hasPoints = pathController.hasPoints()
    const isDirectionX = this.item.i('context').getDirection() === 'x'
    const paletteGradient = this.props.paletteGradient

    const stopStartClass = isDirectionX
      ? this.classes?.value.gradientStopStart
      : this.classes?.value.gradientStopEnd
    const stopEndClass = isDirectionX
      ? this.classes?.value.gradientStopEnd
      : this.classes?.value.gradientStopStart

    const gradientClass = this.classes?.value.gradient
    const definitions: VNode[] = []

    if (hasPoints && pathController.hasArea()) {
      definitions.push(
        h(
          'linearGradient',
          {
            id: gradient.areaGradientId,
            class: gradientClass,
            gradientTransform: gradient.gradientTransform
          },
          [
            h('stop', { class: stopStartClass, offset: '0%' }),
            h('stop', { class: stopEndClass, offset: '100%' })
          ]
        )
      )
    }

    if (hasPoints && this.props.showLine !== false && gradient.hasPaletteGradient() && paletteGradient) {
      definitions.push(
        h(
          'linearGradient',
          {
            id: gradient.lineGradientId,
            class: gradientClass
              ? {
                  [gradientClass]: true,
                  [`${gradientClass}--palette`]: true
                }
              : undefined,
            gradientTransform: gradient.gradientTransform
          },
          [
            h('stop', {
              class: [stopStartClass, this.item.getPaletteClasses(paletteGradient[0])],
              offset: '0%'
            }),
            h('stop', {
              class: [stopEndClass, this.item.getPaletteClasses(paletteGradient[1])],
              offset: '100%'
            })
          ]
        )
      )
    }

    return definitions.length > 0 ? [h('defs', {}, definitions)] : []
  }

  /**
   * Renders the primary SVG layer containing area fill and line path or empty placeholder.
   *
   * Рендерит основной SVG-слой с заливкой области и линией либо заглушкой пустых данных.
   * @returns SVG VNode array / массив SVG VNode
   */
  readonly renderDataSvg = (): VNode[] => {
    const pathController = this.item.i('path')
    const gradient = this.item.i('gradient')
    const hasPoints = pathController.hasPoints()
    const content: VNode[] = [...this.renderDefs()]

    if (hasPoints) {
      const areaPath = pathController.areaPath.value

      if (areaPath) {
        content.push(
          h('path', {
            'class': this.classes?.value.area,
            'd': areaPath,
            'fill': `url(#${gradient.areaGradientId})`,
            'stroke': 'transparent',
            'stroke-width': 0
          })
        )
      }

      if (this.props.showLine !== false) {
        content.push(
          h('path', {
            'class': this.classes?.value.path,
            'd': pathController.linePath.value,
            'fill': 'none',
            'stroke': gradient.hasPaletteGradient()
              ? `url(#${gradient.lineGradientId})`
              : undefined,
            'style': gradient.hasPaletteGradient()
              ? { stroke: `url(#${gradient.lineGradientId})` }
              : undefined,
            'stroke-width': pathController.strokeWidth
          })
        )
      }
    } else {
      const context = this.item.i('context')

      if (context.hasContext()) {
        return []
      }

      const isDirectionX = context.getDirection() === 'x'

      return [
        h(
          'svg',
          {
            class: this.classes?.value.svg,
            preserveAspectRatio: 'none'
          },
          [
            h('line', isDirectionX
              ? {
                  class: this.classes?.value.empty,
                  x1: '8%',
                  y1: '50%',
                  x2: '92%',
                  y2: '50%'
                }
              : {
                  class: this.classes?.value.empty,
                  x1: '50%',
                  y1: '8%',
                  x2: '50%',
                  y2: '92%'
                })
          ]
        )
      ]
    }

    return [
      h(
        'svg',
        {
          class: this.classes?.value.svg,
          viewBox: pathController.hasViewBox() ? pathController.viewBox : undefined,
          preserveAspectRatio: 'none'
        },
        content
      )
    ]
  }

  /**
   * Renders point circles on a dedicated SVG overlay layer.
   *
   * Рендерит точки на отдельном верхнем SVG-слое.
   * @returns points SVG VNode array / массив VNode слоя точек
   */
  readonly renderPoints = (): VNode[] => {
    const pointsController = this.item.i('points')
    const items = pointsController.items.value.filter(point => point.isVisible)

    if (items.length === 0) {
      return []
    }

    const pointClass = this.classes?.value.point
    const styleX = this.item.stylePointX
    const styleY = this.item.stylePointY
    const strokeWidth = pointsController.strokeWidth
    const baseRadius = pointsController.radius
    const focusRadius = pointsController.focusRadius

    return [
      h(
        'svg',
        {
          class: this.classes?.value.pointsSvg
        },
        [
          h(
            'g',
            { class: this.classes?.value.points },
            items.map(point => h('circle', {
              'key': point.key,
              'class': [
                pointClass
                  ? {
                      [pointClass]: true,
                      [`${pointClass}--focus`]: point.isFocus
                    }
                  : undefined,
                this.item.getPaletteClasses(point.palette)
              ],
              'cx': point.percentX,
              'cy': point.percentY,
              'r': point.isFocus ? focusRadius : baseRadius,
              'stroke-width': strokeWidth,
              'style': {
                [styleX]: point.percentX,
                [styleY]: point.percentY
              }
            }))
          )
        ]
      )
    ]
  }

  /**
   * Renders HTML value labels positioned over visible data points.
   *
   * Рендерит HTML-подписи значений над видимыми точками данных.
   * @returns labels VNode array / массив VNode подписей
   */
  readonly renderLabels = (): VNode[] => {
    const items = this.item.i('labels').items.value.filter(label => label.isVisible)

    if (items.length === 0) {
      return []
    }

    const styleX = this.item.stylePointX
    const styleY = this.item.stylePointY

    return [
      h(
        'div',
        { class: this.classes?.value.labels },
        items.map(label => h(
          'span',
          {
            'key': label.key,
            'class': [
              this.classes?.value.label,
              this.item.getPaletteClasses(label.palette)
            ],
            'data-chart-label': 'true',
            'data-chart-label-priority': label.priority ? 'true' : undefined,
            'style': {
              [styleX]: label.percentX,
              [styleY]: label.percentY
            }
          },
          label.label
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
   * Initializes class names for ChartSeriesLine.
   *
   * Инициализирует имена классов для ChartSeriesLine.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        svg: this.naming.getSubClass('svg'),
        gradient: this.naming.getSubClass('gradient'),
        gradientStopStart: this.naming.getSubClass('gradientStopStart'),
        gradientStopEnd: this.naming.getSubClass('gradientStopEnd'),
        area: this.naming.getSubClass('area'),
        path: this.naming.getSubClass('path'),
        empty: this.naming.getSubClass('empty'),
        pointsSvg: this.naming.getSubClass('pointsSvg'),
        points: this.naming.getSubClass('points'),
        point: this.naming.getSubClass('point'),
        labels: this.naming.getSubClass('labels'),
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartSeriesLine.
   *
   * Инициализирует стили для ChartSeriesLine.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartSeriesLine element.
   *
   * Рендерит корневой элемент ChartSeriesLine.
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
        ...this.renderDataSvg(),
        ...this.renderLabels(),
        ...this.renderPoints()
      ]
    )
  }
}
