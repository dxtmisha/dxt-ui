// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it } from 'vitest'
import { effectScope, reactive } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { PaginationInclude } from '../../../classes/PaginationInclude'
import { TableRecordInclude } from '../../TableRecord'
import { TableColumns } from '../TableColumns'
import { TableVirtualSticky } from '../TableVirtualSticky'
import type { TableProps } from '../props'

describe('TableVirtualSticky', () => {
  const naming = new DesignName('d1.table')
  const cleanups: Array<() => void> = []

  afterEach(() => {
    while (cleanups.length > 0) {
      cleanups.pop()?.()
    }
  })

  function setupSticky(initialProps: TableProps) {
    const scope = effectScope()
    const props = reactive<TableProps>(initialProps)

    let columns!: TableColumns
    let pagination!: PaginationInclude
    let tableRecord!: TableRecordInclude
    let virtualSticky!: TableVirtualSticky

    scope.run(() => {
      columns = new TableColumns(props)
      pagination = new PaginationInclude(props)
      tableRecord = new TableRecordInclude(props, naming)
      virtualSticky = new TableVirtualSticky(
        props,
        () => columns,
        () => pagination,
        () => tableRecord
      )
    })

    cleanups.push(() => scope.stop())

    return { props, virtualSticky }
  }

  it('should return empty sticky indices when row count is at or below virtualization threshold', () => {
    const rows = Array.from({ length: 64 }, (_, index) => ({
      id: index + 1,
      name: { label: `Row ${index + 1}`, stickyTop: index === 0 }
    }))

    const { virtualSticky } = setupSticky({
      columns: ['id', 'name'],
      keyValue: 'id',
      stickyTop: ['10'],
      list: rows
    })

    expect(virtualSticky.indices.value).toEqual([])
    expect(virtualSticky.hasSticky()).toBe(false)
    expect(virtualSticky.isSticky(0)).toBe(false)
  })

  it('should track prop stickyTop keys and own cell-level stickyTop flags while ignoring prototype properties and non-objects', () => {
    const protoCell = { stickyTop: true }
    const protoRow = Object.create({ name: protoCell })
    protoRow.id = 4

    const rows: NonNullable<TableProps['list']> = Array.from({ length: 80 }, (_, index) => ({
      id: index + 1,
      name: `Row ${index + 1}`
    }))
    rows[2] = { id: 3, name: { label: 'Sticky Cell', stickyTop: true } }
    rows[3] = protoRow
    rows[4] = 'primitive-row'
    rows[5] = { id: 6, name: Object.create({ stickyTop: true }) }

    const { virtualSticky } = setupSticky({
      columns: ['id', 'name'],
      keyValue: 'id',
      stickyTop: ['1', '75'],
      list: rows
    })

    expect(virtualSticky.indices.value).toEqual([0, 2, 74])
    expect(virtualSticky.hasSticky()).toBe(true)
    expect(virtualSticky.isSticky(0)).toBe(true)
    expect(virtualSticky.isSticky(2)).toBe(true)
    expect(virtualSticky.isSticky(74)).toBe(true)
    expect(virtualSticky.isSticky(3)).toBe(false)
    expect(virtualSticky.isSticky(4)).toBe(false)
    expect(virtualSticky.isSticky(5)).toBe(false)
  })
})
