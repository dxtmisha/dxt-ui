/**
 * @vitest-environment jsdom
 */
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import * as domRuntime from '../isDomRuntime'
import { setElementItemDataset } from '../setElementItemDataset'

describe('setElementItemDataset', () => {
  let element: HTMLElement

  beforeEach(() => {
    element = document.createElement('div')
  })

  afterEach(() => {
    document.body.innerHTML = ''
    delete document.body.dataset.themeMode
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements', () => {
    it('sets a dataset entry using camelCase, kebab-case, snake_case, dot.case, or acronym keys and returns void', () => {
      const result = setElementItemDataset(element, 'headroom', 'sticky')
      expectTypeOf(result).toEqualTypeOf<void>()
      expect(result).toBeUndefined()
      expect(element.dataset.headroom).toBe('sticky')
      expect(element.getAttribute('data-headroom')).toBe('sticky')

      setElementItemDataset(element, 'headroom-direction', 'down')
      expect(element.dataset.headroomDirection).toBe('down')
      expect(element.getAttribute('data-headroom-direction')).toBe('down')

      setElementItemDataset(element, 'user_role', 'admin')
      expect(element.dataset.userRole).toBe('admin')
      expect(element.getAttribute('data-user-role')).toBe('admin')

      setElementItemDataset(element, 'section.name', 'header')
      expect(element.dataset.sectionName).toBe('header')
      expect(element.getAttribute('data-section-name')).toBe('header')

      setElementItemDataset(element, 'dataTestID', 'btn-1')
      expect(element.dataset.dataTestId).toBe('btn-1')
      expect(element.getAttribute('data-data-test-id')).toBe('btn-1')
    })

    it('resolves selector string, SVGElement, and window target to document.body', () => {
      element.id = 'dataset-target'
      document.body.appendChild(element)

      setElementItemDataset('#dataset-target', 'state', 'active')
      expect(element.dataset.state).toBe('active')

      const svgElement = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
      setElementItemDataset(svgElement, 'iconName', 'check')
      expect(svgElement.dataset.iconName).toBe('check')
      expect(svgElement.getAttribute('data-icon-name')).toBe('check')

      setElementItemDataset(window, 'themeMode', 'dark')
      expect(document.body.dataset.themeMode).toBe('dark')
    })

    it('updates an existing dataset entry and skips redundant DOM writes when unchanged', async () => {
      setElementItemDataset(element, 'headroom', 'sticky')

      const records: MutationRecord[] = []
      const observer = new MutationObserver((mutations) => {
        records.push(...mutations)
      })
      observer.observe(element, { attributes: true })

      setElementItemDataset(element, 'headroom', 'sticky')
      await Promise.resolve()
      expect(records).toHaveLength(0)

      setElementItemDataset(element, 'headroom', 'none')
      await Promise.resolve()
      expect(records).toHaveLength(1)
      expect(records[0]?.attributeName).toBe('data-headroom')

      setElementItemDataset(element, 'headroom', undefined)
      await Promise.resolve()
      expect(records).toHaveLength(2)

      setElementItemDataset(element, 'headroom', undefined)
      await Promise.resolve()
      expect(records).toHaveLength(2)

      observer.disconnect()
    })
  })

  describe('Numeric, boolean, empty string, invalid numbers, objects, and factory values', () => {
    it('writes zero, negative numbers, floats, BigInt, booleans, empty string, and whitespace as-is', () => {
      setElementItemDataset(element, 'index', 0)
      expect(element.dataset.index).toBe('0')

      setElementItemDataset(element, 'offset', -12.5)
      expect(element.dataset.offset).toBe('-12.5')

      setElementItemDataset(element, 'bigId', 9007199254740993n)
      expect(element.dataset.bigId).toBe('9007199254740993')

      setElementItemDataset(element, 'active', true)
      expect(element.dataset.active).toBe('true')

      setElementItemDataset(element, 'active', false)
      expect(element.dataset.active).toBe('false')

      setElementItemDataset(element, 'empty', '')
      expect(element.dataset.empty).toBe('')
      expect(element.hasAttribute('data-empty')).toBe(true)

      setElementItemDataset(element, 'padded', '  text  ')
      expect(element.dataset.padded).toBe('  text  ')
    })

    it('writes NaN, Infinity, objects, arrays, circular objects, and symbols without mutating caller inputs', () => {
      setElementItemDataset(element, 'nan', NaN)
      expect(element.dataset.nan).toBe('NaN')

      setElementItemDataset(element, 'inf', Infinity)
      expect(element.dataset.inf).toBe('Infinity')

      setElementItemDataset(element, 'negInf', -Infinity)
      expect(element.dataset.negInf).toBe('-Infinity')

      const payload = { a: 1 }
      setElementItemDataset(element, 'obj', payload)
      expect(element.dataset.obj).toBe('{"a":1}')
      expect(payload).toEqual({ a: 1 })

      const list = [1, 2]
      setElementItemDataset(element, 'arr', list)
      expect(element.dataset.arr).toBe('1,2')
      expect(list).toEqual([1, 2])

      setElementItemDataset(element, 'objArr', [{ a: 1 }])
      expect(element.dataset.objArr).toBe('[{"a":1}]')

      const circular: Record<string, unknown> = {}
      circular.self = circular
      setElementItemDataset(element, 'circular', circular)
      expect(element.dataset.circular).toBe('[object Object]')

      setElementItemDataset(element, 'sym', Symbol('x'))
      expect(element.dataset.sym).toBe('Symbol(x)')
    })

    it('evaluates factory functions and removes entry when null or undefined is returned', () => {
      setElementItemDataset(element, 'dynamic', () => 'computed')
      expect(element.dataset.dynamic).toBe('computed')

      setElementItemDataset(element, 'dynamic', () => null)
      expect(element.dataset.dynamic).toBeUndefined()
      expect(element.hasAttribute('data-dynamic')).toBe(false)
    })

    it('removes entry on null, undefined, or omitted value argument', () => {
      element.dataset.item = 'value'
      setElementItemDataset(element, 'item', null)
      expect(element.dataset.item).toBeUndefined()

      element.dataset.item = 'value'
      setElementItemDataset(element, 'item', undefined)
      expect(element.dataset.item).toBeUndefined()

      element.dataset.item = 'value'
      setElementItemDataset(element, 'item')
      expect(element.dataset.item).toBeUndefined()
    })
  })

  describe('Invalid targets and security guards', () => {
    it('does nothing and skips querySelector and factory invocation for invalid targets or keys', () => {
      const factory = vi.fn(() => 'value')
      const querySpy = vi.spyOn(document, 'querySelector')
      const xmlDocument = document.implementation.createDocument(null, 'root')

      setElementItemDataset(null, 'test', factory)
      setElementItemDataset(undefined, 'test', factory)
      setElementItemDataset('#non-existent', 'test', factory)
      setElementItemDataset(element, null, factory)
      setElementItemDataset(element, undefined, factory)
      setElementItemDataset('#skip-query', '', factory)
      setElementItemDataset('#skip-query', '__proto__', factory)
      setElementItemDataset(element, '   ', factory)
      setElementItemDataset(element, '---', factory)
      setElementItemDataset(element, '@#$%', factory)
      setElementItemDataset(xmlDocument.documentElement, 'test', factory)
      // @ts-expect-error testing non-DOM plain object target
      setElementItemDataset({}, 'test', factory)

      expect(querySpy).toHaveBeenCalledTimes(1)
      expect(querySpy).toHaveBeenCalledWith('#non-existent')
      expect(factory).not.toHaveBeenCalled()
      expect(Object.keys(element.dataset)).toHaveLength(0)
    })

    it('blocks prototype pollution keys including normalized and case variants', () => {
      const originalToString = Object.prototype.toString

      setElementItemDataset(element, '__proto__', 'polluted')
      setElementItemDataset(element, 'constructor', 'polluted')
      setElementItemDataset(element, 'prototype', 'polluted')
      setElementItemDataset(element, 'Constructor', 'polluted')
      setElementItemDataset(element, 'Prototype', 'polluted')
      setElementItemDataset(element, '  constructor  ', 'polluted')

      expect(({} as Record<string, unknown>).polluted).toBeUndefined()
      expect(Object.prototype.toString).toBe(originalToString)
      expect(Object.keys(element.dataset)).toHaveLength(0)
    })
  })

  describe('Multilingual values and SSR safety', () => {
    it('preserves Cyrillic, Vietnamese, CJK, and Emoji values', () => {
      const text = 'Tiếng Việt Привет 你好 🚀'

      setElementItemDataset(element, 'label', text)
      expect(element.dataset.label).toBe(text)
    })

    it('does not evaluate factory or modify dataset when isDomRuntime returns false', () => {
      vi.spyOn(domRuntime, 'isDomRuntime').mockReturnValue(false)
      const factory = vi.fn(() => 'value')

      setElementItemDataset('#dataset-target', 'state', factory)
      expect(factory).not.toHaveBeenCalled()
    })
  })
})
