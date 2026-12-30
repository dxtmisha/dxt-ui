import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  getBind,
  isFilled,
  isNull
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { Timeline } from './Timeline'

import type { TimelineItem } from './basicTypes'
import type { TimelinePropsBasic } from './props'
import type {
  TimelineClasses,
  TimelineComponents,
  TimelineEmits,
  TimelineExpose,
  TimelineSlots
} from './types'

/**
 * TimelineDesign rendering class for vertical and horizontal event timelines.
 *
 * Класс рендеринга TimelineDesign для вертикальных и горизонтальных лент событий.
 */
export class TimelineDesign<
  COMP extends TimelineComponents,
  EXPOSE extends TimelineExpose,
  CLASSES extends TimelineClasses,
  P extends TimelinePropsBasic
> extends DesignConstructorAbstract<
    HTMLOListElement,
    COMP,
    TimelineEmits,
    EXPOSE,
    TimelineSlots,
    CLASSES,
    P
  > {
  /** Timeline logic orchestrator / Оркестратор логики Timeline */
  protected readonly item: Timeline

  /**
   * Constructor for TimelineDesign.
   *
   * Конструктор для TimelineDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor timeline logic class / класс логики Timeline
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, TimelineEmits, P>,
    ItemConstructor: typeof Timeline = Timeline
  ) {
    super(name, props, options)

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
   * Renders a single timeline item.
   *
   * Рендерит одну запись таймлайна.
   * @param entry item data / данные записи
   * @param index item index / индекс записи
   * @param total total visible items count / общее количество записей
   * @param hasPending whether a pending entry follows / есть ли ожидающий элемент следом
   * @returns item VNode / VNode записи
   */
  readonly renderItem = (
    entry: TimelineItem,
    index: number,
    total: number,
    hasPending: boolean
  ): VNode => {
    const isLast = index === total - 1 && !hasPending
    const itemKey = !isNull(entry.id) && entry.id !== ''
      ? `item-${entry.id}`
      : `index-${index}`
    const slotData = this.item.getSlotData(entry, index, isLast)
    const itemAria = this.item.getItemAria(entry)
    const itemClasses = [
      this.classes?.value.item,
      this.item.getItemClasses(entry, index, isLast)
    ]

    if (this.slots?.item) {
      return h(
        'li',
        {
          key: itemKey,
          class: itemClasses,
          ...itemAria
        },
        [this.slots.item(slotData)]
      )
    }

    const hasDotSlot = Boolean(this.slots?.dot)
    const hasIcon = isFilled(entry.icon)
    const dotContent: VNodeArrayChildren = this.slots?.dot
      ? [this.slots.dot(slotData)]
      : (hasIcon
          ? (this.components?.render(
              'icon',
              getBind(
                entry.icon,
                mergeProps(
                  this.props.iconAttrs ?? {},
                  AriaStaticInclude.hidden()
                ),
                'icon'
              )
            ) ?? [])
          : [])

    const skeletonText = this.item.getSkeletonClass('classText')
    const skeletonTextVariant = this.item.getSkeletonClass('classTextVariant')
    const skeletonBackground = this.item.getSkeletonClass('classBackground')

    const timestampNodes: VNodeArrayChildren = this.slots?.timestamp
      ? [h('time', { class: [this.classes?.value.timestamp, skeletonTextVariant] }, [this.slots.timestamp(slotData)])]
      : (isFilled(entry.timestamp)
          ? [h('time', { class: [this.classes?.value.timestamp, skeletonTextVariant] }, entry.timestamp)]
          : [])

    const labelNodes: VNodeArrayChildren = this.slots?.label
      ? [h('div', { class: [this.classes?.value.label, skeletonText] }, [this.slots.label(slotData)])]
      : [h('div', { class: [this.classes?.value.label, skeletonText] }, entry.label)]

    const captionNodes: VNodeArrayChildren = isFilled(entry.caption)
      ? [h('div', { class: [this.classes?.value.caption, skeletonTextVariant] }, entry.caption)]
      : []

    const descriptionNodes: VNodeArrayChildren = this.slots?.description
      ? [h('div', { class: [this.classes?.value.description, skeletonTextVariant] }, [this.slots.description(slotData)])]
      : (isFilled(entry.description)
          ? [h('div', { class: [this.classes?.value.description, skeletonTextVariant] }, entry.description)]
          : [])

    return h(
      'li',
      {
        key: itemKey,
        class: itemClasses,
        ...itemAria
      },
      [
        h('div', { class: this.classes?.value.rail }, [
          h(
            'span',
            {
              class: [
                hasIcon || hasDotSlot ? this.classes?.value.icon : this.classes?.value.dot,
                skeletonBackground
              ],
              ...(hasDotSlot ? {} : AriaStaticInclude.hidden())
            },
            dotContent
          ),
          ...(isLast
            ? []
            : [h('span', {
                class: [this.classes?.value.connector, this.item.getSkeletonClass('classBorder')],
                ...AriaStaticInclude.hidden()
              })])
        ]),
        h('div', { class: this.classes?.value.content }, [
          h('div', { class: this.classes?.value.header }, [
            ...labelNodes,
            ...timestampNodes
          ]),
          ...captionNodes,
          ...descriptionNodes
        ])
      ]
    )
  }

  /**
   * Renders the pending entry when `pending` is set.
   *
   * Рендерит ожидающий элемент при включённом `pending`.
   * @param isLast whether pending entry is last / является ли ожидающий элемент последним
   * @returns array of VNodes / массив VNode
   */
  readonly renderPending = (isLast: boolean = true): VNode[] => {
    if (!this.item.hasPending()) {
      return []
    }

    const label = this.item.getPendingLabel()
    const hasContent = Boolean(this.slots?.pending) || isFilled(label)
    const skeletonBackground = this.item.getSkeletonClass('classBackground')
    const skeletonText = this.item.getSkeletonClass('classText')

    return [
      h(
        'li',
        {
          key: 'pending',
          class: [
            this.classes?.value.item,
            this.classes?.value.pending,
            this.item.getPendingClasses(isLast)
          ],
          ...this.item.getPendingAria()
        },
        [
          h('div', { class: this.classes?.value.rail }, [
            h('span', {
              class: [this.classes?.value.dot, skeletonBackground],
              ...AriaStaticInclude.hidden()
            }),
            ...(isLast
              ? []
              : [h('span', {
                  class: [this.classes?.value.connector, this.item.getSkeletonClass('classBorder')],
                  ...AriaStaticInclude.hidden()
                })])
          ]),
          ...(hasContent
            ? [h('div', { class: this.classes?.value.content }, [
                ...(this.slots?.pending
                  ? [this.slots.pending()]
                  : [h('div', { class: [this.classes?.value.label, skeletonText] }, label)])
              ])]
            : [])
        ]
      )
    ]
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns class object / объект классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        list: this.naming.getSubClass('list'),
        item: this.naming.getSubClass('item'),
        rail: this.naming.getSubClass('rail'),
        dot: this.naming.getSubClass('dot'),
        icon: this.naming.getSubClass('icon'),
        connector: this.naming.getSubClass('connector'),
        content: this.naming.getSubClass('content'),
        header: this.naming.getSubClass('header'),
        timestamp: this.naming.getSubClass('timestamp'),
        label: this.naming.getSubClass('label'),
        caption: this.naming.getSubClass('caption'),
        description: this.naming.getSubClass('description'),
        pending: this.naming.getSubClass('pending')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of exposed properties.
   *
   * Инициализация экспортируемых свойств.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered VNode / отрендеренный VNode
   */
  protected initRender(): VNode {
    const items = this.item.getItems()
    const hasPending = this.item.hasPending()
    const isPendingFirst = Boolean(this.props.reverse) && hasPending
    const hasPendingAfter = hasPending && !isPendingFirst
    const children: VNode[] = isPendingFirst
      ? [
          ...this.renderPending(items.length === 0),
          ...items.map((entry, index) => this.renderItem(entry, index, items.length, false))
        ]
      : [
          ...items.map((entry, index) => this.renderItem(entry, index, items.length, hasPendingAfter)),
          ...this.renderPending(true)
        ]

    this.initSlot('default', children)

    return h(
      'ol',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: [this.classes?.value.main, this.classes?.value.list],
          style: this.styles?.value
        }
      ),
      children
    )
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
