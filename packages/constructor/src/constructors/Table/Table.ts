import { type Ref, shallowRef } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName,
  getObjectNoUndefined,
  isFilled,
  toArray
} from '@dxtmisha/functional'

import { CaptionInclude } from '../../classes/CaptionInclude'
import { PaginationInclude } from '../../classes/PaginationInclude'
import { SearchInclude } from '../../classes/SearchInclude'
import { StickyInclude } from '../../classes/StickyInclude'

import { TableRecordInclude } from '../TableRecord'
import { TableColumns } from './TableColumns'
import { TableSort } from './TableSort'
import { TableStickyRows } from './TableStickyRows'
import { TableStickyRowsHolder } from './TableStickyRowsHolder'
import { TableStickyRowsLayout } from './TableStickyRowsLayout'
import { TableVirtual } from './TableVirtual'
import { TableVirtualBlocks } from './TableVirtualBlocks'
import { TableVirtualColumns } from './TableVirtualColumns'
import { TableVirtualGroups } from './TableVirtualGroups'
import { TableVirtualHeights } from './TableVirtualHeights'
import { TableVirtualScrollAnchor } from './TableVirtualScrollAnchor'
import { TableVirtualSticky } from './TableVirtualSticky'
import { TableVirtualViewport } from './TableVirtualViewport'
import { TableVirtualWindow } from './TableVirtualWindow'

import type { TableAriaRows, TableRowItem } from './basicTypes'
import type { TableProps } from './props'
import type { TableComponents, TableEmits, TableSlots } from './types'

/** Table dependency constructors type / Тип конструкторов зависимостей Table */
export type TableConstructors = {
  /** Caption include constructor / Конструктор включения подписи */
  caption: typeof CaptionInclude
  /** Table columns constructor / Конструктор колонок таблицы */
  columns: typeof TableColumns
  /** Pagination include constructor / Конструктор включения пагинации */
  pagination: typeof PaginationInclude<TableRowItem>
  /** Search include constructor / Конструктор включения поиска */
  search: typeof SearchInclude<TableRowItem>
  /** Table sort constructor / Конструктор сортировки таблицы */
  sort: typeof TableSort<TableRowItem>
  /** Sticky include constructor / Конструктор включения липкого элемента */
  sticky: typeof StickyInclude
  /** Sticky rows constructor / Конструктор липких строк */
  stickyRows: typeof TableStickyRows
  /** Sticky rows DOM holder constructor / Конструктор состояния DOM липких строк */
  stickyRowsHolder: typeof TableStickyRowsHolder
  /** Sticky rows layout detector constructor / Конструктор детектора геометрии липких строк */
  stickyRowsLayout: typeof TableStickyRowsLayout
  /** Table record include constructor / Конструктор включения записи таблицы */
  tableRecord: typeof TableRecordInclude
  /** Table viewport row virtualizer constructor / Конструктор оконной виртуализации строк таблицы */
  virtual: typeof TableVirtual
  /** Virtual render blocks builder constructor / Конструктор сборщика блоков виртуального рендеринга */
  virtualBlocks: typeof TableVirtualBlocks
  /** Virtual column width stabilizer constructor / Конструктор стабилизатора ширин колонок при виртуализации */
  virtualColumns: typeof TableVirtualColumns
  /** Virtual rowspan row groups constructor / Конструктор групп строк rowspan при виртуализации */
  virtualGroups: typeof TableVirtualGroups
  /** Virtual row height Fenwick tree constructor / Конструктор дерева Фенвика высот строк при виртуализации */
  virtualHeights: typeof TableVirtualHeights
  /** Virtual scroll anchor compensator constructor / Конструктор компенсатора якоря виртуальной прокрутки */
  virtualScrollAnchor: typeof TableVirtualScrollAnchor
  /** Virtual sticky row tracker constructor / Конструктор отслеживания липких строк при виртуализации */
  virtualSticky: typeof TableVirtualSticky
  /** Virtual viewport listener manager constructor / Конструктор менеджера слушателей виртуального вьюпорта */
  virtualViewport: typeof TableVirtualViewport
  /** Virtual row window bounds manager constructor / Конструктор менеджера границ окна виртуальных строк */
  virtualWindow: typeof TableVirtualWindow
}

/**
 * Class representing a table constructor (Table).
 * Coordinates table column indices, search/sort/pagination data pipeline, rendering of header/item rows, and sticky scroll synchronization.
 *
 * Класс, представляющий конструктор таблицы (Table).
 * Координирует индексы колонок таблицы, конвейер поиска/сортировки/пагинации, рендеринг строк шапки/элементов и синхронизацию липкой прокрутки.
 */
export class Table extends DesignLogicAbstract<
  HTMLElement,
  TableComponents,
  TableEmits,
  TableSlots,
  TableProps,
  TableConstructors
> {
  /** Table header element reference / Ссылка на элемент шапки таблицы */
  readonly headerElement = shallowRef<HTMLElement>()

  /** Table items container element reference / Ссылка на контейнер элементов строк таблицы */
  readonly itemsElement = shallowRef<HTMLElement>()

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<TableConstructors> = {
    caption: {
      item: CaptionInclude,
      canCreate: () => CaptionInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        undefined,
        this.tagCaption
      ]
    },
    columns: {
      item: TableColumns,
      canCreate: () => TableColumns.is(this.props),
      parameters: () => [
        this.props,
        this.getColumnMinimumWidthProperty()
      ]
    },
    pagination: {
      item: PaginationInclude,
      canCreate: () => isFilled(this.props.list),
      parameters: () => [
        this.props,
        () => this.i('sort').getList()
      ]
    },
    search: {
      item: SearchInclude,
      parameters: () => [
        this.props,
        () => this.callInstanceArray('columns', item => item.list)
      ]
    },
    sort: {
      item: TableSort,
      parameters: () => [
        this.props,
        () => {
          const search = this.i('search')

          return search.isSearch()
            ? search.list
            : (this.props.list ?? [])
        },
        this.emits
      ]
    },
    sticky: {
      item: StickyInclude,
      conditions: () => StickyInclude.is({
        stickyScrollBottom: this.props.stickyScrollBottom,
        stickyEnable: Boolean(this.props.headerTop)
      }),
      parameters: () => [
        () => ({
          stickyScrollBottom: this.props.stickyScrollBottom,
          stickyEnable: Boolean(this.props.headerTop)
        }),
        this.naming,
        this.headerElement,
        this.element
      ]
    },
    stickyRows: {
      item: TableStickyRows,
      conditions: () => TableStickyRows.is(this.props),
      parameters: () => [
        this.props,
        this.element,
        () => this.callInstance('stickyRowsHolder', item => item),
        () => this.callInstance('stickyRowsLayout', item => item),
        this.headerElement
      ]
    },
    stickyRowsHolder: {
      item: TableStickyRowsHolder,
      canCreate: () => TableStickyRows.is(this.props),
      parameters: () => [
        this.naming,
        () => this.callInstance('stickyRowsLayout', item => item),
        this.headerElement
      ]
    },
    stickyRowsLayout: {
      item: TableStickyRowsLayout,
      canCreate: () => TableStickyRows.is(this.props),
      parameters: () => [
        this.props,
        this.headerElement
      ]
    },
    tableRecord: {
      item: TableRecordInclude,
      canCreate: () => Boolean(this.components?.is('tableRecord')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({ onSort: this.i('sort').onSort }),
        this.slots
      ]
    },
    virtual: {
      item: TableVirtual,
      canCreate: () => TableVirtual.is(
        this.props,
        () => this.callInstanceArray('pagination', item => item.list).length
      ),
      parameters: () => [
        this.props,
        this.element,
        () => this.callInstance('pagination', item => item),
        () => this.callInstance('virtualBlocks', item => item),
        () => this.callInstance('virtualColumns', item => item),
        () => this.callInstance('virtualHeights', item => item),
        () => this.callInstance('virtualScrollAnchor', item => item),
        () => this.callInstance('virtualViewport', item => item),
        () => this.callInstance('virtualWindow', item => item),
        this.itemsElement
      ]
    },
    virtualBlocks: {
      item: TableVirtualBlocks,
      canCreate: () => TableVirtual.is(
        this.props,
        () => this.callInstanceArray('pagination', item => item.list).length
      ),
      parameters: () => [
        () => this.callInstance('virtualGroups', item => item),
        () => this.callInstance('virtualHeights', item => item),
        () => this.callInstance('virtualSticky', item => item),
        () => this.callInstance('virtualViewport', item => item),
        () => this.callInstance('virtualWindow', item => item)
      ]
    },
    virtualColumns: {
      item: TableVirtualColumns,
      canCreate: () => Boolean(this.tagColgroup) && TableVirtual.is(
        this.props,
        () => this.callInstanceArray('pagination', item => item.list).length
      ),
      parameters: () => [
        this.props,
        this.element,
        this.itemsElement
      ]
    },
    virtualGroups: {
      item: TableVirtualGroups,
      canCreate: () => TableVirtual.is(
        this.props,
        () => this.callInstanceArray('pagination', item => item.list).length
      ),
      parameters: () => [
        () => this.callInstance('columns', item => item),
        () => this.callInstance('pagination', item => item)
      ]
    },
    virtualHeights: {
      item: TableVirtualHeights,
      canCreate: () => TableVirtual.is(
        this.props,
        () => this.callInstanceArray('pagination', item => item.list).length
      ),
      parameters: () => [
        this.props,
        this.itemsElement
      ]
    },
    virtualScrollAnchor: {
      item: TableVirtualScrollAnchor,
      canCreate: () => TableVirtual.is(
        this.props,
        () => this.callInstanceArray('pagination', item => item.list).length
      ),
      parameters: () => [
        this.props,
        () => this.callInstance('virtualSticky', item => item),
        () => this.callInstance('virtualViewport', item => item),
        this.itemsElement
      ]
    },
    virtualSticky: {
      item: TableVirtualSticky,
      canCreate: () => TableVirtual.is(
        this.props,
        () => this.callInstanceArray('pagination', item => item.list).length
      ),
      parameters: () => [
        this.props,
        () => this.callInstance('columns', item => item),
        () => this.callInstance('pagination', item => item),
        () => this.callInstance('tableRecord', item => item)
      ]
    },
    virtualViewport: {
      item: TableVirtualViewport,
      canCreate: () => TableVirtual.is(
        this.props,
        () => this.callInstanceArray('pagination', item => item.list).length
      ),
      parameters: () => [
        this.element,
        () => this.callInstance('virtual', item => item)
      ]
    },
    virtualWindow: {
      item: TableVirtualWindow,
      canCreate: () => TableVirtual.is(
        this.props,
        () => this.callInstanceArray('pagination', item => item.list).length
      ),
      parameters: () => [
        this.props,
        () => this.callInstance('pagination', item => item),
        () => this.callInstance('virtualGroups', item => item),
        () => this.callInstance('virtualHeights', item => item),
        () => this.callInstance('virtualScrollAnchor', item => item),
        () => this.callInstance('virtualViewport', item => item),
        this.itemsElement
      ]
    }
  }

  /**
   * Constructor for Table.
   * Eagerly initializes `sort` (for Vue `provide()` inside `setup()`).
   *
   * Конструктор для Table.
   * Немедленно инициализирует `sort` (для Vue `provide()` внутри `setup()`).
   * @param props input properties / входные свойства
   * @param element target HTML element / целевой HTML-элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components object for working with components / объект для работы с компонентами
   * @param slots object for working with slots / объект для работы со слотами
   * @param emits callback function triggered on events / функция обратного вызова, запускаемая при событиях
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   * @param hasLifecycle whether to register component lifecycle hooks / регистрировать ли хуки жизненного цикла компонента
   */
  constructor(
    props: Readonly<TableProps>,
    element: Ref<HTMLElement | undefined>,
    naming: DesignName,
    components?: DesignComp<TableComponents, TableProps>,
    slots?: TableSlots,
    emits?: ConstrEmit<TableEmits>,
    constructors?: Partial<TableConstructors>,
    hasLifecycle: boolean = true
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors,
      hasLifecycle
    )

    this.i('sort')
  }

  /**
   * Computed HTML attributes and bindings for the table element.
   * Declares `aria-rowcount` while only a window of rows is in the DOM.
   * Serves as a polymorphic extension point for derived table constructors such as TableFlex.
   *
   * Вычисляемые HTML-атрибуты и привязки для элемента таблицы.
   * Объявляет `aria-rowcount`, пока в DOM находится только окно строк.
   * Служит полиморфной точкой расширения для производных конструкторов таблиц, таких как TableFlex.
   * @returns HTML attributes and bindings object / объект HTML-атрибутов и привязок
   */
  get binds(): ConstrBind {
    return getObjectNoUndefined({ 'aria-rowcount': this.getAriaRows()?.count })
  }

  /**
   * Computed HTML attributes and bindings for table section wrappers (`header`, `items`, `foot`).
   * Serves as a polymorphic extension point for derived table constructors such as TableFlex.
   *
   * Вычисляемые HTML-атрибуты и привязки для обёрток секций таблицы (`header`, `items`, `foot`).
   * Служит полиморфной точкой расширения для производных конструкторов таблиц, таких как TableFlex.
   * @returns HTML attributes and bindings object / объект HTML-атрибутов и привязок
   */
  get bindsSection(): ConstrBind {
    return {}
  }

  /**
   * Returns the HTML tag for the table.
   *
   * Возвращает HTML-тег для таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  get tag(): string {
    return 'table'
  }

  /**
   * Returns the HTML tag for the table caption.
   *
   * Возвращает HTML-тег для подписи таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  get tagCaption(): string {
    return 'caption'
  }

  /**
   * Returns the HTML tag for the table col.
   *
   * Возвращает HTML-тег для col таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  get tagCol(): string {
    return 'col'
  }

  /**
   * Returns the HTML tag for the table colgroup.
   *
   * Возвращает HTML-тег для colgroup таблицы.
   * @returns HTML tag name or undefined / имя HTML-тега или undefined
   */
  get tagColgroup(): string | undefined {
    return 'colgroup'
  }

  /**
   * Returns the HTML tag for the table foot.
   *
   * Возвращает HTML-тег для подвала таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  get tagFoot(): string {
    return 'tfoot'
  }

  /**
   * Returns the HTML tag for the table header.
   *
   * Возвращает HTML-тег для шапки таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  get tagHeader(): string {
    return 'thead'
  }

  /**
   * Returns the HTML tag for the table items.
   *
   * Возвращает HTML-тег для элементов таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  get tagItems(): string {
    return 'tbody'
  }

  /**
   * Returns the HTML tag for a virtual scroll spacer row.
   *
   * Возвращает HTML-тег для строки-распорки виртуальной прокрутки.
   * @returns HTML tag name / имя HTML-тега
   */
  get tagSpacer(): string {
    return 'tr'
  }

  /**
   * Returns the inner cell HTML tag for a virtual scroll spacer row, or undefined when none is required.
   *
   * Возвращает HTML-тег внутренней ячейки строки-распорки виртуальной прокрутки или undefined, если она не нужна.
   * @returns HTML tag name or undefined / имя HTML-тега или undefined
   */
  get tagSpacerCell(): string | undefined {
    return 'td'
  }

  /**
   * Returns row totals for `aria-rowcount` and `aria-rowindex` while virtualization keeps only a window of rows
   * in the DOM. Structural slots render rows the table cannot count, so nothing is returned for them.
   *
   * Возвращает количества строк для `aria-rowcount` и `aria-rowindex`, пока виртуализация держит в DOM только окно
   * строк. Структурные слоты рендерят строки, которые таблица не может посчитать, поэтому для них ничего не возвращается.
   * @returns row totals or undefined / количества строк или undefined
   */
  getAriaRows(): TableAriaRows | undefined {
    if (
      this.slots?.body
      || this.slots?.header
      || this.slots?.items
      || this.slots?.foot
      || !this.callInstanceBoolean('virtual', item => item.isActive())
    ) {
      return undefined
    }

    const header = isFilled(this.props.header) ? toArray(this.props.header).length : 0
    const items = this.callInstanceArray('pagination', item => item.list).length
    const foot = isFilled(this.props.foot) ? toArray(this.props.foot).length : 0

    return {
      count: header + items + foot,
      header,
      items
    }
  }

  /**
   * Returns the CSS custom property that holds the least width of a flexible column. A native table sizes its
   * columns by content, so it has none; CSS Grid based tables override this.
   *
   * Возвращает CSS-переменную с наименьшей шириной гибкой колонки. Обычная таблица сама подбирает ширину колонок
   * по содержимому, поэтому переменной нет; таблицы на CSS Grid переопределяют этот метод.
   * @returns custom property name or undefined / имя переменной или undefined
   */
  protected getColumnMinimumWidthProperty(): string | undefined {
    return undefined
  }
}
