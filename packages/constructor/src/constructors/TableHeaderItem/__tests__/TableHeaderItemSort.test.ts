// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { createApp, createSSRApp, defineComponent, h, nextTick, provide, reactive, ref } from 'vue'
import { renderToString } from '@vue/server-renderer'
import type { ConstrBind, SortColumnItem, SortDir } from '@dxtmisha/functional'

import type { SortColumn } from '../../../types/sortTypes'
import type { ChipPropsBasic } from '../../Chip'
import { TableHeaderItemSort } from '../TableHeaderItemSort'
import type { TableHeaderItemProps } from '../props'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(cleanup => cleanup())
  vi.restoreAllMocks()
})

describe('TableHeaderItemSort', () => {
  describe('Static predicate guard', () => {
    it('should return true only when showSort is truthy and isFoot is not true', () => {
      expect(TableHeaderItemSort.is()).toBe(false)
      expect(TableHeaderItemSort.is({})).toBe(false)
      expect(TableHeaderItemSort.is({ showSort: false })).toBe(false)
      expect(TableHeaderItemSort.is({ showSort: true })).toBe(true)
      expect(TableHeaderItemSort.is({ showSort: true, isFoot: true })).toBe(false)
    })

    it('should preserve exact public method and getter types', () => {
      const sort = new TableHeaderItemSort({ index: 'price', showSort: true })

      expectTypeOf(TableHeaderItemSort.is({ showSort: true })).toEqualTypeOf<boolean>()
      expectTypeOf(sort.column).toEqualTypeOf<string>()
      expectTypeOf(sort.dir).toEqualTypeOf<SortDir | undefined>()
      expectTypeOf(sort.item).toEqualTypeOf<SortColumnItem>()
      expectTypeOf(sort.isSorted()).toEqualTypeOf<boolean>()
      expectTypeOf(sort.getSortColumn()).toEqualTypeOf<string>()
      expectTypeOf(sort.chipExtra()).toEqualTypeOf<Partial<ConstrBind<ChipPropsBasic>>>()
      expectTypeOf(sort.onSort).toEqualTypeOf<() => void>()
    })
  })

  describe('Column, direction, item, and isSorted resolution', () => {
    it('should resolve string index, numeric 0 index, and undefined index without falsy zero loss', () => {
      const stringSort = new TableHeaderItemSort({ index: 'column_key' })
      expect(stringSort.column).toBe('column_key')

      const zeroSort = new TableHeaderItemSort({ index: 0, sortColumn: 0, sortDir: 'asc' })
      expect(zeroSort.column).toBe('0')
      expect(zeroSort.getSortColumn()).toBe('0')
      expect(zeroSort.dir).toBe('asc')
      expect(zeroSort.item).toEqual({ column: '0', dir: 'asc' })
      expect(zeroSort.isSorted()).toBe(true)

      const emptySort = new TableHeaderItemSort({ sortDir: 'asc' })
      expect(emptySort.column).toBe('')
      expect(emptySort.getSortColumn()).toBe('')
      expect(emptySort.isSorted()).toBe(false)

      const zeroMismatchSort = new TableHeaderItemSort({ sortColumn: 0, sortDir: 'asc' })
      expect(zeroMismatchSort.column).toBe('')
      expect(zeroMismatchSort.getSortColumn()).toBe('0')
      expect(zeroMismatchSort.isSorted()).toBe(false)

      const emptyStringSort = new TableHeaderItemSort({ index: '', sortColumn: '', sortDir: 'asc' })
      expect(emptyStringSort.column).toBe('')
      expect(emptyStringSort.getSortColumn()).toBe('')
      expect(emptyStringSort.isSorted()).toBe(false)
    })

    it('should handle Unicode and multilingual column index keys without mutation', () => {
      const props: TableHeaderItemProps = {
        index: 'Nguyễn_колонка_🚀',
        sortColumn: 'Nguyễn_колонка_🚀',
        sortDir: 'desc'
      }
      const snapshot = { ...props }
      const sort = new TableHeaderItemSort(props)

      expect(sort.column).toBe('Nguyễn_колонка_🚀')
      expect(sort.getSortColumn()).toBe('Nguyễn_колонка_🚀')
      expect(sort.isSorted()).toBe(true)
      expect(sort.item).toEqual({ column: 'Nguyễn_колонка_🚀', dir: 'desc' })
      expect(props).toEqual(snapshot)
    })

    it('should evaluate isSorted across matching, mismatching, and missing sortDir props', () => {
      const unsorted = new TableHeaderItemSort({
        index: 'title',
        sortColumn: 'author',
        sortDir: 'asc'
      })
      expect(unsorted.isSorted()).toBe(false)

      const sorted = new TableHeaderItemSort({
        index: 'title',
        sortColumn: 'title',
        sortDir: 'asc'
      })
      expect(sorted.isSorted()).toBe(true)

      const noDir = new TableHeaderItemSort({
        index: 'title',
        sortColumn: 'title'
      })
      expect(noDir.isSorted()).toBe(false)
    })

    it('should prioritize explicit/injected refs over props and react to ref updates', () => {
      const sortColumnRef = ref<SortColumn | undefined>('author')
      const sortDirRef = ref<SortDir | undefined>('desc')
      const props = reactive<TableHeaderItemProps>({
        index: 'title',
        sortColumn: 'title',
        sortDir: 'asc'
      })

      const sort = new TableHeaderItemSort(props, undefined, sortColumnRef, sortDirRef)
      expect(sort.getSortColumn()).toBe('author')
      expect(sort.dir).toBe('desc')
      expect(sort.isSorted()).toBe(false)

      sortColumnRef.value = 'title'
      expect(sort.isSorted()).toBe(true)
      expect(sort.item).toEqual({ column: 'title', dir: 'desc' })

      sortColumnRef.value = undefined
      sortDirRef.value = undefined
      expect(sort.getSortColumn()).toBe('title')
      expect(sort.dir).toBe('asc')
      expect(sort.isSorted()).toBe(true)

      // Explicit empty string in sortColumnRef overrides props.sortColumn instead of falling back
      sortColumnRef.value = ''
      expect(sort.getSortColumn()).toBe('')
      expect(sort.isSorted()).toBe(false)
    })

    it('should inject sortColumn and sortDir when instantiated inside Vue setup()', async () => {
      const host = document.createElement('div')
      document.body.appendChild(host)
      cleanups.push(() => host.remove())

      const providedColumn = ref<SortColumn | undefined>('price')
      const providedDir = ref<SortDir | undefined>('asc')
      let capturedSort!: TableHeaderItemSort

      const Child = defineComponent({
        setup() {
          capturedSort = new TableHeaderItemSort({ index: 'price' })
          return () => h('span', capturedSort.dir ?? 'none')
        }
      })

      const Parent = defineComponent({
        setup() {
          provide('sortColumn', providedColumn)
          provide('sortDir', providedDir)
          return () => h(Child)
        }
      })

      const app = createApp(Parent)
      app.mount(host)
      cleanups.push(() => app.unmount())
      await nextTick()

      expect(capturedSort.getSortColumn()).toBe('price')
      expect(capturedSort.dir).toBe('asc')
      expect(capturedSort.isSorted()).toBe(true)
    })

    it('should fall back cleanly to props inside setup() when sortColumn/sortDir are not provided', async () => {
      const host = document.createElement('div')
      document.body.appendChild(host)
      cleanups.push(() => host.remove())

      let capturedSort!: TableHeaderItemSort

      const Comp = defineComponent({
        setup() {
          capturedSort = new TableHeaderItemSort({
            index: 'age',
            sortColumn: 'age',
            sortDir: 'desc'
          })
          return () => h('span', capturedSort.dir ?? 'none')
        }
      })

      const app = createApp(Comp)
      app.mount(host)
      cleanups.push(() => app.unmount())
      await nextTick()

      expect(capturedSort.getSortColumn()).toBe('age')
      expect(capturedSort.dir).toBe('desc')
      expect(capturedSort.isSorted()).toBe(true)
    })

    it('should isolate active state across multiple column instances sharing provided refs', () => {
      const sharedColumn = ref<SortColumn | undefined>('name')
      const sharedDir = ref<SortDir | undefined>('asc')

      const colName = new TableHeaderItemSort({ index: 'name', showSort: true }, undefined, sharedColumn, sharedDir)
      const colAge = new TableHeaderItemSort({ index: 'age', showSort: true }, undefined, sharedColumn, sharedDir)

      expect(colName.isSorted()).toBe(true)
      expect(colAge.isSorted()).toBe(false)
      expect(colName.chipExtra().selected).toBe(true)
      expect(colAge.chipExtra().selected).toBeUndefined()
      expect(colName.chipExtra().ariaLabel).toBe('name')
      expect(colAge.chipExtra().ariaLabel).toBe('age')

      sharedColumn.value = 'age'
      sharedDir.value = 'desc'

      expect(colName.isSorted()).toBe(false)
      expect(colAge.isSorted()).toBe(true)
      expect(colAge.chipExtra().icon).toEqual({
        icon: undefined,
        iconActive: undefined,
        active: true
      })
    })
  })

  describe('chipExtra and 3-state onSort emission cycle', () => {
    it('should return unsorted and sorted (asc/desc) chipExtra bindings with ariaLabel and disabled state', () => {
      const props = reactive<TableHeaderItemProps>({
        index: 'title',
        sortColumn: 'author',
        iconSort: 'sort-default',
        iconArrowUp: 'custom-up',
        iconArrowDown: 'custom-down'
      })
      const sort = new TableHeaderItemSort(props)

      expect(sort.chipExtra()).toEqual({
        ariaLabel: 'title',
        icon: 'sort-default',
        onClick: sort.onSort
      })

      props.label = 'Title Header'
      props.sortColumn = 'title'
      props.sortDir = 'asc'
      expect(sort.chipExtra()).toEqual({
        ariaLabel: 'Title Header',
        icon: {
          icon: 'custom-up',
          iconActive: 'custom-down',
          active: false
        },
        selected: true,
        onClick: sort.onSort
      })

      props.label = 0
      props.disabled = true
      props.sortDir = 'desc'
      expect(sort.chipExtra()).toEqual({
        ariaLabel: '0',
        disabled: true,
        icon: {
          icon: 'custom-up',
          iconActive: 'custom-down',
          active: true
        },
        selected: true,
        onClick: sort.onSort
      })
    })

    it('should ignore onSort when disabled or when column index is empty', () => {
      const emitted: SortColumnItem[] = []
      const emit = (event: 'sort', item: SortColumnItem) => {
        if (event === 'sort') {
          emitted.push(item)
        }
      }

      const disabledSort = new TableHeaderItemSort(
        {
          index: 'price',
          showSort: true,
          disabled: true
        },
        emit
      )
      disabledSort.onSort()
      expect(emitted).toEqual([])

      const emptyColumnSort = new TableHeaderItemSort(
        {
          showSort: true
        },
        emit
      )
      emptyColumnSort.onSort()
      expect(emitted).toEqual([])
      expect('ariaLabel' in emptyColumnSort.chipExtra()).toBe(false)

      const whitespaceLabelSort = new TableHeaderItemSort({
        index: 'price',
        label: '   ',
        showSort: true
      })
      expect(whitespaceLabelSort.chipExtra().ariaLabel).toBe('price')
    })

    it('should emit sort events in full 3-state cycle (undefined -> asc -> desc -> undefined) including numeric 0 column', () => {
      const emitted: SortColumnItem[] = []
      const props = reactive<TableHeaderItemProps>({
        index: 0
      })
      const sort = new TableHeaderItemSort(
        props,
        (event, item) => {
          if (event === 'sort') {
            emitted.push(item)
          }
        }
      )

      // Unsorted -> asc
      sort.onSort()
      expect(emitted[0]).toEqual({ column: '0', dir: 'asc' })

      // asc -> desc
      props.sortColumn = 0
      props.sortDir = 'asc'
      sort.onSort()
      expect(emitted[1]).toEqual({ column: '0', dir: 'desc' })

      // desc -> undefined
      props.sortDir = 'desc'
      sort.onSort()
      expect(emitted[2]).toEqual({ column: undefined, dir: undefined })

      // Another column sorted -> clicking this column starts at asc
      props.sortColumn = 'other'
      props.sortDir = 'desc'
      sort.onSort()
      expect(emitted[3]).toEqual({ column: '0', dir: 'asc' })
    })

    it('should support minimal plain props, icon bind objects, detached onClick, missing emits, and invalid runtime dir fallback', () => {
      const minimalSort = new TableHeaderItemSort({
        index: 'price',
        showSort: true
      })

      expect(minimalSort.chipExtra()).toEqual({
        ariaLabel: 'price',
        icon: undefined,
        onClick: minimalSort.onSort
      })
      // Invoking onSort without emits callback must not throw
      expect(() => minimalSort.onSort()).not.toThrow()

      const emitted: SortColumnItem[] = []
      const sort = new TableHeaderItemSort(
        {
          index: 'price',
          sortColumn: 'price',
          sortDir: 'asc',
          iconArrowUp: { icon: 'up', turn: true },
          iconArrowDown: { icon: 'down', overlay: true }
        },
        (event, item) => {
          if (event === 'sort') {
            emitted.push(item)
          }
        }
      )

      const extra = sort.chipExtra()
      expect(extra.icon).toEqual({ icon: 'up', turn: true })

      const descSort = new TableHeaderItemSort(
        {
          index: 'price',
          sortColumn: 'price',
          sortDir: 'desc',
          iconArrowUp: { icon: 'up', turn: true },
          iconArrowDown: { icon: 'down', overlay: true }
        }
      )
      expect(descSort.chipExtra().icon).toEqual({ icon: 'down', overlay: true })

      // Detached onClick callback must retain instance context
      const detachedClick = extra.onClick as (() => void) | undefined
      detachedClick?.()
      expect(emitted[0]).toEqual({ column: 'price', dir: 'desc' })

      // Unexpected runtime sortDir resets safely to 'asc'
      const invalidDirSort = new TableHeaderItemSort(
        {
          index: 'price',
          sortColumn: 'price',
          sortDir: 'invalid' as unknown as SortDir
        },
        (event, item) => {
          if (event === 'sort') {
            emitted.push(item)
          }
        }
      )
      invalidDirSort.onSort()
      expect(emitted[1]).toEqual({ column: 'price', dir: 'asc' })
    })

    it('should render deterministically in SSR without accessing browser globals', async () => {
      const SsrApp = defineComponent({
        setup() {
          const sort = new TableHeaderItemSort({
            index: 'price',
            showSort: true,
            sortColumn: 'price',
            sortDir: 'desc'
          })

          return () => h(
            'th',
            {
              'data-column': sort.column,
              'data-sorted': String(sort.isSorted()),
              'data-dir': sort.dir
            },
            sort.getSortColumn()
          )
        }
      })

      const html = await renderToString(createSSRApp(SsrApp))
      expect(html).toContain('data-column="price"')
      expect(html).toContain('data-sorted="true"')
      expect(html).toContain('data-dir="desc"')
      expect(html).toContain('>price</th>')
    })
  })
})
