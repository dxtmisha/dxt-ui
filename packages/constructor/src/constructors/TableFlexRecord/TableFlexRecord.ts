import type {
  ConstrClassObject,
  ConstrItems,
  ConstrStyles
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import { TableRecordAbstract, type TableRecordConstructors } from '../TableRecord'
import { TableFlexRecordLazy } from './TableFlexRecordLazy'

import type { AriaList } from '../../types/ariaTypes'
import type { TableFlexRecordProps } from './props'
import type {
  TableFlexRecordComponents,
  TableFlexRecordSlots
} from './types'

/** TableFlexRecord dependency constructors type / Тип конструкторов зависимостей TableFlexRecord */
export type TableFlexRecordConstructors = TableRecordConstructors & {
  /** Lazy loading handler constructor / Конструктор обработчика ленивой загрузки */
  lazy: typeof TableFlexRecordLazy
}

/**
 * Class representing a flex table record constructor (TableFlexRecord).
 * Inherits row coordination from TableRecordAbstract and adds lazy viewport rendering, row ARIA role, and lazy state classes/styles.
 *
 * Класс, представляющий конструктор записи флекс-таблицы (TableFlexRecord).
 * Наследует координацию строки от TableRecordAbstract и добавляет ленивый рендеринг в области видимости, ARIA-роль строки и классы/стили ленивого состояния.
 */
export class TableFlexRecord extends TableRecordAbstract<
  HTMLElement,
  TableFlexRecordComponents,
  TableFlexRecordSlots,
  TableFlexRecordProps,
  TableFlexRecordConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<TableFlexRecordConstructors> = {
    ...this.sharedItems,
    lazy: {
      item: TableFlexRecordLazy,
      canCreate: () => TableFlexRecordLazy.is(this.props),
      conditions: () => TableFlexRecordLazy.is(this.props),
      parameters: () => [
        this.props,
        this.element,
        this.naming,
        this.isMounted
      ]
    }
  }

  /**
   * Computed ARIA attributes for the flex table record row.
   *
   * Вычисляемые ARIA-атрибуты для строки записи флекс-таблицы.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  override get aria(): AriaList {
    return {
      ...super.aria,
      ...AriaStaticInclude.role('row')
    }
  }

  /**
   * Computed classes for the flex table record row.
   *
   * Вычисляемые классы для строки записи флекс-таблицы.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return this.callInstance('lazy', item => item.classes, {})
  }

  /**
   * Computed styles for the flex table record row.
   *
   * Вычисляемые стили для строки записи флекс-таблицы.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    return this.callInstance('lazy', item => item.styles, {})
  }

  /**
   * Returns the row element tag.
   *
   * Возвращает тег элемента строки.
   * @returns row tag / тег строки
   */
  override get tag(): string {
    return 'div'
  }

  /**
   * Returns whether the flex table record should render its column cells.
   *
   * Возвращает, должна ли запись флекс-таблицы рендерить ячейки колонок.
   * @returns true if column cells should be rendered / true, если ячейки колонок должны рендериться
   */
  override isRender(): boolean {
    return this.callInstance('lazy', item => item.is(), true)
  }
}
