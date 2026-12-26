import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  getObjectNoUndefined,
  isFilled
} from '@dxtmisha/functional'

import { SelectValue } from './SelectValue'

import type { ChipGroupItem } from '../ChipGroup'
import type { SelectValuePropsBasic } from './props'
import type {
  SelectValueClasses,
  SelectValueComponents,
  SelectValueEmits,
  SelectValueExpose,
  SelectValueSlots
} from './types'

/**
 * SelectValueDesign is a design constructor class for the SelectValue component,
 * managing styling class resolution and rendering methods for both single and multiple selections.
 *
 * SelectValueDesign — это конструкторский класс дизайна для компонента SelectValue,
 * управляющий разрешением классов стилей и методами рендеринга как для одиночного, так и для множественного выбора.
 */
export class SelectValueDesign<
  COMP extends SelectValueComponents,
  EXPOSE extends SelectValueExpose,
  CLASSES extends SelectValueClasses,
  P extends SelectValuePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    SelectValueEmits,
    EXPOSE,
    SelectValueSlots,
    CLASSES,
    P
  > {
  /** SelectValue logic instance / Экземпляр логики SelectValue */
  protected readonly item: SelectValue

  /**
   * Constructor / Конструктор
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor select value item class / класс элемента значения выбора
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, SelectValueEmits, P>,
    ItemConstructor: typeof SelectValue = SelectValue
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
   * Rendering data.
   *
   * Рендеринг данных.
   * @returns array of VNodes or strings / массив VNode или строк
   */
  readonly renderData = (): (VNode | string)[] => {
    if (this.item.isPlaceholder()) {
      return [String(this.props.placeholder)]
    }

    if (this.props.value) {
      if (this.props.multiple) {
        return this.renderList()
      }

      const label = this.getItemLabel(this.props.value[0])

      if (label !== undefined) {
        return [label]
      }
    }

    return []
  }

  /**
   * Element rendering.
   *
   * Рендеринг элемента.
   * @param item selected element / выбранный элемент
   * @param listIndex fallback index key / запасной индекс для ключа
   * @returns chip VNode or undefined / VNode чипа или undefined
   */
  readonly renderItem = (
    item: ChipGroupItem,
    listIndex?: number
  ): VNode | undefined => {
    const dataValue = item.index ?? item.value
    const iconAttrs = this.props.iconAttrs
      ? (
          this.props.chipAttrs?.iconAttrs
            ? mergeProps(this.props.chipAttrs.iconAttrs, this.props.iconAttrs)
            : this.props.iconAttrs
        )
      : undefined
    const chipBinds = getObjectNoUndefined({
      'class': this.classes?.value.item,
      'icon': this.props.iconShow && item.icon ? item.icon : undefined,
      'iconAttrs': iconAttrs,
      'iconTrailing': this.item.iconTrailing,
      'label': this.getItemLabel(item),
      'data-value': dataValue,
      'readonly': true,
      'disabled': this.props.disabled,
      'value': item.value,
      'detail': item.detail,
      'onClick': this.item.onClick
    })

    return this.components?.renderOne(
      'chip',
      mergeProps(
        this.props.chipAttrs ?? {},
        chipBinds
      ),
      undefined,
      String(dataValue ?? listIndex ?? '')
    )
  }

  /**
   * List rendering.
   *
   * Рендеринг списка.
   * @returns array of VNodes or strings / массив VNode или строк
   */
  readonly renderList = (): (VNode | string)[] => {
    const children: (VNode | string)[] = []

    this.props.value?.forEach((item, listIndex) => {
      const chip = this.renderItem(item, listIndex)

      if (chip) {
        children.push(chip)
      } else {
        const label = this.getItemLabel(item)

        if (label !== undefined) {
          children.push(label)
        }
      }
    })

    return children
  }

  /**
   * Resolves a displayable text label for an item, falling back to `item.value` when `item.label` is missing or empty, and preserving `0` and `'false'`.
   *
   * Возвращает отображаемый текст элемента с откатом к `item.value`, если `item.label` отсутствует или пуст, сохраняя `0` и `'false'`.
   * @param item selected element / выбранный элемент
   * @returns formatted label string or undefined / отформатированная строка метки или undefined
   */
  protected getItemLabel(item?: ChipGroupItem): string | undefined {
    return this.formatLabelValue(item?.label) ?? this.formatLabelValue(item?.value)
  }

  /**
   * Formats a single label or value candidate into a non-empty string, rejecting `NaN` and empty strings.
   *
   * Форматирует отдельный кандидат метки или значения в непустую строку, отсеивая `NaN` и пустые строки.
   * @param value label or value candidate / кандидат метки или значения
   * @returns formatted string or undefined / отформатированная строка или undefined
   */
  protected formatLabelValue(value: unknown): string | undefined {
    if (typeof value === 'number') {
      return Number.isNaN(value) ? undefined : String(value)
    }

    if (typeof value === 'string') {
      return value.length > 0 ? value : undefined
    }

    return isFilled(value, true) ? String(value) : undefined
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns partial class object / объект частичных классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item'),
        trailing: this.naming.getSubClass('trailing')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed API object / объект экспортируемого API
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns main VNode / основной VNode
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      this.renderData()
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
