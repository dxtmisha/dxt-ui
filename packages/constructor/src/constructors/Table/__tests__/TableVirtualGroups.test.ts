// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'

import { PaginationInclude } from '../../../classes/PaginationInclude'
import { TableColumns } from '../TableColumns'
import { TableVirtualGroups } from '../TableVirtualGroups'
import type { TableProps } from '../props'

describe('TableVirtualGroups', () => {
  const cleanups: Array<() => void> = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  function setupGroups(initialProps: TableProps) {
    const scope = effectScope()
    const props = reactive<TableProps>(initialProps)
    let virtualGroups!: TableVirtualGroups

    scope.run(() => {
      const columns = new TableColumns(props)
      const pagination = new PaginationInclude(props)

      virtualGroups = new TableVirtualGroups(
        () => columns,
        () => pagination
      )
    })

    cleanups.push(() => scope.stop())

    return { props, virtualGroups }
  }

  function createGroupedList(count: number, size: number) {
    return Array.from({ length: count }, (_, index) => ({
      id: index,
      status: index % size === 0 ? { label: 'Group', rowspan: size } : '*none'
    }))
  }

  it('should report no groups and keep row indices when no cell spans several rows', () => {
    const { virtualGroups } = setupGroups({
      columns: ['id', 'status'],
      list: [
        { id: 0, status: { label: 'A', rowspan: 1 } },
        { id: 1, status: { label: 'B', rowspan: 0 } },
        { id: 2, status: { label: 'C', rowspan: '' } },
        { id: 3, status: { label: 'D', rowspan: 'wide' } },
        { id: 4, status: '*none' }
      ]
    })

    expect(virtualGroups.has()).toBe(false)
    expect(virtualGroups.getStart(3)).toBe(3)
    expect(virtualGroups.getEnd(3)).toBe(3)
  })

  it('should resolve the first and last row of the group containing a row', () => {
    const { virtualGroups } = setupGroups({
      columns: ['id', 'status'],
      list: createGroupedList(12, 4)
    })

    expect(virtualGroups.has()).toBe(true)
    expect([4, 5, 6, 7].map(index => virtualGroups.getStart(index))).toEqual([4, 4, 4, 4])
    expect([4, 5, 6, 7].map(index => virtualGroups.getEnd(index))).toEqual([7, 7, 7, 7])
  })

  it('should merge spans of different columns that overlap into one group', () => {
    const { virtualGroups } = setupGroups({
      columns: ['first', 'second'],
      list: [
        { first: { label: 'A', rowspan: '3' }, second: 'a' },
        { first: '*none', second: 'b' },
        { first: '*none', second: { label: 'c', rowspan: 3 } },
        { first: 'D', second: '*none' },
        { first: 'E', second: '*none' },
        { first: 'F', second: 'f' }
      ]
    })

    expect(virtualGroups.getStart(4)).toBe(0)
    expect(virtualGroups.getEnd(0)).toBe(4)
    expect(virtualGroups.getStart(5)).toBe(5)
  })

  it('should clamp a span that reaches past the list end', () => {
    const { virtualGroups } = setupGroups({
      columns: ['status'],
      list: [{ status: 'A' }, { status: { label: 'B', rowspan: 10 } }, { status: '*none' }]
    })

    expect(virtualGroups.getStart(2)).toBe(1)
    expect(virtualGroups.getEnd(1)).toBe(2)
  })

  it('should ignore spans declared on cells of columns that are not rendered', () => {
    const { virtualGroups } = setupGroups({
      columns: ['id'],
      list: createGroupedList(8, 4)
    })

    expect(virtualGroups.has()).toBe(false)
  })

  it('should recalculate groups when the list changes', () => {
    const { props, virtualGroups } = setupGroups({
      columns: ['id', 'status'],
      list: createGroupedList(8, 4)
    })

    expect(virtualGroups.getEnd(0)).toBe(3)

    props.list = createGroupedList(8, 2)

    expect(virtualGroups.getEnd(0)).toBe(1)
  })
})
