import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartTooltip } from './ChartTooltip'

import type { ChartTooltipPropsBasic } from './props'
import type {
  ChartTooltipClasses,
  ChartTooltipComponents,
  ChartTooltipEmits,
  ChartTooltipExpose,
  ChartTooltipSlots
} from './types'

/**
 * ChartTooltipDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartTooltipDesign.
 */
export class ChartTooltipDesign<
  COMP extends ChartTooltipComponents,
  EXPOSE extends ChartTooltipExpose,
  CLASSES extends ChartTooltipClasses,
  P extends ChartTooltipPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartTooltipEmits,
    EXPOSE,
    ChartTooltipSlots,
    CLASSES,
    P
  > {
  /** ChartTooltip logic orchestrator / Логический оркестратор ChartTooltip */
  protected readonly item: ChartTooltip

  /**
   * Constructor for creating a ChartTooltipDesign instance.
   *
   * Конструктор для создания экземпляра ChartTooltipDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartTooltipEmits, P>,
    ItemConstructor: typeof ChartTooltip = ChartTooltip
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
   * Renders the floating tooltip body with custom slots or default item list.
   *
   * Рендерит тело всплывающей подсказки с пользовательскими слотами или списком элементов по умолчанию.
   * @returns body VNode array / массив VNode тела подсказки
   */
  readonly renderBody = (): VNode[] => {
    const items = this.item.items
    const content: VNode[] = []

    if (this.slots?.default) {
      this.initSlot('default', content, { items })
    } else {
      const itemClass = this.classes?.value.item
      const pointClass = this.classes?.value.point
      const labelClass = this.classes?.value.label

      items.forEach((entry, index) => {
        if (this.slots?.item) {
          this.initSlot('item', content, { item: entry, index })
          return
        }

        const displayText = entry.seriesLabel
          ? `${entry.seriesLabel}: ${entry.label}`
          : entry.label

        content.push(
          h(
            'div',
            {
              key: `${entry.name}-${index}`,
              class: [
                itemClass,
                entry.variant && itemClass ? `${itemClass}--variant--${entry.variant}` : undefined,
                this.item.getPaletteClasses(entry.palette)
              ]
            },
            [
              h('span', { 'class': pointClass, 'aria-hidden': 'true' }),
              h('span', { class: labelClass }, displayText)
            ]
          )
        )
      })
    }

    if (content.length === 0) {
      return []
    }

    return [
      h(
        'div',
        {
          'class': this.classes?.value.body,
          'aria-hidden': this.item.isOpen() ? undefined : 'true'
        },
        content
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
   * Initializes class names for ChartTooltip.
   *
   * Инициализирует имена классов для ChartTooltip.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        body: this.naming.getSubClass('body'),
        item: this.naming.getSubClass('item'),
        point: this.naming.getSubClass('point'),
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartTooltip.
   *
   * Инициализирует стили для ChartTooltip.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return this.item.styles
  }

  /**
   * Renders the root ChartTooltip element.
   *
   * Рендерит корневой элемент ChartTooltip.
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
      this.renderBody()
    )
  }
}
