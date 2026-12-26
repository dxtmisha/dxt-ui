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
    const hasPoints = this.item.i('path').hasPoints.value
    const isDirectionX = this.item.i('context').getDirection() === 'x'
    const paletteGradient = this.props.paletteGradient

    const stopStartClass = isDirectionX
      ? this.classes?.value.gradientStopStart
      : this.classes?.value.gradientStopEnd
    const stopEndClass = isDirectionX
      ? this.classes?.value.gradientStopEnd
      : this.classes?.value.gradientStopStart

    const definitions: VNode[] = [
      h(
        'linearGradient',
        {
          id: gradient.areaGradientId,
          class: {
            [this.classes?.value.gradient ?? '']: true,
            [this.naming.getSubClass('gradient', 'empty')]: !hasPoints
          },
          gradientTransform: gradient.gradientTransform.value
        },
        [
          h('stop', { class: stopStartClass, offset: '0%' }),
          h('stop', { class: stopEndClass, offset: '100%' })
        ]
      )
    ]

    if (hasPoints && gradient.hasPaletteGradient.value && paletteGradient) {
      definitions.push(
        h(
          'linearGradient',
          {
            id: gradient.lineGradientId,
            class: {
              [this.classes?.value.gradient ?? '']: true,
              [this.naming.getSubClass('gradient', 'palette')]: true
            },
            gradientTransform: gradient.gradientTransform.value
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

    return [h('defs', {}, definitions)]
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
    const hasPoints = pathController.hasPoints.value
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

      content.push(
        h('path', {
          'class': this.classes?.value.path,
          'd': pathController.linePath.value,
          'fill': 'none',
          'stroke': gradient.hasPaletteGradient.value
            ? `url(#${gradient.lineGradientId})`
            : undefined,
          'stroke-width': pathController.strokeWidth.value
        })
      )
    } else {
      content.push(
        h('rect', {
          class: [this.classes?.value.empty, this.classes?.value.emptyBase]
        }),
        h('rect', {
          class: [this.classes?.value.empty, this.classes?.value.emptyFade],
          fill: `url(#${gradient.areaGradientId})`
        })
      )
    }

    return [
      h(
        'svg',
        {
          class: this.classes?.value.svg,
          viewBox: pathController.viewBox.value,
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
    const strokeWidth = pointsController.strokeWidth.value
    const baseRadius = pointsController.radius.value
    const focusRadius = pointsController.focusRadius.value

    return [
      h(
        'svg',
        {
          class: this.classes?.value.pointsSvg,
          viewBox: this.item.i('path').viewBox.value,
          preserveAspectRatio: 'none'
        },
        [
          h(
            'g',
            { class: this.classes?.value.points },
            items.map(point => h('circle', {
              'key': point.key,
              'class': pointClass
                ? {
                    [pointClass]: true,
                    [`${pointClass}--focus`]: point.isFocus
                  }
                : undefined,
              'cx': point.cx,
              'cy': point.cy,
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
            'class': this.classes?.value.label,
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
        emptyBase: this.naming.getSubClass('emptyBase'),
        emptyFade: this.naming.getSubClass('emptyFade'),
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
