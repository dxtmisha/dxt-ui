import { describe, it, expect, expectTypeOf, afterEach, vi } from 'vitest'
import { computed, createSSRApp, defineComponent, effectScope, h, reactive, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import type { SortDir } from '@dxtmisha/functional'
import type { SortColumn, SortPropsInclude } from '../../types/sortTypes'
import { SortInclude } from '../SortInclude'

interface SampleRow {
  'id': number
  'category': string
  'name': string
  'age': number
  'active'?: boolean
  'createdAt'?: Date
  'meta'?: { score?: number | null }
  '0'?: number
  'first name'?: string
}

describe('SortInclude', () => {
  const sampleList: SampleRow[] = [
    { 'id': 3, 'category': 'A', 'name': 'Charlie', 'age': 30, 'active': true, 'createdAt': new Date(2024, 2, 10), 'meta': { score: 20 }, '0': 30, 'first name': 'Charlie' },
    { 'id': 1, 'category': 'B', 'name': 'Alice', 'age': 25, 'active': false, 'createdAt': new Date(2024, 0, 5), 'meta': { score: 0 }, '0': 10, 'first name': 'Alice' },
    { 'id': 4, 'category': 'A', 'name': 'Alice', 'age': 20, 'active': true, 'createdAt': new Date(2024, 5, 1), 'meta': { score: null }, '0': 0, 'first name': 'Beta' },
    { 'id': 2, 'category': 'B', 'name': 'Bob', 'age': 35, 'active': false, 'createdAt': new Date(2024, 1, 15), 'meta': { score: 10 }, '0': 20, 'first name': 'Bob' }
  ]

  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('should return original order when sort column is not specified', () => {
      const props = reactive<SortPropsInclude<SampleRow>>({
        list: sampleList
      })

      const sortInclude = new SortInclude(props)

      expect(sortInclude.isSort()).toBe(false)
      expect(sortInclude.column).toBeUndefined()
      expect(sortInclude.dir).toBe('asc')
      expect(sortInclude.columns.value).toEqual([])
      expect(sortInclude.getList()).toEqual(sampleList)
    })

    it('should sort list by numeric column ascending and string column descending', () => {
      const ascSort = new SortInclude<SampleRow>({
        list: sampleList,
        sort: 'id',
        sortDir: 'asc'
      })

      expect(ascSort.isSort()).toBe(true)
      expect(ascSort.column).toBe('id')
      expect(ascSort.dir).toBe('asc')
      expect(ascSort.getList().map(item => item.id)).toEqual([1, 2, 3, 4])

      const descSort = new SortInclude<SampleRow>({
        list: sampleList,
        sort: 'name',
        sortDir: 'desc'
      })

      expect(descSort.isSort()).toBe(true)
      expect(descSort.column).toBe('name')
      expect(descSort.dir).toBe('desc')
      expect(descSort.getList().map(item => item.name)).toEqual(['Charlie', 'Bob', 'Alice', 'Alice'])
    })

    it('should support multi-column sorting via array and readonly tuple with default sortDir', () => {
      const tupleColumns = ['category', 'name'] as const
      const sortInclude = new SortInclude<SampleRow>({
        list: sampleList,
        sort: tupleColumns,
        sortDir: 'asc'
      })

      expect(sortInclude.isSort()).toBe(true)
      expect(sortInclude.columns.value).toEqual([
        { column: 'category', dir: 'asc' },
        { column: 'name', dir: 'asc' }
      ])
      expect(sortInclude.getList().map(item => item.id)).toEqual([4, 3, 1, 2])
    })

    it('should support prefix indicators (- and +) overriding props.sortDir', () => {
      const sortInclude = new SortInclude<SampleRow>({
        list: sampleList,
        sort: ['-category', '+name'],
        sortDir: 'desc'
      })

      expect(sortInclude.columns.value).toEqual([
        { column: 'category', dir: 'desc' },
        { column: 'name', dir: 'asc' }
      ])
      expect(sortInclude.column).toBe('category')
      expect(sortInclude.dir).toBe('desc')
      expect(sortInclude.getList().map(item => item.id)).toEqual([1, 2, 4, 3])
    })

    it('should support multi-column sorting via object map', () => {
      const sortInclude = new SortInclude<SampleRow>({
        list: sampleList,
        sort: { category: 'asc', age: 'desc' }
      })

      expect(sortInclude.columns.value).toEqual([
        { column: 'category', dir: 'asc' },
        { column: 'age', dir: 'desc' }
      ])
      expect(sortInclude.getList().map(item => item.id)).toEqual([3, 4, 2, 1])
    })

    it('should support targetList array, reactive Ref, ComputedRef, and callback function', () => {
      const fromArray = new SortInclude<SampleRow>({ sort: 'age', sortDir: 'asc' }, sampleList)
      expect(fromArray.getList().map(item => item.age)).toEqual([20, 25, 30, 35])

      const fromCallback = new SortInclude<SampleRow>({ sort: 'age', sortDir: 'desc' }, () => sampleList)
      expect(fromCallback.getList().map(item => item.age)).toEqual([35, 30, 25, 20])

      const listRef = ref<SampleRow[]>([sampleList[0]!, sampleList[1]!])
      const fromRef = new SortInclude<SampleRow>({ sort: 'id', sortDir: 'asc' }, listRef)
      expect(fromRef.getList().map(item => item.id)).toEqual([1, 3])

      listRef.value = [...sampleList]
      expect(fromRef.getList().map(item => item.id)).toEqual([1, 2, 3, 4])

      const listComputed = computed(() => listRef.value.filter(item => item.category === 'A'))
      const fromComputed = new SortInclude<SampleRow>({ sort: 'id', sortDir: 'desc' }, listComputed)
      expect(fromComputed.getList().map(item => item.id)).toEqual([4, 3])
    })

    it('should support custom sortFunction and multi-column tie breaking when returning 0', () => {
      const sortInclude = new SortInclude<SampleRow>({
        list: sampleList,
        sort: ['category', 'id'],
        sortFunction: (itemFirst, itemSecond, column, dir) => {
          const factor = dir === 'desc' ? -1 : 1
          if (column === 'category') {
            return itemFirst.category.localeCompare(itemSecond.category) * factor
          }

          return (itemFirst.id - itemSecond.id) * factor
        }
      })

      expect(sortInclude.getList().map(item => item.id)).toEqual([3, 4, 1, 2])
    })

    it('should prioritize constructor sort and sortDir over props and react to Ref/ComputedRef/callback updates', () => {
      const props = reactive<SortPropsInclude<SampleRow>>({
        list: sampleList,
        sort: 'name',
        sortDir: 'asc'
      })
      const sortRef = ref<SortColumn | undefined>('age')
      const sortDirRef = ref<SortDir | undefined>('desc')

      const sortInclude = new SortInclude(props, undefined, sortRef, sortDirRef)

      expect(sortInclude.column).toBe('age')
      expect(sortInclude.dir).toBe('desc')
      expect(sortInclude.getList().map(item => item.age)).toEqual([35, 30, 25, 20])

      sortRef.value = 'name'
      sortDirRef.value = 'asc'
      expect(sortInclude.column).toBe('name')
      expect(sortInclude.dir).toBe('asc')
      expect(sortInclude.getList().map(item => item.name)).toEqual(['Alice', 'Alice', 'Bob', 'Charlie'])

      // Clearing constructor refs falls back to props.sort / props.sortDir
      sortRef.value = undefined
      sortDirRef.value = undefined
      props.sort = 'id'
      props.sortDir = 'desc'
      expect(sortInclude.column).toBe('id')
      expect(sortInclude.dir).toBe('desc')
      expect(sortInclude.getList().map(item => item.id)).toEqual([4, 3, 2, 1])
    })

    it('should accept covariant Ref<string>, ComputedRef, and callback returning Ref cleanly', () => {
      const narrowSortRef = ref('category')
      const narrowDirComputed = computed(() => 'desc' as const)

      const fromCovariant = new SortInclude<SampleRow>(
        { list: sampleList },
        undefined,
        narrowSortRef,
        narrowDirComputed
      )

      expect(fromCovariant.column).toBe('category')
      expect(fromCovariant.dir).toBe('desc')
      expect(fromCovariant.getList().map(item => item.category)).toEqual(['B', 'B', 'A', 'A'])

      const nestedRef = ref<SortColumn>('age')
      const fromGetterReturningRef = new SortInclude<SampleRow>(
        { list: sampleList },
        undefined,
        () => nestedRef,
        () => ref<SortDir>('desc')
      )

      expect(fromGetterReturningRef.column).toBe('age')
      expect(fromGetterReturningRef.dir).toBe('desc')
      expect(fromGetterReturningRef.getList().map(item => item.age)).toEqual([35, 30, 25, 20])

      nestedRef.value = 'id'
      expect(fromGetterReturningRef.column).toBe('id')
      expect(fromGetterReturningRef.getList().map(item => item.id)).toEqual([4, 3, 2, 1])
    })

    it('should preserve strict generic types without degrading default generic to any', () => {
      const defaultSort = new SortInclude({})
      expectTypeOf(defaultSort.getList()).toEqualTypeOf<unknown[]>()

      const typedSort = new SortInclude({ list: sampleList, sort: 'id' })
      expectTypeOf(typedSort.getList()).toEqualTypeOf<SampleRow[]>()
      expectTypeOf(typedSort.column).toEqualTypeOf<string | undefined>()
      expectTypeOf(typedSort.dir).toEqualTypeOf<SortDir>()
    })
  })

  describe('Boundary values, falsy traps, and empty/nullish inputs', () => {
    it('should handle empty, whitespace-only, and prefix-only column names while preserving keys with internal spaces', () => {
      expect(new SortInclude({ list: sampleList, sort: '' }).isSort()).toBe(false)
      expect(new SortInclude({ list: sampleList, sort: '   ' }).isSort()).toBe(false)
      expect(new SortInclude({ list: sampleList, sort: '\t\n' }).isSort()).toBe(false)
      expect(new SortInclude({ list: sampleList, sort: [] }).isSort()).toBe(false)
      expect(new SortInclude({ list: sampleList, sort: {} }).isSort()).toBe(false)

      const prefixOnly = new SortInclude({ list: sampleList, sort: ['-', '+', '', '   ', '-   ', '+  '] })
      expect(prefixOnly.columns.value).toEqual([])
      expect(prefixOnly.isSort()).toBe(false)
      expect(prefixOnly.column).toBeUndefined()
      expect(prefixOnly.dir).toBe('asc')

      const mixedArray = new SortInclude({ list: sampleList, sort: ['', '-', '   ', 'age'] })
      expect(mixedArray.columns.value).toEqual([{ column: 'age', dir: 'asc' }])
      expect(mixedArray.column).toBe('age')

      const mixedObject = new SortInclude({ list: sampleList, sort: { '': 'desc', '   ': 'desc', 'age': 'desc' } })
      expect(mixedObject.columns.value).toEqual([{ column: 'age', dir: 'desc' }])

      const spacedKey = new SortInclude<SampleRow>({ list: sampleList, sort: 'first name', sortDir: 'asc' })
      expect(spacedKey.column).toBe('first name')
      expect(spacedKey.getList().map(item => item['first name'])).toEqual(['Alice', 'Beta', 'Bob', 'Charlie'])
    })

    it('should support numeric string key "0" (including "-0", "+0", and object map)', () => {
      const zeroKeyAsc = new SortInclude<SampleRow>({ list: sampleList, sort: '0', sortDir: 'asc' })
      expect(zeroKeyAsc.isSort()).toBe(true)
      expect(zeroKeyAsc.column).toBe('0')
      expect(zeroKeyAsc.getList().map(item => item['0'])).toEqual([0, 10, 20, 30])

      const zeroKeyDesc = new SortInclude<SampleRow>({ list: sampleList, sort: '-0' })
      expect(zeroKeyDesc.column).toBe('0')
      expect(zeroKeyDesc.dir).toBe('desc')
      expect(zeroKeyDesc.getList().map(item => item['0'])).toEqual([30, 20, 10, 0])

      const zeroObjectMap = new SortInclude<SampleRow>({ list: sampleList, sort: { 0: 'desc' } })
      expect(zeroObjectMap.column).toBe('0')
      expect(zeroObjectMap.dir).toBe('desc')
      expect(zeroObjectMap.getList().map(item => item['0'])).toEqual([30, 20, 10, 0])
    })

    it('should allow constructor empty string "" to override props.sort (3-state reset contract)', () => {
      const sortOverride = ref<SortColumn | undefined>('')
      const sortInclude = new SortInclude<SampleRow>(
        { list: sampleList, sort: 'age', sortDir: 'desc' },
        undefined,
        sortOverride
      )

      expect(sortInclude.isSort()).toBe(false)
      expect(sortInclude.column).toBeUndefined()
      expect(sortInclude.getList().map(item => item.id)).toEqual([3, 1, 4, 2])

      sortOverride.value = undefined
      expect(sortInclude.isSort()).toBe(true)
      expect(sortInclude.column).toBe('age')
      expect(sortInclude.dir).toBe('desc')
    })

    it('should safely ignore non-string elements in sort arrays and normalize unexpected sortDir values', () => {
      const invalidArray = [undefined, null, 123, 'age'] as unknown as string[]
      const sortInclude = new SortInclude<SampleRow>({
        list: sampleList,
        sort: invalidArray,
        sortDir: 'invalid' as SortDir
      })

      expect(sortInclude.columns.value).toEqual([{ column: 'age', dir: 'asc' }])
      expect(sortInclude.getList().map(item => item.age)).toEqual([20, 25, 30, 35])
    })

    it('should resolve sortDir getter only once per multi-column evaluation (loop-invariant optimization)', () => {
      const sortDirGetter = vi.fn<() => SortDir>(() => 'desc')
      const sortInclude = new SortInclude<SampleRow>(
        { list: sampleList, sort: ['category', 'name', 'age'] },
        undefined,
        undefined,
        sortDirGetter
      )

      expect(sortInclude.columns.value).toEqual([
        { column: 'category', dir: 'desc' },
        { column: 'name', dir: 'desc' },
        { column: 'age', dir: 'desc' }
      ])
      expect(sortDirGetter).toHaveBeenCalledTimes(1)
    })

    it('should preserve direct subclass getColumnItem(columnName) fallback when defaultDir is omitted', () => {
      class ExtendedSortInclude extends SortInclude<SampleRow> {
        resolveColumn(columnName: string) {
          return this.getColumnItem(columnName)
        }
      }

      const extended = new ExtendedSortInclude({ list: sampleList, sortDir: 'desc' })
      expect(extended.resolveColumn('age')).toEqual({ column: 'age', dir: 'desc' })
      expect(extended.resolveColumn('+age')).toEqual({ column: 'age', dir: 'asc' })
      expect(extended.resolveColumn('-age')).toEqual({ column: 'age', dir: 'desc' })
    })

    it('should handle nested paths, numeric 0, boolean false, Date values, and nullish values', () => {
      const nestedSort = new SortInclude<SampleRow>({
        list: sampleList,
        sort: 'meta.score',
        sortDir: 'asc'
      })
      // 0 < 10 < 20, null placed last
      expect(nestedSort.getList().map(item => item.meta?.score)).toEqual([0, 10, 20, null])

      const boolSort = new SortInclude<SampleRow>({
        list: sampleList,
        sort: 'active',
        sortDir: 'asc'
      })
      expect(boolSort.getList().map(item => item.active)).toEqual([false, false, true, true])

      const dateSort = new SortInclude<SampleRow>({
        list: sampleList,
        sort: 'createdAt',
        sortDir: 'asc'
      })
      expect(dateSort.getList().map(item => item.id)).toEqual([1, 2, 3, 4])
    })

    it('should handle empty props, single-item list, undefined targetList fallback, and empty targetList array', () => {
      const empty = new SortInclude<SampleRow>({})
      expect(empty.getList()).toEqual([])
      expect(empty.isSort()).toBe(false)

      const singleItem = [sampleList[0]!]
      const singleSort = new SortInclude<SampleRow>({ list: singleItem, sort: 'id' })
      expect(singleSort.getList()).toEqual(singleItem)
      expect(singleSort.getList()).not.toBe(singleItem)

      const fallback = new SortInclude<SampleRow>({ list: sampleList, sort: 'id' }, () => undefined)
      expect(fallback.getList().map(item => item.id)).toEqual([1, 2, 3, 4])

      const emptyTarget = new SortInclude<SampleRow>({ list: sampleList, sort: 'id' }, () => [])
      expect(emptyTarget.getList()).toEqual([])
    })

    it('should accept Readonly props without errors', () => {
      const frozenProps = Object.freeze({ list: sampleList, sort: '-id' })
      const sortInclude = new SortInclude<SampleRow>(frozenProps)

      expect(sortInclude.column).toBe('id')
      expect(sortInclude.dir).toBe('desc')
      expect(sortInclude.getList().map(item => item.id)).toEqual([4, 3, 2, 1])
    })
  })

  describe('Immutability, caching stability, and security boundaries', () => {
    it('should not mutate the caller input array in place and should cache sortedList reference until dependencies change', () => {
      const list = sampleList.map(item => ({ ...item }))
      const originalOrder = list.map(item => item.id)
      const props = reactive<SortPropsInclude<SampleRow>>({
        list,
        sort: 'id',
        sortDir: 'asc'
      })

      const sortInclude = new SortInclude(props)
      const firstResult = sortInclude.getList()
      const secondResult = sortInclude.getList()

      expect(firstResult).toBe(secondResult)
      expect(firstResult.map(item => item.id)).toEqual([1, 2, 3, 4])
      expect(list.map(item => item.id)).toEqual(originalOrder)

      props.sortDir = 'desc'
      const thirdResult = sortInclude.getList()
      expect(thirdResult).not.toBe(firstResult)
      expect(thirdResult.map(item => item.id)).toEqual([4, 3, 2, 1])
    })

    it('should ignore prototype pollution paths safely without mutating Object.prototype', () => {
      const sortInclude = new SortInclude<SampleRow>({
        list: sampleList,
        sort: ['__proto__', 'constructor', 'prototype', 'meta.__proto__.polluted']
      })

      expect(() => sortInclude.getList()).not.toThrow()
      expect(sortInclude.getList().map(item => item.id)).toEqual([3, 1, 4, 2])
      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
    })
  })

  describe('Multilingual and Unicode sorting', () => {
    it('should sort Cyrillic, Vietnamese diacritics, CJK, Emoji, and natural numbers predictably', () => {
      const unicodeList = [
        { label: 'Item 10' },
        { label: 'Item 2' },
        { label: 'Яблоко' },
        { label: 'Арбуз' },
        { label: 'tiếng Việt' },
        { label: 'Nguyễn' },
        { label: '你好' },
        { label: '🚀' }
      ]

      const sortInclude = new SortInclude({ list: unicodeList, sort: 'label', sortDir: 'asc' })
      const labels = sortInclude.getList().map(item => item.label)

      expect(labels.indexOf('Item 2')).toBeLessThan(labels.indexOf('Item 10'))
      expect(labels.indexOf('Арбуз')).toBeLessThan(labels.indexOf('Яблоко'))
      expect(labels).toContain('tiếng Việt')
      expect(labels).toContain('Nguyễn')
      expect(labels).toContain('你好')
      expect(labels).toContain('🚀')
    })
  })

  describe('Lifecycle, instance isolation, and SSR isomorphism', () => {
    it('should isolate state across multiple instances sharing the same source array', () => {
      const sharedList = sampleList.map(item => ({ ...item }))
      const ascInstance = new SortInclude({ list: sharedList, sort: 'age', sortDir: 'asc' })
      const descInstance = new SortInclude({ list: sharedList, sort: 'age', sortDir: 'desc' })

      expect(ascInstance.getList().map(item => item.age)).toEqual([20, 25, 30, 35])
      expect(descInstance.getList().map(item => item.age)).toEqual([35, 30, 25, 20])
    })

    it('should react inside effectScope and stop tracking cleanly on scope disposal', () => {
      const scope = effectScope()
      const sortRef = ref<SortColumn>('id')
      let sortInclude!: SortInclude<SampleRow>

      scope.run(() => {
        sortInclude = new SortInclude<SampleRow>({ list: sampleList }, undefined, sortRef)
        expect(sortInclude.getList().map(item => item.id)).toEqual([1, 2, 3, 4])
      })

      sortRef.value = '-id'
      expect(sortInclude.getList().map(item => item.id)).toEqual([4, 3, 2, 1])

      scope.stop()
      expect(sortInclude.isSort()).toBe(true)
    })

    it('should render deterministic sorted output via SSR renderToString across concurrent requests', async () => {
      const createSsrComponent = (sort: SortColumn) => defineComponent({
        setup() {
          const sortInclude = new SortInclude<SampleRow>({
            list: sampleList,
            sort
          })

          return () => h(
            'ul',
            sortInclude.getList().map(item => h('li', { key: item.id }, `${item.id}:${item.name}`))
          )
        }
      })

      const [ascHtml, descHtml] = await Promise.all([
        renderToString(createSSRApp(createSsrComponent('id'))),
        renderToString(createSSRApp(createSsrComponent('-id')))
      ])

      expect(ascHtml).toBe('<ul><li>1:Alice</li><li>2:Bob</li><li>3:Charlie</li><li>4:Alice</li></ul>')
      expect(descHtml).toBe('<ul><li>4:Alice</li><li>3:Charlie</li><li>2:Bob</li><li>1:Alice</li></ul>')
    })
  })
})
