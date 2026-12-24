import { describe, it, expect, expectTypeOf, vi, beforeEach, afterEach } from 'vitest'
import { ErrorCenter } from '../ErrorCenter'
import { RegistryInstance } from '../RegistryInstance'
import type { RegistryItem } from '../../types/registryTypes'

interface ServiceConfig {
  url: string
  timeout: number
}

describe('RegistryInstance', () => {
  let instance: RegistryInstance

  beforeEach(() => {
    instance = new RegistryInstance()
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Initialization', () => {
    it('should initialize empty by default', () => {
      expect(instance.getList(true)).toEqual([])
      expect(instance.has('missing')).toBe(false)
      expect(instance.hasGroup('missing')).toBe(false)
    })

    it('should register initial entries sorted by descending priority', () => {
      const initialized = new RegistryInstance([
        { id: 'low', group: 'startup', priority: 100 },
        { id: 'default', group: 'startup' },
        { id: 'high', group: 'startup', priority: 900 }
      ])

      expect(initialized.getList().map(item => item.id)).toEqual(['high', 'default', 'low'])
    })
  })

  describe('Adding, updating, and removing entries', () => {
    it('should add and retrieve an entry by id with preserved reference and generic types', () => {
      const item: RegistryItem<ServiceConfig, string> = {
        id: 'api-service',
        group: 'services',
        data: { url: '/api', timeout: 5000 },
        isActive: data => Boolean(data?.url),
        execute: data => `${data?.url}:${data?.timeout}`
      }

      const returnedInstance = instance.add(item)
      const retrieved = instance.get<ServiceConfig, string>('api-service')

      expect(returnedInstance).toBe(instance)
      expect(retrieved).toBe(item)
      expectTypeOf(retrieved).toEqualTypeOf<RegistryItem<ServiceConfig, string> | undefined>()
    })

    it('should replace an existing entry with the same id and re-sort by priority', () => {
      instance.add({ id: 'first', group: 'g', priority: 100, data: { version: 1 } })
      instance.add({ id: 'second', group: 'g', priority: 500 })

      expect(instance.getByGroup('g').map(item => item.id)).toEqual(['second', 'first'])

      instance.add({ id: 'first', group: 'g-updated', priority: 900, data: { version: 2 } })

      expect(instance.getList(true)).toHaveLength(2)
      expect(instance.getByGroup('g').map(item => item.id)).toEqual(['second'])
      expect(instance.getByGroup('g-updated').map(item => item.id)).toEqual(['first'])
      expect(instance.get<{ version: number }>('first')?.data?.version).toBe(2)
      expect(instance.getList().map(item => item.id)).toEqual(['first', 'second'])
    })

    it('should preserve insertion order for entries with equal priority', () => {
      instance.addList([
        { id: 'one', group: 'g', priority: 500 },
        { id: 'two', group: 'g' },
        { id: 'three', group: 'g', priority: 500 }
      ])

      expect(instance.getByGroup('g').map(item => item.id)).toEqual(['one', 'two', 'three'])
    })

    it('should support negative and zero priorities relative to default priority 500', () => {
      instance.addList([
        { id: 'negative', group: 'g', priority: -10 },
        { id: 'zero', group: 'g', priority: 0 },
        { id: 'default', group: 'g' },
        { id: 'above', group: 'g', priority: 501 }
      ])

      expect(instance.getByGroup('g').map(item => item.id)).toEqual([
        'above',
        'default',
        'zero',
        'negative'
      ])
    })

    it('should handle NaN, Infinity, and -Infinity priorities without corrupting sort order', () => {
      instance.addList([
        { id: 'neg-inf-1', group: 'g', priority: -Infinity },
        { id: 'nan', group: 'g', priority: Number.NaN },
        { id: 'inf-1', group: 'g', priority: Infinity },
        { id: 'default', group: 'g' },
        { id: 'inf-2', group: 'g', priority: Infinity },
        { id: 'neg-inf-2', group: 'g', priority: -Infinity }
      ])

      expect(instance.getByGroup('g').map(item => item.id)).toEqual([
        'inf-1',
        'inf-2',
        'nan',
        'default',
        'neg-inf-1',
        'neg-inf-2'
      ])
    })

    it('should treat addList([]) as a no-op without re-sorting', () => {
      instance.addList([
        { id: 'high', group: 'g', priority: 900 },
        { id: 'low', group: 'g', priority: 100 }
      ])
      const sortSpy = vi.spyOn(Array.prototype, 'sort')

      try {
        expect(instance.addList([])).toBe(instance)
        expect(sortSpy).not.toHaveBeenCalled()
        expect(instance.getByGroup('g').map(item => item.id)).toEqual(['high', 'low'])
      } finally {
        sortSpy.mockRestore()
      }
    })

    it('should handle duplicate ids inside addList keeping the last entry', () => {
      const returnedInstance = instance.addList([
        { id: 'dup', group: 'a', priority: 100, data: { label: 'first' } },
        { id: 'dup', group: 'b', priority: 200, data: { label: 'second' } }
      ])

      expect(returnedInstance).toBe(instance)
      expect(instance.getList(true)).toHaveLength(1)
      expect(instance.get<{ label: string }>('dup')?.group).toBe('b')
      expect(instance.get<{ label: string }>('dup')?.data?.label).toBe('second')
    })

    it('should remove an entry by id without affecting other entries', () => {
      instance.addList([
        { id: 'a', group: 'g1' },
        { id: 'b', group: 'g1' }
      ])

      expect(instance.remove('a')).toBe(instance)
      expect(instance.has('a', true)).toBe(false)
      expect(instance.has('b')).toBe(true)
    })

    it('should remove all entries belonging to a group', () => {
      instance.addList([
        { id: 'a1', group: 'alpha' },
        { id: 'a2', group: 'alpha' },
        { id: 'b1', group: 'beta' }
      ])

      expect(instance.removeByGroup('alpha')).toBe(instance)
      expect(instance.hasGroup('alpha', true)).toBe(false)
      expect(instance.hasGroup('beta')).toBe(true)
      expect(instance.getList().map(item => item.id)).toEqual(['b1'])
    })

    it('should clear all entries on reset()', () => {
      instance.addList([
        { id: 'a', group: 'g1' },
        { id: 'b', group: 'g2' }
      ])

      expect(instance.reset()).toBe(instance)
      expect(instance.getList(true)).toEqual([])
    })

    it('should return shallow copies from getList so external mutation does not corrupt internal state', () => {
      instance.add({ id: 'a', group: 'g1' })

      const list = instance.getList(true)
      list.pop()

      expect(instance.has('a')).toBe(true)
      expect(instance.getList(true)).toHaveLength(1)
    })
  })

  describe('Active predicate filtering', () => {
    it('should treat entries without isActive as active by default', () => {
      instance.add({ id: 'default-active', group: 'g' })

      expect(instance.is('default-active')).toBe(true)
      expect(instance.has('default-active')).toBe(true)
      expect(instance.hasGroup('g')).toBe(true)
      expect(instance.get('default-active')).toBeDefined()
    })

    it('should dynamically evaluate isActive with item data', () => {
      const state = { enabled: false }
      const isActive = vi.fn((data?: { flag: { enabled: boolean } }) => Boolean(data?.flag.enabled))

      instance.add({
        id: 'feature',
        group: 'flags',
        data: { flag: state },
        isActive
      })

      expect(instance.is('feature')).toBe(false)
      expect(instance.has('feature')).toBe(true)
      expect(instance.has('feature', false)).toBe(false)
      expect(instance.hasGroup('flags')).toBe(false)
      expect(instance.hasGroup('flags', true)).toBe(true)
      expect(instance.get('feature')).toBeUndefined()
      expect(instance.get('feature', true)?.id).toBe('feature')
      expect(instance.getByGroup('flags')).toEqual([])
      expect(instance.getByGroup('flags', true).map(item => item.id)).toEqual(['feature'])
      expect(instance.getList()).toEqual([])
      expect(instance.getList(true).map(item => item.id)).toEqual(['feature'])

      state.enabled = true

      expect(instance.is('feature')).toBe(true)
      expect(instance.get('feature')?.id).toBe('feature')
      expect(instance.getByGroup('flags').map(item => item.id)).toEqual(['feature'])
      expect(isActive).toHaveBeenCalledWith({ flag: state })
    })

    it('should short-circuit hasGroup after the first active matching entry', () => {
      const firstCheck = vi.fn(() => true)
      const secondCheck = vi.fn(() => true)

      instance.addList([
        { id: 'first', group: 'flags', priority: 900, isActive: firstCheck },
        { id: 'second', group: 'flags', priority: 100, isActive: secondCheck }
      ])

      expect(instance.hasGroup('flags')).toBe(true)
      expect(firstCheck).toHaveBeenCalledTimes(1)
      expect(secondCheck).not.toHaveBeenCalled()
    })
  })

  describe('Execution', () => {
    it('should execute an active entry passing its data payload', () => {
      const execute = vi.fn((data?: { factor: number }) => (data?.factor ?? 0) * 10)

      instance.add({
        id: 'calc',
        group: 'math',
        data: { factor: 3 },
        execute
      })

      const result = instance.execute<number>('calc')

      expectTypeOf(result).toEqualTypeOf<number | undefined>()
      expect(result).toBe(30)
      expect(execute).toHaveBeenCalledTimes(1)
      expect(execute).toHaveBeenCalledWith({ factor: 3 })
    })

    it('should return undefined when executing missing, inactive, or non-executable entries', () => {
      const inactiveExecute = vi.fn(() => 'should-not-run')

      instance.addList([
        { id: 'inactive', group: 'g', isActive: () => false, execute: inactiveExecute },
        { id: 'data-only', group: 'g', data: { value: 1 } }
      ])

      expect(instance.execute('missing')).toBeUndefined()
      expect(instance.execute('inactive')).toBeUndefined()
      expect(instance.execute('data-only')).toBeUndefined()
      expect(inactiveExecute).not.toHaveBeenCalled()
    })

    it('should execute active group entries in descending priority order and preserve falsy results', () => {
      const callOrder: string[] = []

      instance.addList([
        {
          id: 'low',
          group: 'pipeline',
          priority: 100,
          data: { value: 0 },
          execute: (data?: { value: number }) => {
            callOrder.push('low')
            return data?.value
          }
        },
        {
          id: 'inactive',
          group: 'pipeline',
          priority: 999,
          isActive: () => false,
          execute: () => {
            callOrder.push('inactive')
            return 'skip'
          }
        },
        {
          id: 'no-execute',
          group: 'pipeline',
          priority: 700,
          data: { value: 99 }
        },
        {
          id: 'high',
          group: 'pipeline',
          priority: 800,
          data: { value: false },
          execute: (data?: { value: boolean }) => {
            callOrder.push('high')
            return data?.value
          }
        },
        {
          id: 'other-group',
          group: 'other',
          priority: 1000,
          execute: () => {
            callOrder.push('other')
            return 'other'
          }
        }
      ])

      const results = instance.executeByGroup('pipeline')

      expect(callOrder).toEqual(['high', 'low'])
      expect(results).toEqual([false, 0])
    })

    it('should pass undefined to execute when data is omitted', () => {
      const execute = vi.fn(() => 'done')

      instance.add({ id: 'no-data', group: 'g', execute })

      expect(instance.execute('no-data')).toBe('done')
      expect(execute).toHaveBeenCalledWith(undefined)
    })

    it('should propagate errors thrown by execute callbacks', () => {
      instance.add({
        id: 'boom',
        group: 'errors',
        execute: () => {
          throw new Error('execution failed')
        }
      })

      expect(() => instance.execute('boom')).toThrow('execution failed')
    })
  })

  describe('Change callbacks', () => {
    it('should invoke registered callbacks on every actual mutation and ignore no-op operations', () => {
      const listener = vi.fn()

      expect(instance.addCallback(listener)).toBe(instance)
      // Registering the same reference twice should not trigger duplicate calls
      instance.addCallback(listener)

      instance.addList([])
      instance.remove('missing')
      instance.removeByGroup('missing')
      instance.reset()
      expect(listener).not.toHaveBeenCalled()

      instance.add({ id: 'one', group: 'g1' })
      instance.addList([
        { id: 'two', group: 'g1' },
        { id: 'three', group: 'g2' }
      ])
      instance.remove('two')
      instance.removeByGroup('g1')
      instance.reset()

      expect(listener.mock.calls).toEqual([
        ['add'],
        ['addList'],
        ['remove'],
        ['removeByGroup'],
        ['reset']
      ])

      // Callbacks remain registered after reset()
      instance.add({ id: 'after-reset', group: 'g3' })
      expect(listener).toHaveBeenLastCalledWith('add')

      expect(instance.removeCallback(listener)).toBe(instance)
      instance.add({ id: 'after-unsubscribe', group: 'g3' })
      expect(listener).toHaveBeenCalledTimes(6)
    })

    it('should isolate callback errors via ErrorCenter and skip callbacks removed mid-notification', () => {
      const errorHandler = vi.fn()
      ErrorCenter.setIsConsole(false)
      ErrorCenter.addHandler('registry', errorHandler)

      const secondListener = vi.fn()
      const thirdListener = vi.fn()
      const failingListener = vi.fn(() => {
        instance.removeCallback(secondListener)
        throw new Error('hook failed')
      })

      instance.addCallback(failingListener)
      instance.addCallback(secondListener)
      instance.addCallback(thirdListener)

      expect(() => instance.add({ id: 'item', group: 'g' })).not.toThrow()
      expect(failingListener).toHaveBeenCalledWith('add')
      expect(secondListener).not.toHaveBeenCalled()
      expect(thirdListener).toHaveBeenCalledWith('add')
      expect(errorHandler).toHaveBeenCalledWith(expect.objectContaining({
        group: 'registry',
        code: 'callback'
      }))
    })

    it('should not loop infinitely when a callback registers another callback during notification', () => {
      const dynamicallyAdded = vi.fn()
      const registrar = vi.fn(() => {
        instance.addCallback(dynamicallyAdded)
      })

      instance.addCallback(registrar)
      instance.add({ id: 'first', group: 'g' })

      expect(registrar).toHaveBeenCalledTimes(1)
      expect(dynamicallyAdded).not.toHaveBeenCalled()

      instance.add({ id: 'second', group: 'g' })
      expect(dynamicallyAdded).toHaveBeenCalledTimes(1)
    })
  })
})
