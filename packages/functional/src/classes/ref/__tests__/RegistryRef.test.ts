import { beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { computed, effectScope, ref, watch } from 'vue'
import { Registry, type RegistryItem } from '@dxtmisha/functional-basic'
import { RegistryRef } from '../RegistryRef'

describe('RegistryRef', () => {
  beforeEach(() => {
    Registry.reset()
  })

  it('reuses a single read-only version ref and updates on Registry mutations', () => {
    const firstVersion = RegistryRef.getVersion()
    const secondVersion = RegistryRef.getVersion()
    const initialValue = firstVersion.value

    expect(secondVersion).toBe(firstVersion)

    // No-op mutations must not bump version
    Registry.addList([])
    Registry.remove('missing')
    Registry.removeByGroup('missing')
    Registry.reset()
    expect(firstVersion.value).toBe(initialValue)

    Registry.add({ id: 'one', group: 'g' })
    expect(firstVersion.value).toBe(initialValue + 1)

    Registry.remove('one')
    expect(firstVersion.value).toBe(initialValue + 2)
  })

  it('keeps the version ref alive when a calling effect scope stops', () => {
    const scope = effectScope()
    let versionRef: ReturnType<typeof RegistryRef.getVersion>

    scope.run(() => {
      versionRef = RegistryRef.getVersion()
    })

    const before = versionRef!.value
    scope.stop()

    Registry.add({ id: 'after-stop', group: 'g' })
    expect(versionRef!.value).toBe(before + 1)
  })

  it('reactively updates is, has, hasGroup, get, getByGroup, and getList on mutations', () => {
    const isOne = RegistryRef.is('one')
    const hasOne = RegistryRef.has('one')
    const hasOneActive = RegistryRef.has('one', false)
    const hasGroup = RegistryRef.hasGroup('settings')
    const oneItem = RegistryRef.get<{ mode: string }>('one')
    const groupItems = RegistryRef.getByGroup('settings')
    const allItems = RegistryRef.getList()

    expectTypeOf(oneItem.value).toEqualTypeOf<RegistryItem<{ mode: string }, unknown> | undefined>()
    expect(isOne.value).toBe(false)
    expect(hasOne.value).toBe(false)
    expect(hasGroup.value).toBe(false)
    expect(oneItem.value).toBeUndefined()
    expect(groupItems.value).toEqual([])
    expect(allItems.value).toEqual([])

    RegistryRef.add({
      id: 'one',
      group: 'settings',
      priority: 100,
      data: { mode: 'dark' },
      isActive: () => false
    })

    expect(isOne.value).toBe(false)
    expect(hasOne.value).toBe(true)
    expect(hasOneActive.value).toBe(false)
    expect(hasGroup.value).toBe(false)
    expect(oneItem.value).toBeUndefined()
    expect(groupItems.value).toEqual([])

    RegistryRef.add({
      id: 'one',
      group: 'settings',
      priority: 800,
      data: { mode: 'light' }
    })

    expect(isOne.value).toBe(true)
    expect(hasOneActive.value).toBe(true)
    expect(hasGroup.value).toBe(true)
    expect(oneItem.value?.data?.mode).toBe('light')
    expect(groupItems.value.map(item => item.id)).toEqual(['one'])
    expect(allItems.value.map(item => item.id)).toEqual(['one'])

    RegistryRef.addList([
      { id: 'two', group: 'settings', priority: 900 },
      { id: 'three', group: 'other', priority: 500 }
    ])

    expect(groupItems.value.map(item => item.id)).toEqual(['two', 'one'])
    expect(allItems.value.map(item => item.id)).toEqual(['two', 'one', 'three'])

    RegistryRef.remove('two')
    expect(groupItems.value.map(item => item.id)).toEqual(['one'])

    RegistryRef.removeByGroup('settings')
    expect(hasGroup.value).toBe(false)
    expect(allItems.value.map(item => item.id)).toEqual(['three'])

    RegistryRef.reset()
    expect(allItems.value).toEqual([])

    // Subscription stays active after reset()
    RegistryRef.add({ id: 'reborn', group: 'settings' })
    expect(allItems.value.map(item => item.id)).toEqual(['reborn'])
    expect(groupItems.value.map(item => item.id)).toEqual(['reborn'])
  })

  it('tracks reactive Vue refs read inside isActive and skips watcher updates for unchanged get() references', () => {
    const enabled = ref(false)
    const itemSpy = vi.fn()

    RegistryRef.add({
      id: 'flag',
      group: 'flags',
      isActive: () => enabled.value
    })

    const activeFlag = RegistryRef.is('flag')
    const itemRef = RegistryRef.get('flag')
    const stopWatch = watch(itemRef, itemSpy, { flush: 'sync' })

    expect(activeFlag.value).toBe(false)
    enabled.value = true
    expect(activeFlag.value).toBe(true)
    expect(itemSpy).toHaveBeenCalledTimes(1)

    // Unrelated entry mutation keeps the same item reference for get('flag')
    Registry.add({ id: 'other', group: 'other' })
    expect(itemSpy).toHaveBeenCalledTimes(1)

    stopWatch()
  })

  it('tracks reactive ref arguments for id, group, and includeInactive', () => {
    RegistryRef.addList([
      { id: 'a', group: 'alpha', data: { label: 'A' }, isActive: () => false },
      { id: 'b', group: 'beta', data: { label: 'B' } }
    ])

    const selectedId = ref('a')
    const includeInactive = ref(false)
    const selectedGroup = ref('alpha')

    const itemRef = RegistryRef.get<{ label: string }>(selectedId, includeInactive)
    const groupRef = RegistryRef.getByGroup(selectedGroup, includeInactive)

    expect(itemRef.value).toBeUndefined()
    expect(groupRef.value).toEqual([])

    includeInactive.value = true
    expect(itemRef.value?.data?.label).toBe('A')
    expect(groupRef.value.map(item => item.id)).toEqual(['a'])

    selectedId.value = 'b'
    selectedGroup.value = 'beta'
    expect(itemRef.value?.data?.label).toBe('B')
    expect(groupRef.value.map(item => item.id)).toEqual(['b'])
  })

  it('triggers watchers and supports direct tracking via getVersion() inside computed()', () => {
    const spy = vi.fn()
    const summary = computed(() => {
      void RegistryRef.getVersion().value
      return Registry.getByGroup('pipeline').map(item => item.id)
    })

    const stopWatch = watch(summary, spy, { flush: 'sync' })

    Registry.add({ id: 'step-1', group: 'pipeline' })
    expect(summary.value).toEqual(['step-1'])
    expect(spy).toHaveBeenCalledWith(['step-1'], [], expect.anything())

    stopWatch()
  })

  it('delegates addCallback, removeCallback, execute, and executeByGroup to Registry', () => {
    const listener = vi.fn()
    RegistryRef.addCallback(listener)

    RegistryRef.add({
      id: 'calc',
      group: 'math',
      data: { value: 7 },
      execute: (data?: { value: number }) => (data?.value ?? 0) * 2
    })

    expect(listener).toHaveBeenCalledWith('add')
    expect(RegistryRef.execute<number>('calc')).toBe(14)
    expect(RegistryRef.executeByGroup<number>('math')).toEqual([14])

    RegistryRef.removeCallback(listener)
    RegistryRef.remove('calc')
    expect(listener).toHaveBeenCalledTimes(1)
  })
})
