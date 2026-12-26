import { h, mergeProps, type VNode } from 'vue'
import { type ConstrOptions, type ConstrStyles } from '@dxtmisha/functional'

import { TableDesign } from '../Table'
import { TableFlex } from './TableFlex'

import type { TableFlexProps } from './props'
import type {
  TableFlexClasses,
  TableFlexComponents,
  TableFlexEmits,
  TableFlexExpose
} from './types'

/**
 * TableFlexDesign handles component integration, styles, classes, and markup rendering for the TableFlex constructor.
 *
 * TableFlexDesign управляет интеграцией компонентов, стилями, классами и рендерингом разметки для конструктора TableFlex.
 */
export class TableFlexDesign<
  COMP extends TableFlexComponents,
  EXPOSE extends TableFlexExpose,
  CLASSES extends TableFlexClasses,
  P extends TableFlexProps
> extends TableDesign<
    COMP,
    EXPOSE,
    CLASSES,
    P
  > {
  /** TableFlex controller instance / Экземпляр контроллера флекс-таблицы (TableFlex) */
  protected declare readonly item: TableFlex

  /**
   * Constructor for TableFlexDesign.
   *
   * Конструктор для TableFlexDesign.
   * @param name class name / имя класса
   * @param props properties / свойства
   * @param options additional design options / дополнительные параметры дизайна
   * @param ItemConstructor class constructor for the flex table / конструктор класса флекс-таблицы
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, TableFlexEmits, P>,
    ItemConstructor: typeof TableFlex = TableFlex
  ) {
    super(
      name,
      props,
      options,
      ItemConstructor
    )
  }

  /**
   * Renders the flex table element with accessible caption ID and role bindings.
   *
   * Рендерит элемент флекс-таблицы с доступной привязкой идентификатора и роли подписи.
   * @returns rendered table virtual node / виртуальный узел таблицы
   */
  override readonly renderTable = (): VNode => {
    return h(
      this.item.tag,
      mergeProps(
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.table
        }
      ),
      [
        ...this.item.callInstanceArray(
          'caption',
          item => item.render(undefined, { key: 'caption', ...this.item.captionBinds })
        ),
        ...this.renderColgroup(),
        ...this.renderBody(),
        ...this.renderHeader(),
        ...this.renderItems(),
        ...this.renderFoot()
      ]
    )
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns object with classes / объект с классами
   */
  protected override initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        table: this.naming.getSubClass('table'),
        colgroup: this.naming.getSubClass('colgroup'),
        col: this.naming.getSubClass('col'),
        header: this.naming.getSubClass('header'),
        foot: this.naming.getSubClass('foot'),
        items: this.naming.getSubClass('items'),
        caption: this.naming.getSubClass('caption')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns styles object / объект стилей
   */
  protected override initStyles(): ConstrStyles {
    return this.item.styles
  }
}
