import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartSeriesLollipop } from './ChartSeriesLollipop'

import type { ChartSeriesLollipopPropsBasic } from './props'
import type {
  ChartSeriesLollipopClasses,
  ChartSeriesLollipopComponents,
  ChartSeriesLollipopEmits,
  ChartSeriesLollipopExpose,
  ChartSeriesLollipopSlots
} from './types'

/**
 * ChartSeriesLollipopDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartSeriesLollipopDesign.
 */
export class ChartSeriesLollipopDesign<
  COMP extends ChartSeriesLollipopComponents,
  EXPOSE extends ChartSeriesLollipopExpose,
  CLASSES extends ChartSeriesLollipopClasses,
  P extends ChartSeriesLollipopPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartSeriesLollipopEmits,
    EXPOSE,
    ChartSeriesLollipopSlots,
    CLASSES,
    P
  > {
  /** ChartSeriesLollipop logic orchestrator / Логический оркестратор ChartSeriesLollipop */
  protected readonly item: ChartSeriesLollipop

  /**
   * Constructor for creating a ChartSeriesLollipopDesign instance.
   *
   * Конструктор для создания экземпляра ChartSeriesLollipopDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartSeriesLollipopEmits, P>,
    ItemConstructor: typeof ChartSeriesLollipop = ChartSeriesLollipop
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
   * Renders SVG stem lines connecting baselines (or range starts) to endpoints.
   *
   * Рендерит SVG-линии ножек, соединяющие базовую линию (или начало диапазона) с точками.
   * @returns SVG VNode array / массив VNode слоя SVG
   */
  readonly renderStems = (): VNode[] => {
    const itemsHelper = this.item.i('items')
    const list = itemsHelper.items.value

    const stemItems = list.filter(entry => entry.hasStem)

    if (stemItems.length === 0 || !itemsHelper.hasViewBox()) {
      return []
    }

    const stemClass = this.classes?.value.stem
    const stemWidth = itemsHelper.stemWidth

    return [
      h(
        'svg',
        {
          'class': this.classes?.value.svg,
          'viewBox': itemsHelper.viewBox,
          'preserveAspectRatio': 'none',
          'aria-hidden': 'true',
          'focusable': 'false'
        },
        stemItems.map(entry => h('line', {
          'key': `stem-${entry.key}`,
          'class': [
            stemClass
              ? {
                  [stemClass]: true,
                  [`${stemClass}--focus`]: entry.isFocus
                }
              : undefined,
            this.item.getPaletteClasses(entry.palette)
          ],
          'x1': entry.x1,
          'y1': entry.y1,
          'x2': entry.x2,
          'y2': entry.y2,
          'stroke-width': stemWidth
        }))
      )
    ]
  }

  /**
   * Renders circular endpoint markers (1 per item for lollipop, 2 per item for dumbbell).
   *
   * Рендерит круглые маркеры на концах ножек (1 для lollipop, 2 для dumbbell).
   * @returns points layer VNode array / массив VNode слоя точек
   */
  readonly renderPoints = (): VNode[] => {
    const list = this.item.i('items').items.value

    if (list.length === 0) {
      return []
    }

    const styleX = this.item.styleX
    const styleY = this.item.styleY
    const styleSize = this.item.styleSize
    const pointClass = this.classes?.value.point
    const markerClass = this.classes?.value.marker
    const nodes: VNode[] = []

    for (const entry of list) {
      const paletteClasses = this.item.getPaletteClasses(entry.palette)

      if (entry.isDumbbell) {
        nodes.push(h(
          'span',
          {
            key: `start-${entry.key}`,
            class: [
              pointClass
                ? {
                    [pointClass]: true,
                    [`${pointClass}--start`]: true,
                    [`${pointClass}--focus`]: entry.isFocus
                  }
                : undefined,
              paletteClasses
            ],
            style: {
              [styleX]: entry.percentStartX,
              [styleY]: entry.percentStartY,
              [styleSize]: entry.sizePx
            }
          },
          [
            h('svg', { class: markerClass, viewBox: '0 0 24 24', focusable: 'false' }, [
              h('circle', { class: markerClass ? `${markerClass}--backdrop` : undefined, cx: 12, cy: 12, r: 9 }),
              h('circle', { cx: 12, cy: 12, r: 9 })
            ])
          ]
        ))
      }

      nodes.push(h(
        'span',
        {
          key: `end-${entry.key}`,
          class: [
            pointClass
              ? {
                  [pointClass]: true,
                  [`${pointClass}--focus`]: entry.isFocus
                }
              : undefined,
            paletteClasses
          ],
          style: {
            [styleX]: entry.percentX,
            [styleY]: entry.percentY,
            [styleSize]: entry.sizePx
          }
        },
        [
          h('svg', { class: markerClass, viewBox: '0 0 24 24', focusable: 'false' }, [
            h('circle', { class: markerClass ? `${markerClass}--backdrop` : undefined, cx: 12, cy: 12, r: 9 }),
            h('circle', { cx: 12, cy: 12, r: 9 })
          ])
        ]
      ))
    }

    return [
      h('div', { 'class': this.classes?.value.points, 'aria-hidden': 'true' }, nodes)
    ]
  }

  /**
   * Renders positioned value labels near lollipop endpoints.
   *
   * Рендерит позиционированные подписи значений рядом с точками lollipop.
   * @returns labels layer VNode array / массив VNode слоя подписей
   */
  readonly renderLabels = (): VNode[] => {
    const labels = this.item.i('labels').itemsList.value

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
              labelClass
                ? {
                    [labelClass]: true,
                    [`${labelClass}--negative`]: entry.isNegative
                  }
                : undefined,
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
   * Initializes class names for ChartSeriesLollipop.
   *
   * Инициализирует имена классов для ChartSeriesLollipop.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        svg: this.naming.getSubClass('svg'),
        stem: this.naming.getSubClass('stem'),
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
   * Initializes styles for ChartSeriesLollipop.
   *
   * Инициализирует стили для ChartSeriesLollipop.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartSeriesLollipop element.
   *
   * Рендерит корневой элемент ChartSeriesLollipop.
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
        ...this.renderStems(),
        ...this.renderPoints(),
        ...this.renderLabels()
      ]
    )
  }
}
