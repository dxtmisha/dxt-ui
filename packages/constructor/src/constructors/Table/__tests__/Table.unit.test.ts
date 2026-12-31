// @vitest-environment jsdom
import './testWarnings'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import {
  DesignComponents,
  DesignName,
  type ConstrBind,
  type ConstrEmit
} from '@dxtmisha/functional'

import { CaptionInclude } from '../../../classes/CaptionInclude'
import { PaginationInclude } from '../../../classes/PaginationInclude'
import { SearchInclude } from '../../../classes/SearchInclude'
import { StickyInclude } from '../../../classes/StickyInclude'
import { TableRecordInclude } from '../../TableRecord'
import { Table, type TableConstructors } from '../Table'
import { TableColumns } from '../TableColumns'
import { TableSort } from '../TableSort'
import { TableStickyRows } from '../TableStickyRows'
import { TableStickyRowsHolder } from '../TableStickyRowsHolder'
import { TableStickyRowsLayout } from '../TableStickyRowsLayout'
import { TableVirtual } from '../TableVirtual'
import { TableVirtualBlocks } from '../TableVirtualBlocks'
import { TableVirtualColumns } from '../TableVirtualColumns'
import { TableVirtualHeights } from '../TableVirtualHeights'
import { TableVirtualScrollAnchor } from '../TableVirtualScrollAnchor'
import { TableVirtualSticky } from '../TableVirtualSticky'
import { TableVirtualViewport } from '../TableVirtualViewport'
import { TableVirtualWindow } from '../TableVirtualWindow'
import { defaultsTable, type TableProps } from '../props'
import type { TableComponents, TableEmits, TableSlots } from '../types'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('Table (Unit)', () => {
  const naming = new DesignName('d1.table')

  it('should expose default semantic HTML tags and empty binds object', () => {
    const scope = effectScope()
    const element = ref<HTMLElement>()

    scope.run(() => {
      const table = new Table({}, element, naming)

      expect(table.binds).toEqual({})
      expect(table.tag).toBe('table')
      expect(table.tagCaption).toBe('caption')
      expect(table.tagCol).toBe('col')
      expect(table.tagColgroup).toBe('colgroup')
      expect(table.tagFoot).toBe('tfoot')
      expect(table.tagHeader).toBe('thead')
      expect(table.tagItems).toBe('tbody')
      expect(table.tagSpacer).toBe('tr')
      expect(table.tagSpacerCell).toBe('td')
      expect(table.headerElement.value).toBeUndefined()
      expect(table.itemsElement.value).toBeUndefined()
      expect(defaultsTable).toEqual({
        page: 1,
        stickyScrollBottom: true
      })
      expect('lazy' in defaultsTable).toBe(false)
    })

    scope.stop()
  })

  it('should eagerly initialize sort while keeping caption, columns, pagination, search, sticky, and tableRecord lazy', () => {
    const scope = effectScope()
    const element = ref<HTMLElement>()

    scope.run(() => {
      const table = new Table({}, element, naming)

      expect(table.hasInstance('sort')).toBe(true)
      expect(table.hasInstance('sticky')).toBe(false)
      expect(table.hasInstance('stickyRows')).toBe(false)
      expect(table.hasInstance('stickyRowsHolder')).toBe(false)
      expect(table.hasInstance('stickyRowsLayout')).toBe(false)
      expect(table.hasInstance('caption')).toBe(false)
      expect(table.hasInstance('columns')).toBe(false)
      expect(table.hasInstance('pagination')).toBe(false)
      expect(table.hasInstance('search')).toBe(false)
      expect(table.hasInstance('tableRecord')).toBe(false)
      expect(table.hasInstance('virtual')).toBe(false)
      expect(table.hasInstance('virtualBlocks')).toBe(false)
      expect(table.hasInstance('virtualColumns')).toBe(false)
      expect(table.hasInstance('virtualHeights')).toBe(false)
      expect(table.hasInstance('virtualScrollAnchor')).toBe(false)
      expect(table.hasInstance('virtualSticky')).toBe(false)
      expect(table.hasInstance('virtualViewport')).toBe(false)
      expect(table.hasInstance('virtualWindow')).toBe(false)

      // canCreate guards block instantiation when corresponding props/slots/components are absent
      expect(table.callInstanceArray('caption', item => item.render())).toEqual([])
      expect(table.callInstanceArray('columns', item => item.list)).toEqual([])
      expect(table.callInstanceArray('pagination', item => item.list)).toEqual([])
      expect(table.callInstance('tableRecord', item => item.getKey('k'))).toBeUndefined()

      expect(table.hasInstance('caption')).toBe(false)
      expect(table.hasInstance('columns')).toBe(false)
      expect(table.hasInstance('pagination')).toBe(false)
      expect(table.hasInstance('tableRecord')).toBe(false)
    })

    scope.stop()
  })

  it('should instantiate caption, columns, pagination, search, and tableRecord on demand when canCreate conditions are met', () => {
    const scope = effectScope()
    const element = ref<HTMLElement>()
    const components = new DesignComponents<TableComponents, TableProps>({
      tableRecord: { name: 'StubTableRecord' }
    })
    const slots: TableSlots = {
      caption: () => 'Caption Slot'
    }
    const props = reactive<TableProps>({
      columns: ['id', 'name'],
      list: [
        { id: 2, name: 'Bob' },
        { id: 1, name: 'Alice' }
      ],
      sort: 'name',
      sortDir: 'asc'
    })

    scope.run(() => {
      const table = new Table(props, element, naming, components, slots)

      expect(table.callInstanceArray('caption', item => item.render())).toHaveLength(1)
      expect(table.hasInstance('caption')).toBe(true)

      expect(table.callInstanceArray('columns', item => item.list)).toEqual(['id', 'name'])
      expect(table.hasInstance('columns')).toBe(true)

      expect(
        table.callInstanceArray('pagination', item => item.list).map(item => (item as { name: string }).name)
      ).toEqual(['Alice', 'Bob'])
      expect(table.hasInstance('pagination')).toBe(true)
      expect(table.hasInstance('search')).toBe(true)

      expect(table.callInstance('tableRecord', item => item.getKey('fallback', { index: 'row-1' }))).toBe('row-1')
      expect(table.hasInstance('tableRecord')).toBe(true)
      expect(table.hasInstance('virtual')).toBe(false)
    })

    scope.stop()
  })

  it('should bypass SearchInclude list formatting when search is inactive and instantiate virtual only above 64 rows', () => {
    const scope = effectScope()
    const element = ref<HTMLElement>()
    const rows = Array.from({ length: 120 }, (_, index) => ({ id: index, name: `User ${index}` }))
    const props = reactive<TableProps>({
      columns: ['id', 'name'],
      list: rows
    })

    scope.run(() => {
      const table = new Table(props, element, naming)
      const searchListGetterSpy = vi.spyOn(table.i('search'), 'list', 'get')

      expect(table.callInstanceArray('pagination', item => item.list)).toHaveLength(120)
      expect(searchListGetterSpy).not.toHaveBeenCalled()

      expect(table.callInstance('virtual', item => item.isActive())).toBe(true)
      expect(table.hasInstance('virtual')).toBe(true)
    })

    scope.stop()
  })

  it('should pass stickyEnable as strict Boolean(props.headerTop) into StickyInclude', () => {
    const scope = effectScope()
    const element = ref<HTMLElement>()
    const props = reactive<TableProps>({
      stickyScrollBottom: true
    })

    let receivedStickyProps: (() => Readonly<{ stickyScrollBottom?: boolean, stickyEnable?: boolean }>) | undefined

    class SpySticky extends StickyInclude {
      constructor(...parameters: ConstructorParameters<typeof StickyInclude>) {
        super(...parameters)
        receivedStickyProps = parameters[0] as () => Readonly<{ stickyScrollBottom?: boolean, stickyEnable?: boolean }>
      }
    }

    scope.run(() => {
      const table = new Table(
        props,
        element,
        naming,
        undefined,
        undefined,
        undefined,
        { sticky: SpySticky as unknown as typeof StickyInclude }
      )

      expect(table.hasInstance('sticky')).toBe(false)
      table.i('sticky')
      expect(table.hasInstance('sticky')).toBe(true)

      expect(receivedStickyProps).toBeTypeOf('function')
      expect(receivedStickyProps?.()).toEqual({
        stickyScrollBottom: true,
        stickyEnable: false
      })

      props.headerTop = true
      expect(receivedStickyProps?.()).toEqual({
        stickyScrollBottom: true,
        stickyEnable: true
      })

      props.stickyScrollBottom = false
      props.headerTop = false
      expect(receivedStickyProps?.()).toEqual({
        stickyScrollBottom: false,
        stickyEnable: false
      })
    })

    scope.stop()
  })

  it('should support DI overrides for all 18 TableConstructors entries', () => {
    const scope = effectScope()
    const element = ref<HTMLElement>()
    const emits = vi.fn() as unknown as ConstrEmit<TableEmits>
    const components = new DesignComponents<TableComponents, TableProps>({
      tableRecord: { name: 'StubTableRecord' }
    })
    const props = reactive<TableProps>({
      caption: 'DI Caption',
      columns: ['id'],
      list: [{ id: 1 }]
    })

    class CustomCaption extends CaptionInclude {}
    class CustomColumns extends TableColumns {}
    class CustomPagination<T> extends PaginationInclude<T> {}
    class CustomSearch extends SearchInclude {}
    class CustomSort<T> extends TableSort<T> {}
    class CustomSticky extends StickyInclude {}
    class CustomStickyRows extends TableStickyRows {}
    class CustomStickyRowsHolder extends TableStickyRowsHolder {}
    class CustomStickyRowsLayout extends TableStickyRowsLayout {}
    class CustomTableRecord extends TableRecordInclude {}
    class CustomVirtual extends TableVirtual {}
    class CustomVirtualBlocks extends TableVirtualBlocks {}
    class CustomVirtualColumns extends TableVirtualColumns {}
    class CustomVirtualHeights extends TableVirtualHeights {}
    class CustomVirtualScrollAnchor extends TableVirtualScrollAnchor {}
    class CustomVirtualSticky extends TableVirtualSticky {}
    class CustomVirtualViewport extends TableVirtualViewport {}
    class CustomVirtualWindow extends TableVirtualWindow {}

    const overrides: Partial<TableConstructors> = {
      caption: CustomCaption,
      columns: CustomColumns,
      pagination: CustomPagination,
      search: CustomSearch,
      sort: CustomSort,
      sticky: CustomSticky,
      stickyRows: CustomStickyRows,
      stickyRowsHolder: CustomStickyRowsHolder,
      stickyRowsLayout: CustomStickyRowsLayout,
      tableRecord: CustomTableRecord,
      virtual: CustomVirtual,
      virtualBlocks: CustomVirtualBlocks,
      virtualColumns: CustomVirtualColumns,
      virtualHeights: CustomVirtualHeights,
      virtualScrollAnchor: CustomVirtualScrollAnchor,
      virtualSticky: CustomVirtualSticky,
      virtualViewport: CustomVirtualViewport,
      virtualWindow: CustomVirtualWindow
    }

    scope.run(() => {
      const table = new Table(props, element, naming, components, undefined, emits, overrides)

      expect(table.i('caption')).toBeInstanceOf(CustomCaption)
      expect(table.i('columns')).toBeInstanceOf(CustomColumns)
      expect(table.i('pagination')).toBeInstanceOf(CustomPagination)
      expect(table.i('search')).toBeInstanceOf(CustomSearch)
      expect(table.i('sort')).toBeInstanceOf(CustomSort)
      expect(table.i('sticky')).toBeInstanceOf(CustomSticky)
      expect(table.i('stickyRows')).toBeInstanceOf(CustomStickyRows)
      expect(table.i('stickyRowsHolder')).toBeInstanceOf(CustomStickyRowsHolder)
      expect(table.i('stickyRowsLayout')).toBeInstanceOf(CustomStickyRowsLayout)
      expect(table.i('tableRecord')).toBeInstanceOf(CustomTableRecord)
      expect(table.i('virtual')).toBeInstanceOf(CustomVirtual)
      expect(table.i('virtualBlocks')).toBeInstanceOf(CustomVirtualBlocks)
      expect(table.i('virtualColumns')).toBeInstanceOf(CustomVirtualColumns)
      expect(table.i('virtualHeights')).toBeInstanceOf(CustomVirtualHeights)
      expect(table.i('virtualScrollAnchor')).toBeInstanceOf(CustomVirtualScrollAnchor)
      expect(table.i('virtualSticky')).toBeInstanceOf(CustomVirtualSticky)
      expect(table.i('virtualViewport')).toBeInstanceOf(CustomVirtualViewport)
      expect(table.i('virtualWindow')).toBeInstanceOf(CustomVirtualWindow)
    })

    scope.stop()
  })

  it('should allow polymorphic subclass overrides (TableFlex pattern) for tag* and binds', () => {
    class PolymorphicFlexTable extends Table {
      override get binds(): ConstrBind {
        return {
          ...super.binds,
          role: 'table'
        }
      }

      override get tag(): string {
        return 'div'
      }

      override get tagCaption(): string {
        return 'div'
      }

      override get tagColgroup(): string | undefined {
        return undefined
      }

      override get tagHeader(): string {
        return 'div'
      }

      override get tagFoot(): string {
        return 'div'
      }

      override get tagItems(): string {
        return 'div'
      }
    }

    const scope = effectScope()
    const element = ref<HTMLElement>()

    scope.run(() => {
      const flexTable = new PolymorphicFlexTable({ caption: 'Flex Title' }, element, naming)

      expect(flexTable.binds).toEqual({ role: 'table' })
      expect(flexTable.tag).toBe('div')
      expect(flexTable.tagCaption).toBe('div')
      expect(flexTable.tagColgroup).toBeUndefined()
      expect(flexTable.tagHeader).toBe('div')
      expect(flexTable.tagFoot).toBe('div')
      expect(flexTable.tagItems).toBe('div')

      const captionNodes = flexTable.i('caption').render()
      expect(captionNodes).toHaveLength(1)
      expect(captionNodes[0]?.type).toBe('div')
    })

    scope.stop()
  })

  it('should keep position: sticky and top: auto on [data-sticky-header] for WebKit thead stacking', () => {
    const styleSource = readFileSync(resolve(__dirname, '../style.scss'), 'utf8')
    const match = styleSource.match(/&\[data-sticky-header\]\s*\{([^}]*)\}/)

    expect(match).not.toBeNull()
    expect(match?.[1]).toMatch(/position:\s*sticky\s*;/)
    expect(match?.[1]).toMatch(/top:\s*auto\s*;/)
    expect(match?.[1]).not.toMatch(/position:\s*relative\s*;/)
  })

  it('checks virtual helpers lazily against the current page size and threshold', ({ onTestFinished }) => {
    const scope = effectScope()
    onTestFinished(() => scope.stop())

    scope.run(() => {
      const props = reactive<TableProps>({ lazy: false, virtualThreshold: 2, list: [{ id: 1 }, { id: 2 }] })
      const table = new Table(props, ref<HTMLElement>(), naming)

      expect(table.callInstance('virtualHeights', () => true)).toBeUndefined()
      expect(table.hasInstance('pagination')).toBe(false)

      props.lazy = true
      expect(table.callInstance('virtualHeights', () => true)).toBeUndefined()
      props.virtualThreshold = 1
      expect(table.callInstance('virtualHeights', () => true)).toBe(true)
      expect(table.callInstance('virtualColumns', () => true)).toBe(true)

      props.list = []
      expect(table.callInstance('virtualBlocks', () => true)).toBeUndefined()
    })
  })
})
