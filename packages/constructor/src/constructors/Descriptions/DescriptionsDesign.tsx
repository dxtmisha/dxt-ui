import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  isFunction,
  isNull
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { Descriptions } from './Descriptions'

import type { DescriptionsItem } from './basicTypes'
import type { DescriptionsProps } from './props'
import type {
  DescriptionsClasses,
  DescriptionsComponents,
  DescriptionsEmits,
  DescriptionsExpose,
  DescriptionsSlots
} from './types'

/**
 * DescriptionsDesign rendering class for semantic definition lists and spec tables.
 *
 * Класс рендеринга DescriptionsDesign для семантических списков характеристик и параметров заказа.
 */
export class DescriptionsDesign<
  COMP extends DescriptionsComponents,
  EXPOSE extends DescriptionsExpose,
  CLASSES extends DescriptionsClasses,
  P extends DescriptionsProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    DescriptionsEmits,
    EXPOSE,
    DescriptionsSlots,
    CLASSES,
    P
  > {
  /** Descriptions logic orchestrator / Оркестратор логики Descriptions */
  protected readonly item: Descriptions

  /**
   * Constructor for DescriptionsDesign.
   *
   * Конструктор для DescriptionsDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor descriptions logic class / класс логики Descriptions
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, DescriptionsEmits, P>,
    ItemConstructor: typeof Descriptions = Descriptions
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
   * Renders the copy button for a copyable entry.
   *
   * Рендерит кнопку копирования для записи с `copyable`.
   * @param entry item data / данные записи
   * @param index item index / индекс записи
   * @returns array of VNodes / массив VNode
   */
  readonly renderCopy = (entry: DescriptionsItem, index: number): VNode[] => {
    if (!entry.copyable || isNull(entry.value)) {
      return []
    }

    const copied = this.item.isItemCopied(entry, index)
    const iconName = copied ? this.props.iconCopied : this.props.iconCopy
    const iconNodes = iconName
      ? (this.components?.render(
          'icon',
          mergeProps(
            this.props.iconAttrs ?? {},
            {
              icon: iconName,
              ...AriaStaticInclude.hidden()
            }
          )
        ) ?? [])
      : []

    return [
      h(
        'button',
        mergeProps(
          {
            key: `copy-${index}`,
            class: [
              this.classes?.value.copy,
              this.item.getSkeletonClass('classNone'),
              { [this.naming.getStatusClass('copied')]: copied }
            ]
          },
          this.item.getCopyBinds(entry, index)
        ),
        iconNodes
      )
    ]
  }

  /**
   * Renders the optional header with heading and extra slot.
   *
   * Рендерит опциональный заголовок с меткой, описанием и слотом extra.
   * @returns array of VNodes / массив VNode
   */
  readonly renderHeader = (): VNode[] => {
    const headingChildren: VNodeArrayChildren = [
      ...this.item.callInstanceArray('label', item => item.render()),
      ...this.item.callInstanceArray('description', item => item.render())
    ]
    const extraChildren: VNodeArrayChildren = isFunction(this.slots?.extra)
      ? [this.slots.extra()]
      : []
    const hasExtra = SlotStaticInclude.hasContent(extraChildren)

    if (headingChildren.length === 0 && !hasExtra) {
      return []
    }

    return [
      h(
        'div',
        this.getKeyClass('header'),
        [
          ...(headingChildren.length > 0
            ? [h('div', this.getKeyClass('heading'), headingChildren)]
            : []),
          ...(hasExtra
            ? [h('div', this.getKeyClass('extra'), extraChildren)]
            : [])
        ]
      )
    ]
  }

  /**
   * Renders a single key-value entry inside `<dl>`.
   *
   * Рендерит одну запись «ключ — значение» внутри `<dl>`.
   * @param entry item data / данные записи
   * @param index item index / индекс записи
   * @param rowIndex visual grid row index / визуальный индекс строки сетки
   * @returns entry VNode / VNode записи
   */
  readonly renderItem = (entry: DescriptionsItem, index: number, rowIndex: number = index): VNode => {
    const key = this.item.getItemKey(entry, index)
    const slotData = this.item.getSlotData(entry, index)
    const itemStyle = this.item.getItemStyles(entry)
    const itemClasses = [
      this.classes?.value.item,
      { [this.naming.getStatusClass('even')]: rowIndex % 2 === 1 }
    ]

    if (isFunction(this.slots?.item)) {
      return h(
        'div',
        {
          key,
          class: itemClasses,
          style: itemStyle
        },
        [this.slots.item(slotData)]
      )
    }

    const labelChildren: VNodeArrayChildren = isFunction(this.slots?.itemLabel)
      ? [this.slots.itemLabel(slotData)]
      : [this.props.colon ? `${entry.label}:` : entry.label]
    const valueChildren: VNodeArrayChildren = isFunction(this.slots?.itemValue)
      ? [this.slots.itemValue(slotData)]
      : [!isNull(entry.value) ? String(entry.value) : '']

    const schema = this.item.callInstance('schema', item => item)
    const activeSchema = schema?.isItem(entry) ? schema : undefined
    const itemSchema = activeSchema ? activeSchema.getItemBinds(entry) : {}
    const termSchema = activeSchema ? activeSchema.getTermBinds(entry) : {}
    const termMeta = activeSchema ? activeSchema.renderItemMeta(entry) : []
    const valueSchema = activeSchema ? activeSchema.getValueBinds(entry) : {}
    const skeletonText = this.item.getSkeletonClass('classText')
    const skeletonTextVariant = this.item.getSkeletonClass('classTextVariant')

    return h(
      'div',
      mergeProps(
        {
          key,
          class: itemClasses,
          style: itemStyle
        },
        itemSchema
      ),
      [
        h('dt', mergeProps({ class: [this.classes?.value.term, skeletonTextVariant] }, termSchema), [...labelChildren, ...termMeta]),
        ...(this.props.dotted
          ? [h('span', { class: [this.classes?.value.leader, this.item.getSkeletonClass('classNone')], ...AriaStaticInclude.hidden() })]
          : []),
        h(
          'dd',
          { class: this.classes?.value.detail },
          [
            h('span', mergeProps({ class: [this.classes?.value.value, skeletonText] }, valueSchema), valueChildren),
            ...this.renderCopy(entry, index)
          ]
        )
      ]
    )
  }

  /**
   * Renders the semantic `<dl>` list of specifications.
   *
   * Рендерит семантический список `<dl>` характеристик.
   * @returns array of VNodes / массив VNode
   */
  readonly renderList = (): VNode[] => {
    const items = this.item.getItems()

    if (items.length === 0) {
      return []
    }

    const rowIndices = this.item.getItemRowIndices(items)

    return [
      h(
        'dl',
        {
          key: 'list',
          class: [
            this.classes?.value.list,
            ...(this.props.bordered ? [this.item.getSkeletonClass('classBorder')] : [])
          ]
        },
        items.map((entry, index) => this.renderItem(entry, index, rowIndices[index] ?? index))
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
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        header: this.naming.getSubClass('header'),
        heading: this.naming.getSubClass('heading'),
        label: this.naming.getSubClass('label'),
        description: this.naming.getSubClass('description'),
        extra: this.naming.getSubClass('extra'),
        list: this.naming.getSubClass('list'),
        item: this.naming.getSubClass('item'),
        term: this.naming.getSubClass('term'),
        leader: this.naming.getSubClass('leader'),
        detail: this.naming.getSubClass('detail'),
        value: this.naming.getSubClass('value'),
        copy: this.naming.getSubClass('copy')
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
    const children: VNode[] = [
      ...this.renderHeader(),
      ...this.renderList()
    ]

    this.initSlot('default', children)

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
    return this.item.styles
  }
}
