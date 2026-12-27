// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, effectScope, h, nextTick, reactive, ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'

import { CaptionInclude } from '../../../classes/CaptionInclude'
import { PaginationInclude } from '../../../classes/PaginationInclude'
import { SearchInclude } from '../../../classes/SearchInclude'
import { StickyInclude } from '../../../classes/StickyInclude'
import {
  Table,
  TableColumns,
  TableSort,
  TableStickyRows,
  TableStickyRowsHolder,
  TableStickyRowsLayout,
  TableVirtual,
  TableVirtualBlocks,
  TableVirtualColumns,
  TableVirtualHeights,
  TableVirtualScrollAnchor,
  TableVirtualSticky,
  TableVirtualViewport,
  TableVirtualWindow
} from '../../Table'
import { TableRecordInclude } from '../../TableRecord'
import { TableFlex } from '../TableFlex'
import { defaultsTableFlex, type TableFlexProps } from '../props'
import type { TableFlexComponents } from '../types'

const MockTableFlexRecord = defineComponent({
  name: 'MockTableFlexRecord',
  setup() {
    return () => h('div', { role: 'row' })
  }
})

describe('TableFlex (Logic Orchestrator)', () => {
  const naming = new DesignName('d1.tableFlex')

  function createComponents(overrides: Partial<TableFlexComponents> = {}) {
    return new DesignComponents<TableFlexComponents, TableFlexProps>({
      tableRecord: MockTableFlexRecord,
      ...overrides
    })
  }

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Inheritance, tag overrides, ARIA role="table", and binds', () => {
    it('should extend Table, override tags to div/undefined, and expose role="table"/rowgroup in aria and binds', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TableFlexProps>({})

      scope.run(() => {
        const table = new TableFlex(props, element, naming)

        expect(table).toBeInstanceOf(Table)
        expect(table.aria).toEqual({ role: 'table' })
        expect(table.ariaSection).toEqual({ role: 'rowgroup' })
        expect(table.binds).toEqual({ role: 'table' })
        expect(table.bindsSection).toEqual({ role: 'rowgroup' })
        expect(table.captionId).toBeUndefined()
        expect(table.captionBinds).toEqual({})
        expect(table.tag).toBe('div')
        expect(table.tagCaption).toBe('div')
        expect(table.tagCol).toBe('col')
        expect(table.tagColgroup).toBeUndefined()
        expect(table.tagFoot).toBe('div')
        expect(table.tagHeader).toBe('div')
        expect(table.tagItems).toBe('div')
        expect(table.tagSpacer).toBe('div')
        expect(table.tagSpacerCell).toBeUndefined()

        // Default props contract for flex tables (lazy virtualization enabled by default)
        expect(defaultsTableFlex).toMatchObject({
          lazy: true,
          page: 1,
          stickyScrollBottom: true
        })

        // Returned aria/binds objects must be fresh so external mutation cannot leak across reads
        const firstAria = table.aria
        firstAria['aria-label'] = 'mutated'
        expect(table.aria).toEqual({ role: 'table' })

        const firstAriaSection = table.ariaSection
        firstAriaSection['aria-label'] = 'mutated'
        expect(table.ariaSection).toEqual({ role: 'rowgroup' })

        const firstBinds = table.binds
        firstBinds.id = 'mutated'
        expect(table.binds).toEqual({ role: 'table' })

        const firstBindsSection = table.bindsSection
        firstBindsSection.id = 'mutated'
        expect(table.bindsSection).toEqual({ role: 'rowgroup' })
      })

      scope.stop()
    })

    it('should link captionId, aria-labelledby, and role="caption" for non-decorative captions including 0 and slot', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TableFlexProps>({
        caption: ''
      })

      scope.run(() => {
        const table = new TableFlex(props, element, naming)

        // Empty string caption must not emit dangling aria-labelledby or role="caption"
        expect(table.captionId).toBeUndefined()
        expect(table.captionBinds).toEqual({})
        expect(table.aria).toEqual({ role: 'table' })

        // Non-empty caption links without eagerly instantiating CaptionInclude
        props.caption = 'Sales Summary'
        const captionId = table.captionId
        expect(captionId).toBeTruthy()
        expect(table.hasInstance('caption')).toBe(false)
        expect(table.aria).toEqual({ 'role': 'table', 'aria-labelledby': captionId })
        expect(table.binds).toEqual({ 'role': 'table', 'aria-labelledby': captionId })
        expect(table.captionBinds).toEqual({ id: captionId, role: 'caption' })

        // Returned captionBinds must be fresh
        const mutatedCaptionBinds = table.captionBinds
        mutatedCaptionBinds.role = 'mutated'
        expect(table.captionBinds).toEqual({ id: captionId, role: 'caption' })

        // Falsy numeric 0 is a valid caption
        props.caption = 0
        expect(table.captionId).toBe(captionId)
        expect(table.aria).toEqual({ 'role': 'table', 'aria-labelledby': captionId })
        expect(table.captionBinds).toEqual({ id: captionId, role: 'caption' })

        // Decorative caption must unlink aria-labelledby and omit role="caption"
        props.captionDecorative = true
        expect(table.captionId).toBeUndefined()
        expect(table.captionBinds).toEqual({})
        expect(table.aria).toEqual({ role: 'table' })
        expect(table.binds).toEqual({ role: 'table' })

        // Undefined caption stays unlinked
        props.captionDecorative = false
        props.caption = undefined
        expect(table.captionId).toBeUndefined()
        expect(table.captionBinds).toEqual({})

        // Caption slot activates linkage even without caption prop
        const slottedTable = new TableFlex(
          reactive<TableFlexProps>({}),
          ref<HTMLElement>(),
          naming,
          undefined,
          { caption: () => 'Slot Caption' }
        )
        expect(slottedTable.captionId).toBeTruthy()
        expect(slottedTable.captionId).not.toBe(captionId)
        expect(slottedTable.aria).toEqual({ 'role': 'table', 'aria-labelledby': slottedTable.captionId })
        expect(slottedTable.captionBinds).toEqual({ id: slottedTable.captionId, role: 'caption' })
      })

      scope.stop()
    })
  })

  describe('Lazy instantiation, canCreate guards, and Dependency Injection', () => {
    it('should eagerly initialize sort while keeping optional helpers including sticky lazy until needed', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TableFlexProps>({})

      scope.run(() => {
        const table = new TableFlex(props, element, naming)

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

        // Guarded calls with empty props/components must not allocate disabled helpers
        expect(table.callInstanceArray('caption', item => item.render())).toEqual([])
        expect(table.callInstanceArray('columns', item => item.list)).toEqual([])
        expect(table.callInstanceArray('pagination', item => item.list)).toEqual([])
        expect(table.callInstance('tableRecord', item => item.renderRecord('item-0', []))).toBeUndefined()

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
      })

      scope.stop()
    })

    it('should pass overridden tagCaption ("div") into CaptionInclude when caption prop or slot is provided', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TableFlexProps>({
        caption: 'Flex Table Caption'
      })

      scope.run(() => {
        const table = new TableFlex(props, element, naming)
        expect(table.hasInstance('caption')).toBe(false)

        const rendered = table.callInstanceArray('caption', item => item.render(undefined, table.captionBinds))
        expect(table.hasInstance('caption')).toBe(true)
        expect(rendered).toHaveLength(1)
        expect(rendered[0]?.type).toBe('div')
        expect(rendered[0]?.props?.id).toBe(table.captionId)
        expect(rendered[0]?.props?.role).toBe('caption')
      })

      scope.stop()
    })

    it('should keep virtualColumns uninstantiated on TableFlex even when list exceeds virtualization threshold', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const rows = Array.from({ length: 120 }, (_, index) => ({ id: index, name: `Item ${index}` }))
      const props = reactive<TableFlexProps>({
        columns: ['id', 'name'],
        list: rows
      })

      scope.run(() => {
        const table = new TableFlex(props, element, naming)

        expect(table.callInstance('virtual', item => item.isActive())).toBe(true)
        expect(table.callInstance('virtualColumns', item => item.getWidth('name'))).toBeUndefined()
        expect(table.hasInstance('virtualColumns')).toBe(false)
      })

      scope.stop()
    })

    it('should support DI constructor overrides for all 18 inherited Table dependencies', () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const props = reactive<TableFlexProps>({
        caption: 'Custom',
        columns: ['id', 'name'],
        list: [{ id: 1, name: 'Alice' }]
      })

      class CustomCaptionInclude extends CaptionInclude {}
      class CustomTableColumns extends TableColumns {}
      class CustomPaginationInclude<T> extends PaginationInclude<T> {}
      class CustomSearchInclude extends SearchInclude {}
      class CustomTableSort<T> extends TableSort<T> {}
      class CustomStickyInclude extends StickyInclude {}
      class CustomTableStickyRows extends TableStickyRows {}
      class CustomTableStickyRowsHolder extends TableStickyRowsHolder {}
      class CustomTableStickyRowsLayout extends TableStickyRowsLayout {}
      class CustomTableRecordInclude extends TableRecordInclude {}
      class CustomTableVirtual extends TableVirtual {}
      class CustomTableVirtualBlocks extends TableVirtualBlocks {}
      class CustomTableVirtualColumns extends TableVirtualColumns {}
      class CustomTableVirtualHeights extends TableVirtualHeights {}
      class CustomTableVirtualScrollAnchor extends TableVirtualScrollAnchor {}
      class CustomTableVirtualSticky extends TableVirtualSticky {}
      class CustomTableVirtualViewport extends TableVirtualViewport {}
      class CustomTableVirtualWindow extends TableVirtualWindow {}

      scope.run(() => {
        const table = new TableFlex(
          props,
          element,
          naming,
          createComponents(),
          undefined,
          undefined,
          {
            caption: CustomCaptionInclude,
            columns: CustomTableColumns,
            pagination: CustomPaginationInclude,
            search: CustomSearchInclude,
            sort: CustomTableSort,
            sticky: CustomStickyInclude,
            stickyRows: CustomTableStickyRows,
            stickyRowsHolder: CustomTableStickyRowsHolder,
            stickyRowsLayout: CustomTableStickyRowsLayout,
            tableRecord: CustomTableRecordInclude,
            virtual: CustomTableVirtual,
            virtualBlocks: CustomTableVirtualBlocks,
            virtualColumns: CustomTableVirtualColumns,
            virtualHeights: CustomTableVirtualHeights,
            virtualScrollAnchor: CustomTableVirtualScrollAnchor,
            virtualSticky: CustomTableVirtualSticky,
            virtualViewport: CustomTableVirtualViewport,
            virtualWindow: CustomTableVirtualWindow
          }
        )

        expect(table.i('caption')).toBeInstanceOf(CustomCaptionInclude)
        expect(table.i('columns')).toBeInstanceOf(CustomTableColumns)
        expect(table.i('pagination')).toBeInstanceOf(CustomPaginationInclude)
        expect(table.i('search')).toBeInstanceOf(CustomSearchInclude)
        expect(table.i('sort')).toBeInstanceOf(CustomTableSort)
        expect(table.i('sticky')).toBeInstanceOf(CustomStickyInclude)
        expect(table.i('stickyRows')).toBeInstanceOf(CustomTableStickyRows)
        expect(table.i('stickyRowsHolder')).toBeInstanceOf(CustomTableStickyRowsHolder)
        expect(table.i('stickyRowsLayout')).toBeInstanceOf(CustomTableStickyRowsLayout)
        expect(table.i('tableRecord')).toBeInstanceOf(CustomTableRecordInclude)
        expect(table.i('virtual')).toBeInstanceOf(CustomTableVirtual)
        expect(table.i('virtualBlocks')).toBeInstanceOf(CustomTableVirtualBlocks)
        expect(table.i('virtualColumns')).toBeInstanceOf(CustomTableVirtualColumns)
        expect(table.i('virtualHeights')).toBeInstanceOf(CustomTableVirtualHeights)
        expect(table.i('virtualScrollAnchor')).toBeInstanceOf(CustomTableVirtualScrollAnchor)
        expect(table.i('virtualSticky')).toBeInstanceOf(CustomTableVirtualSticky)
        expect(table.i('virtualViewport')).toBeInstanceOf(CustomTableVirtualViewport)
        expect(table.i('virtualWindow')).toBeInstanceOf(CustomTableVirtualWindow)
      })

      scope.stop()
    })
  })

  describe('Data pipeline (columns, search, sort, pagination) and instance isolation', () => {
    it('should filter by search, sort without mutating input array, paginate, and emit sort updates', async () => {
      const scope = effectScope()
      const element = ref<HTMLElement>()
      const emits = vi.fn()
      const sourceList = [
        { id: 3, name: 'Charlie', score: 10 },
        { id: 1, name: 'Nguyễn', score: 0 },
        { id: 2, name: 'Привет', score: 25 },
        { id: 4, name: 'Alice', score: 15 }
      ]
      const snapshot = sourceList.map(item => ({ ...item }))

      const props = reactive<TableFlexProps>({
        header: { id: 'ID', name: 'Name', score: 'Score' },
        list: sourceList,
        sort: 'score',
        sortDir: 'asc',
        page: 1,
        rows: 2
      })

      await scope.run(async () => {
        const table = new TableFlex(props, element, naming, createComponents(), undefined, emits)

        expect(table.i('columns').list).toEqual(['id', 'name', 'score'])
        expect(table.i('sort').getList().map(item => (item as { score: number }).score)).toEqual([0, 10, 15, 25])
        expect(table.i('pagination').list.map(item => (item as { score: number }).score)).toEqual([0, 10])

        // Page 2
        props.page = 2
        expect(table.i('pagination').list.map(item => (item as { score: number }).score)).toEqual([15, 25])

        // User interactive sort override
        table.i('sort').onSort({ column: 'score', dir: 'desc' })
        expect(emits).toHaveBeenCalledWith('sort', { column: 'score', dir: 'desc' })
        props.page = 1
        expect(table.i('pagination').list.map(item => (item as { score: number }).score)).toEqual([25, 15])

        // External prop change resets user override
        props.sort = 'id'
        props.sortDir = 'asc'
        await nextTick()
        expect(table.i('sort').getList().map(item => (item as { id: number }).id)).toEqual([1, 2, 3, 4])

        // Search filters multilingual records before sort and pagination
        props.search = 'привет'
        await nextTick()
        expect(table.i('pagination').list.map(item => (item as { name: string }).name)).toEqual(['Привет'])

        // Original input list must never be mutated in place
        expect(sourceList).toEqual(snapshot)
      })

      scope.stop()
    })

    it('should isolate state between separate TableFlex instances', () => {
      const scope = effectScope()
      const elementFirst = ref<HTMLElement>()
      const elementSecond = ref<HTMLElement>()
      const propsFirst = reactive<TableFlexProps>({
        columns: ['name'],
        list: [{ name: 'B' }, { name: 'A' }]
      })
      const propsSecond = reactive<TableFlexProps>({
        columns: ['name'],
        list: [{ name: 'B' }, { name: 'A' }]
      })

      scope.run(() => {
        const first = new TableFlex(propsFirst, elementFirst, naming)
        const second = new TableFlex(propsSecond, elementSecond, naming)

        first.i('sort').onSort({ column: 'name', dir: 'asc' })

        expect(first.i('sort').getList().map(item => (item as { name: string }).name)).toEqual(['A', 'B'])
        expect(second.i('sort').getList().map(item => (item as { name: string }).name)).toEqual(['B', 'A'])
        expect(first.headerElement).not.toBe(second.headerElement)
      })

      scope.stop()
    })
  })

  describe('Column widths CSS Grid styles', () => {
    it('should return empty styles and keep columns lazy when columnsWidth is omitted or no columns exist', () => {
      const scope = effectScope()
      const props = reactive<TableFlexProps>({})

      scope.run(() => {
        const table = new TableFlex(props, ref<HTMLElement>(), naming)

        expect(table.styles).toEqual({})
        expect(table.hasInstance('columns')).toBe(false)

        props.columnsWidth = { id: 64 }
        expect(table.styles).toEqual({})
        expect(table.hasInstance('columns')).toBe(false)
      })

      scope.stop()
    })

    it('should map partial, fr, and px columnsWidth into --d1-tableFlex-sys-columns reactively and ignore invalid-only maps', () => {
      const scope = effectScope()
      const props = reactive<TableFlexProps>({
        columns: ['id', 'name', 'role'],
        columnsWidth: {
          id: 64,
          role: '2fr'
        }
      })

      scope.run(() => {
        const table = new TableFlex(props, ref<HTMLElement>(), naming)

        expect(table.styles).toEqual({
          '--d1-tableFlex-sys-columns': '64px minmax(var(--d1-tableFlex-sys-columnMinWidth, 0px), 1fr) minmax(var(--d1-tableFlex-sys-columnMinWidth, 0px), 2fr)'
        })

        // Invalid-only widths emit empty styles
        props.columnsWidth = { id: -20, name: '   ' }
        expect(table.styles).toEqual({})

        // Updating columns re-evaluates track list
        props.columnsWidth = { id: 72, email: '1.5fr' }
        props.columns = ['id', 'email']
        expect(table.styles).toEqual({
          '--d1-tableFlex-sys-columns': '72px minmax(var(--d1-tableFlex-sys-columnMinWidth, 0px), 1.5fr)'
        })

        // Removing columnsWidth clears styles
        props.columnsWidth = undefined
        expect(table.styles).toEqual({})
      })

      scope.stop()
    })

    it('should emit --d1-tableFlex-sys-columnsCount for rowspan headers without columnsWidth and prefer columnsWidth when set', () => {
      const scope = effectScope()
      const props = reactive<TableFlexProps>({
        header: [
          { id: { label: 'ID', rowspan: 2 }, name: { label: 'Profile', colspan: 2 }, role: '*none' },
          { id: '*none', name: 'Name', role: 'Role' }
        ]
      })

      scope.run(() => {
        const table = new TableFlex(props, ref<HTMLElement>(), naming)

        expect(table.styles).toEqual({
          '--d1-tableFlex-sys-columnsCount': '3'
        })

        // Explicit columnsWidth takes precedence
        props.columnsWidth = { id: 64, role: '2fr' }
        expect(table.styles).toEqual({
          '--d1-tableFlex-sys-columns': '64px minmax(var(--d1-tableFlex-sys-columnMinWidth, 0px), 1fr) minmax(var(--d1-tableFlex-sys-columnMinWidth, 0px), 2fr)'
        })
      })

      scope.stop()
    })
  })
})
