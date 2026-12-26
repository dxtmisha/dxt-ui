import { type ConstrOptions } from '@dxtmisha/functional'

import { TableHeaderItemDesign } from '../TableHeaderItem'
import { TableFlexHeaderItem } from './TableFlexHeaderItem'

import type { TableFlexHeaderItemProps } from './props'
import type {
  TableFlexHeaderItemClasses,
  TableFlexHeaderItemComponents,
  TableFlexHeaderItemEmits,
  TableFlexHeaderItemExpose
} from './types'

/**
 * TableFlexHeaderItemDesign handles component integration, styles, classes, and markup rendering for the TableFlexHeaderItem constructor.
 *
 * TableFlexHeaderItemDesign управляет интеграцией компонентов, стилями, классами и рендерингом разметки для конструктора TableFlexHeaderItem.
 * @template COMP component map type / тип карты компонентов
 * @template EXPOSE exposed API type / тип экспортируемого API
 * @template CLASSES class names map type / тип карты имён классов
 * @template P component props type / тип свойств компонента
 */
export class TableFlexHeaderItemDesign<
  COMP extends TableFlexHeaderItemComponents,
  EXPOSE extends TableFlexHeaderItemExpose,
  CLASSES extends TableFlexHeaderItemClasses,
  P extends TableFlexHeaderItemProps
> extends TableHeaderItemDesign<
    COMP,
    EXPOSE,
    CLASSES,
    P
  > {
  /**
   * Constructor for TableFlexHeaderItemDesign.
   *
   * Конструктор для TableFlexHeaderItemDesign.
   * @param name class name / имя класса
   * @param props properties / свойства
   * @param options additional design options / дополнительные параметры дизайна
   * @param ItemConstructor class constructor for the flex table header cell item / конструктор класса элемента ячейки шапки флекс-таблицы
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, TableFlexHeaderItemEmits, P>,
    ItemConstructor: typeof TableFlexHeaderItem = TableFlexHeaderItem
  ) {
    super(
      name,
      props,
      options,
      ItemConstructor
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
        label: this.naming.getSubClass('label'),
        description: this.naming.getSubClass('description'),
        body: this.naming.getSubClass('body'),
        sort: this.naming.getSubClass('sort'),
        tooltip: this.naming.getSubClass('tooltip')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }
}
