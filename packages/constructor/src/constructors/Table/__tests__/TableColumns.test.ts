import './testWarnings'
import { describe, expect, it } from 'vitest'
import { TableColumns } from '../TableColumns'
import type { TableProps } from '../props'

describe('TableColumns', () => {
  describe('TableColumns.is()', () => {
    it('should return true when explicit non-empty columns are provided', () => {
      expect(TableColumns.is({ columns: ['id'] })).toBe(true)
      expect(TableColumns.is({ columns: ['id', 'name'] })).toBe(true)
    })

    it('should return false when explicit columns array is empty even if header is provided', () => {
      expect(TableColumns.is({
        columns: [],
        header: { id: 'ID' }
      })).toBe(false)
    })

    it('should return true when columns are omitted and header is filled', () => {
      expect(TableColumns.is({ header: { id: 'ID' } })).toBe(true)
      expect(TableColumns.is({ header: [{ id: 'ID' }] })).toBe(true)
    })

    it('should return false when props are undefined, empty, or header is empty', () => {
      expect(TableColumns.is()).toBe(false)
      expect(TableColumns.is({})).toBe(false)
      expect(TableColumns.is({ header: {} })).toBe(false)
      expect(TableColumns.is({ header: [] })).toBe(false)
    })
  })

  describe('list resolution', () => {
    it('should return explicit columns array when props.columns is specified (including empty array)', () => {
      const explicitColumns = new TableColumns({
        columns: ['id', 'name', 'email'],
        header: { other: 'Other' }
      })
      expect(explicitColumns.list).toEqual(['id', 'name', 'email'])

      const emptyExplicitColumns = new TableColumns({
        columns: [],
        header: { other: 'Other' }
      })
      expect(emptyExplicitColumns.list).toEqual([])
    })

    it('should infer column names from single header object or last object in header array', () => {
      const fromSingleHeader = new TableColumns({
        header: {
          id: { label: 'ID' },
          name: { label: 'Name' },
          status: { label: 'Status' }
        }
      })
      expect(fromSingleHeader.list).toEqual(['id', 'name', 'status'])

      const fromMultiRowHeader = new TableColumns({
        header: [
          { group: { label: 'Group', colspan: 2 } },
          { id: { label: 'ID' }, title: { label: 'Title' } }
        ]
      })
      expect(fromMultiRowHeader.list).toEqual(['id', 'title'])
    })

    it('should return empty array when neither columns nor valid header object is provided', () => {
      expect(new TableColumns({}).list).toEqual([])
      expect(new TableColumns({ header: [] }).list).toEqual([])
      expect(new TableColumns({ header: ['primitive'] as unknown as TableProps['header'] }).list).toEqual([])
      expect(new TableColumns({ header: 'invalid' as unknown as TableProps['header'] }).list).toEqual([])
    })
  })

  describe('getColStyle(), getCol(), and cols', () => {
    it('should format numeric widths including 0, preserve non-empty strings, trim whitespace, and ignore invalid or prototype keys', () => {
      const tableColumns = new TableColumns({
        columns: ['zero', 'numeric', 'percent', 'padded', 'empty', 'whitespace', 'nanWidth', 'infinityWidth', 'toString', 'constructor', 'missing'],
        columnsWidth: {
          zero: 0,
          numeric: 200,
          percent: '25%',
          padded: ' 30% ',
          empty: '',
          whitespace: '   ',
          nanWidth: Number.NaN,
          infinityWidth: Number.POSITIVE_INFINITY
        }
      })

      expect(tableColumns.getColStyle('zero')).toEqual({ width: '0px' })
      expect(tableColumns.getColStyle('numeric')).toEqual({ width: '200px' })
      expect(tableColumns.getColStyle('percent')).toEqual({ width: '25%' })
      expect(tableColumns.getColStyle('padded')).toEqual({ width: '30%' })
      expect(tableColumns.getColStyle('empty')).toBeUndefined()
      expect(tableColumns.getColStyle('whitespace')).toBeUndefined()
      expect(tableColumns.getColStyle('nanWidth')).toBeUndefined()
      expect(tableColumns.getColStyle('infinityWidth')).toBeUndefined()
      expect(tableColumns.getColStyle('toString')).toBeUndefined()
      expect(tableColumns.getColStyle('constructor')).toBeUndefined()
      expect(tableColumns.getColStyle('missing')).toBeUndefined()
    })

    it('should return col attributes via getCol and cols getters', () => {
      const tableColumns = new TableColumns({
        columns: ['id', 'name', 'status'],
        columnsWidth: { id: '80px', name: 200 }
      })

      expect(tableColumns.getCol('id')).toEqual({
        'key': 'col-id',
        'data-col': 'id',
        'style': { width: '80px' }
      })

      expect(tableColumns.cols).toEqual([
        { 'key': 'col-id', 'data-col': 'id', 'style': { width: '80px' } },
        { 'key': 'col-name', 'data-col': 'name', 'style': { width: '200px' } },
        { 'key': 'col-status', 'data-col': 'status', 'style': undefined }
      ])
    })

    it('should reject negative numbers, negative strings, and unsafe CSS characters in getColWidth and getColStyle', () => {
      const tableColumns = new TableColumns({
        columns: ['zero', 'decimal', 'rem', 'minmax', 'negativeNum', 'negativeStr', 'semicolon', 'braces'],
        columnsWidth: {
          zero: 0,
          decimal: 64.5,
          rem: '12rem',
          minmax: 'minmax(160px, 1.5fr)',
          negativeNum: -20,
          negativeStr: '-20px',
          semicolon: '100px; color: red',
          braces: '100px{}'
        }
      })

      expect(tableColumns.getColWidth('zero')).toBe('0px')
      expect(tableColumns.getColWidth('decimal')).toBe('64.5px')
      expect(tableColumns.getColWidth('rem')).toBe('12rem')
      expect(tableColumns.getColWidth('minmax')).toBe('minmax(160px, 1.5fr)')
      expect(tableColumns.getColWidth('negativeNum')).toBeUndefined()
      expect(tableColumns.getColWidth('negativeStr')).toBeUndefined()
      expect(tableColumns.getColWidth('semicolon')).toBeUndefined()
      expect(tableColumns.getColWidth('braces')).toBeUndefined()

      expect(tableColumns.getColStyle('negativeNum')).toBeUndefined()
      expect(tableColumns.getColStyle('negativeStr')).toBeUndefined()
      expect(tableColumns.getColStyle('semicolon')).toBeUndefined()
      expect(tableColumns.getColStyle('braces')).toBeUndefined()
    })
  })

  describe('gridTemplateColumns', () => {
    it('should return undefined when columnsWidth is omitted, empty, invalid-only, or columns list is empty', () => {
      expect(new TableColumns({ columns: ['id', 'name'] }).gridTemplateColumns).toBeUndefined()
      expect(new TableColumns({ columns: ['id', 'name'], columnsWidth: {} }).gridTemplateColumns).toBeUndefined()
      expect(new TableColumns({ columns: ['id', 'name'], columnsWidth: { unknown: 100 } }).gridTemplateColumns).toBeUndefined()
      expect(new TableColumns({ columns: ['id', 'name'], columnsWidth: { id: -20, name: '   ' } }).gridTemplateColumns).toBeUndefined()
      expect(new TableColumns({ columns: [], columnsWidth: { id: 80 } }).gridTemplateColumns).toBeUndefined()
    })

    it('should normalize bare fr tracks, preserve explicit minmax/auto, and fill partial maps with minmax(0, 1fr)', () => {
      const fullColumns = new TableColumns({
        columns: ['id', 'name', 'role', 'email', 'extra'],
        columnsWidth: {
          id: 64,
          name: '20%',
          role: '2fr',
          email: 'minmax(160px, 1.5fr)',
          extra: 'auto'
        }
      })
      expect(fullColumns.gridTemplateColumns).toBe('64px 20% minmax(0, 2fr) minmax(160px, 1.5fr) auto')

      const frVariants = new TableColumns({
        columns: ['one', 'decimal', 'leadingDot', 'zero', 'upper'],
        columnsWidth: {
          one: '1fr',
          decimal: '2.5fr',
          leadingDot: '.5fr',
          zero: '0fr',
          upper: '2FR'
        }
      })
      expect(frVariants.gridTemplateColumns).toBe('minmax(0, 1fr) minmax(0, 2.5fr) minmax(0, .5fr) minmax(0, 0fr) minmax(0, 2FR)')

      const partialColumns = new TableColumns({
        columns: ['id', 'name', 'role'],
        columnsWidth: {
          id: 64,
          role: '2fr'
        }
      })
      expect(partialColumns.gridTemplateColumns).toBe('64px minmax(0, 1fr) minmax(0, 2fr)')
    })

    it('should use the given custom property as the minimum of every flexible track', () => {
      const tableColumns = new TableColumns({
        columns: ['id', 'name', 'role', 'extra'],
        columnsWidth: {
          id: 64,
          role: '2fr',
          extra: 'minmax(160px, 1fr)'
        }
      }, '--column-minimum')

      expect(tableColumns.gridTemplateColumns)
        .toBe('64px minmax(var(--column-minimum, 0px), 1fr) minmax(var(--column-minimum, 0px), 2fr) minmax(160px, 1fr)')
    })

    it('should infer columns from multi-row header when building gridTemplateColumns', () => {
      const tableColumns = new TableColumns({
        header: [
          { group: { label: 'Group', colspan: 2 } },
          { id: 'ID', role: 'Role', salary: 'Salary' }
        ],
        columnsWidth: {
          id: 72,
          role: '2.4fr'
        }
      })
      expect(tableColumns.gridTemplateColumns).toBe('72px minmax(0, 2.4fr) minmax(0, 1fr)')
    })
  })

  describe('TableColumns.hasRowspan()', () => {
    it('should detect rowspan >= 2 across single and multi-row headers/footers and ignore invalid or <= 1 values', () => {
      expect(TableColumns.hasRowspan()).toBe(false)
      expect(TableColumns.hasRowspan({})).toBe(false)
      expect(TableColumns.hasRowspan([])).toBe(false)
      expect(TableColumns.hasRowspan({ id: 'ID', name: { label: 'Name', colspan: 2 } })).toBe(false)
      expect(TableColumns.hasRowspan([
        { id: { label: 'ID', rowspan: 0 }, name: { label: 'Name', rowspan: 1 }, age: { label: 'Age', rowspan: '' }, role: { label: 'Role', rowspan: 'invalid' } }
      ])).toBe(false)

      expect(TableColumns.hasRowspan({ id: { label: 'ID', rowspan: 2 } })).toBe(true)
      expect(TableColumns.hasRowspan([
        { id: { label: 'ID', rowspan: '3' }, name: 'Name' },
        { id: '*none', name: 'Full Name' }
      ])).toBe(true)
    })
  })
})
