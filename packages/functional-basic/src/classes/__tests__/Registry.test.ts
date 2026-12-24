import { describe, it, expect, beforeEach, vi } from 'vitest'
import { Registry } from '../Registry'
import { RegistryInstance } from '../RegistryInstance'
import { ServerStorage } from '../ServerStorage'

describe('Registry', () => {
  beforeEach(() => {
    Registry.reset()
    ServerStorage.reset()
  })

  it('should not instantiate RegistryInstance when reset() or removeCallback() is called before initialization', async () => {
    vi.resetModules()
    const { Registry: FreshRegistry } = await import('../Registry')
    const getItemSpy = vi.spyOn(FreshRegistry, 'getItem')
    const listener = vi.fn()

    FreshRegistry.reset()
    FreshRegistry.removeCallback(listener)

    expect(getItemSpy).not.toHaveBeenCalled()
    expect(FreshRegistry.getList(true)).toEqual([])
    getItemSpy.mockRestore()
  })

  it('should return a single shared RegistryInstance across calls', () => {
    const first = Registry.getItem()
    const second = Registry.getItem()

    expect(first).toBeInstanceOf(RegistryInstance)
    expect(second).toBe(first)
  })

  it('should remain shared across different ServerStorage SSR request contexts', () => {
    let activeContext: Record<string, unknown> = {}
    ServerStorage.init(() => activeContext)

    activeContext = { requestId: 'request-1' }
    Registry.add({
      id: 'global-setting',
      group: 'config',
      data: { value: 'shared-across-server' }
    })

    activeContext = { requestId: 'request-2' }
    expect(Registry.has('global-setting')).toBe(true)
    expect(Registry.get<{ value: string }>('global-setting')?.data?.value).toBe('shared-across-server')
  })

  it('should delegate add, addList, get, getByGroup, getList, has, hasGroup, is, remove, removeByGroup, execute, executeByGroup, and reset', () => {
    const executeFirst = vi.fn((data?: { value: string }) => `first:${data?.value}`)
    const executeSecond = vi.fn((data?: { value: string }) => `second:${data?.value}`)

    Registry.add({
      id: 'single',
      group: 'hooks',
      priority: 100,
      data: { value: 'a' },
      execute: executeFirst
    })
    Registry.addList([
      {
        id: 'second',
        group: 'hooks',
        priority: 300,
        data: { value: 'b' },
        execute: executeSecond
      },
      {
        id: 'hidden',
        group: 'hooks',
        isActive: () => false,
        data: { value: 'c' }
      }
    ])

    expect(Registry.is('single')).toBe(true)
    expect(Registry.is('hidden')).toBe(false)
    expect(Registry.has('hidden')).toBe(true)
    expect(Registry.has('hidden', false)).toBe(false)
    expect(Registry.hasGroup('hooks')).toBe(true)
    expect(Registry.get('single')?.id).toBe('single')
    expect(Registry.getByGroup('hooks').map(item => item.id)).toEqual(['second', 'single'])
    expect(Registry.getList(true).map(item => item.id)).toEqual(['hidden', 'second', 'single'])

    expect(Registry.execute<string>('single')).toBe('first:a')
    expect(Registry.executeByGroup<string>('hooks')).toEqual(['second:b', 'first:a'])

    const listener = vi.fn()
    Registry.addCallback(listener)

    Registry.remove('single')
    expect(Registry.has('single')).toBe(false)

    Registry.removeByGroup('hooks')
    expect(Registry.hasGroup('hooks', true)).toBe(false)

    Registry.add({ id: 'temp', group: 'temp' })
    Registry.reset()
    expect(Registry.getList(true)).toEqual([])
    expect(listener.mock.calls).toEqual([
      ['remove'],
      ['removeByGroup'],
      ['add'],
      ['reset']
    ])

    Registry.removeCallback(listener)
    Registry.add({ id: 'silent', group: 'temp' })
    expect(listener).toHaveBeenCalledTimes(4)
  })
})
