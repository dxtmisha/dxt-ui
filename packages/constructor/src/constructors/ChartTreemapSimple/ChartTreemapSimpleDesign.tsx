import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartTreemapSimple } from './ChartTreemapSimple'

import type { ChartTreemapSimplePropsBasic } from './props'
import type {
  ChartTreemapSimpleClasses,
  ChartTreemapSimpleComponents,
  ChartTreemapSimpleEmits,
  ChartTreemapSimpleExpose,
  ChartTreemapSimpleSlots
} from './types'

/**
 * ChartTreemapSimpleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartTreemapSimpleDesign.
 */
export class ChartTreemapSimpleDesign<
  COMP extends ChartTreemapSimpleComponents,
  EXPOSE extends ChartTreemapSimpleExpose,
  CLASSES extends ChartTreemapSimpleClasses,
  P extends ChartTreemapSimplePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartTreemapSimpleEmits,
    EXPOSE,
    ChartTreemapSimpleSlots,
    CLASSES,
    P
  > {
  /** ChartTreemapSimple logic orchestrator / Логический оркестратор ChartTreemapSimple */
  protected readonly item: ChartTreemapSimple

  /**
   * Constructor for creating a ChartTreemapSimpleDesign instance.
   *
   * Конструктор для создания экземпляра ChartTreemapSimpleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartTreemapSimpleEmits, P>,
    ItemConstructor: typeof ChartTreemapSimple = ChartTreemapSimple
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
   * Renders the unified empty state grid silhouette and pill badge (or custom `#empty` slot).
   *
   * Рендерит единое пустое состояние с силуэтом сетки и подписью (или слот `#empty`).
   * @returns empty state VNode array / массив VNode пустого состояния
   */
  readonly renderEmpty = (): VNode[] => {
    const content: VNode[] = []

    if (this.slots?.empty) {
      this.initSlot('empty', content, {})

      return [
        h('div', { class: this.classes?.value.empty }, content)
      ]
    }

    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonNoneClass = this.item.getSkeletonNoneClass()

    return [
      h(
        'div',
        { class: this.classes?.value.empty, role: 'status' },
        [
          h('div', {
            'class': [
              this.classes?.value.emptyGrid,
              skeletonBackgroundClass
            ],
            'aria-hidden': 'true'
          }),
          h(
            'div',
            {
              class: [
                this.classes?.value.emptyLabel,
                skeletonNoneClass
              ]
            },
            this.item.emptyText
          )
        ]
      )
    ]
  }

  /**
   * Renders the squarified treemap canvas with proportional interactive tiles.
   *
   * Рендерит область treemap с пропорциональными интерактивными прямоугольниками.
   * @returns canvas VNode array / массив VNode области плиток
   */
  readonly renderCanvas = (): VNode[] => {
    const tiles = this.item.i('data').tiles.value
    const activeIndex = this.item.activeIndex
    const isInteractive = this.item.isInteractive()
    const showValue = this.props.showValue !== false
    const showPercent = this.props.showPercent !== false
    const tileClass = this.classes?.value.tile
    const labelClass = this.classes?.value.tileLabel
    const valueClass = this.classes?.value.tileValue
    const styleX = this.item.styleX
    const styleY = this.item.styleY
    const styleWidth = this.item.styleWidth
    const styleHeight = this.item.styleHeight
    const styleOpacity = this.item.styleOpacity
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonNoneClass = this.item.getSkeletonNoneClass()

    return [
      h(
        'div',
        { class: this.classes?.value.canvas },
        tiles.map((tile) => {
          const isActive = activeIndex === tile.index
          const isMuted = activeIndex !== undefined && !isActive
          const content: VNode[] = []

          if (this.slots?.tile) {
            this.initSlot('tile', content, { tile, isActive })
          } else if (!tile.isMinimalTile) {
            content.push(
              h('span', { class: [labelClass, skeletonNoneClass] }, tile.label)
            )

            if (!tile.isCompactTile && (showValue || showPercent)) {
              const valueParts: string[] = []

              if (showValue) {
                valueParts.push(tile.formattedValue)
              }

              if (showPercent) {
                valueParts.push(showValue ? `(${tile.percentLabel})` : tile.percentLabel)
              }

              content.push(
                h('span', { class: [valueClass, skeletonNoneClass] }, valueParts.join(' '))
              )
            }
          }

          return h(
            isInteractive ? 'button' : 'div',
            {
              'key': tile.key,
              'type': isInteractive ? 'button' : undefined,
              'class': [
                tileClass
                  ? {
                      [tileClass]: true,
                      [`${tileClass}--active`]: isActive,
                      [`${tileClass}--muted`]: isMuted,
                      [`${tileClass}--compact`]: tile.isCompactTile
                    }
                  : undefined,
                this.item.getPaletteClasses(tile.palette),
                skeletonBackgroundClass
              ],
              'style': {
                [styleX]: tile.xPercent,
                [styleY]: tile.yPercent,
                [styleWidth]: tile.widthPercent,
                [styleHeight]: tile.heightPercent,
                ...(tile.opacityFallback ? { [styleOpacity]: tile.opacityFallback } : {})
              },
              'aria-label': `${tile.label}: ${tile.formattedValue} (${tile.percentLabel})`,
              'aria-pressed': isInteractive ? String(isActive) : undefined,
              'onMouseenter': isInteractive ? () => this.item.onTileEnter(tile.index) : undefined,
              'onMouseleave': isInteractive ? () => this.item.onTileLeave() : undefined,
              'onFocus': isInteractive ? () => this.item.onTileEnter(tile.index) : undefined,
              'onBlur': isInteractive ? () => this.item.onTileLeave() : undefined,
              'onClick': isInteractive ? () => this.item.onTileSelect(tile.index) : undefined,
              'onKeydown': isInteractive ? (event: KeyboardEvent) => this.item.onTileKeydown(event, tile.index) : undefined
            },
            content
          )
        })
      )
    ]
  }

  /**
   * Renders either the empty state or the treemap canvas.
   *
   * Рендерит либо пустое состояние, либо область treemap.
   * @returns content VNode array / массив VNode содержимого
   */
  readonly renderContent = (): VNode[] => {
    if (this.item.isEmpty()) {
      return this.renderEmpty()
    }

    return this.renderCanvas()
  }

  /**
   * Initializes exposed properties.
   *
   * Инициализирует экспортируемые свойства.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * Initializes class names for ChartTreemapSimple.
   *
   * Инициализирует имена классов для ChartTreemapSimple.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        canvas: this.naming.getSubClass('canvas'),
        tile: this.naming.getSubClass('tile'),
        tileLabel: this.naming.getSubClass('tileLabel'),
        tileValue: this.naming.getSubClass('tileValue'),
        empty: this.naming.getSubClass('empty'),
        emptyGrid: this.naming.getSubClass('emptyGrid'),
        emptyLabel: this.naming.getSubClass('emptyLabel')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartTreemapSimple.
   *
   * Инициализирует стили для ChartTreemapSimple.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartTreemapSimple element.
   *
   * Рендерит корневой элемент ChartTreemapSimple.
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
      this.item.isRender() ? this.renderContent() : []
    )
  }
}
