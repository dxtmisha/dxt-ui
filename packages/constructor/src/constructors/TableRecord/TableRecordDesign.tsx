import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { TableRecord, TableRecordAbstract, type TableRecordConstructors } from './TableRecord'

import type { TableRecordProps } from './props'
import type {
  TableRecordClasses,
  TableRecordComponents,
  TableRecordEmits,
  TableRecordExpose,
  TableRecordSlots
} from './types'

/**
 * TableRecordDesign handles component integration, styles, classes, and markup rendering for the TableRecord constructor.
 *
 * TableRecordDesign управляет интеграцией компонентов, стилями, классами и рендерингом разметки для конструктора TableRecord.
 */
export class TableRecordDesign<
  COMP extends TableRecordComponents,
  EXPOSE extends TableRecordExpose,
  CLASSES extends TableRecordClasses,
  P extends TableRecordProps,
  ITEM extends TableRecordAbstract<
    HTMLElement,
    TableRecordComponents,
    TableRecordSlots,
    TableRecordProps,
    TableRecordConstructors
  > = TableRecord
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    TableRecordEmits,
    EXPOSE,
    TableRecordSlots,
    CLASSES,
    P
  > {
  /** TableRecord controller instance / Экземпляр контроллера записи таблицы (TableRecord) */
  protected readonly item: ITEM

  /**
   * Constructor for TableRecordDesign.
   *
   * Конструктор для TableRecordDesign.
   * @param name class name / имя класса
   * @param props properties / свойства
   * @param options additional design options / дополнительные параметры дизайна
   * @param ItemConstructor class constructor for the table record item / конструктор класса элемента записи таблицы
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, TableRecordEmits, P>,
    ItemConstructor: (new (...args: ConstructorParameters<typeof TableRecord>) => ITEM) = TableRecord as unknown as (new (...args: ConstructorParameters<typeof TableRecord>) => ITEM)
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
   * Renders the column cell children of the table record row.
   *
   * Рендерит дочерние ячейки колонок для строки записи таблицы.
   * @returns array of rendered virtual nodes / массив отрендеренных виртуальных узлов
   */
  readonly renderChildren = (): VNode[] => {
    const children: VNode[] = []

    if (this.props.columns) {
      for (const index of this.props.columns) {
        const column = this.item.renderColumn(index)

        if (column) {
          children.push(column)
        }
      }
    }

    return children
  }

  /**
   * Initialization of all the necessary properties for work.
   *
   * Инициализация всех необходимых свойств для работы.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns object with classes / объект с классами
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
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
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Main render function for the table record component.
   *
   * Основная функция рендеринга для компонента записи таблицы.
   * @returns virtual node (VNode) / виртуальный узел (VNode)
   */
  protected initRender(): VNode {
    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      this.item.isRender() ? this.renderChildren() : []
    )
  }
}
