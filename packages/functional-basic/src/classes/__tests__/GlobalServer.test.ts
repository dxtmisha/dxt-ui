// @vitest-environment jsdom
import { describe, it, expect, expectTypeOf, beforeEach, vi, afterEach } from 'vitest'
import type { GlobalServer as GlobalServerClass } from '../GlobalServer'

describe('GlobalServer', () => {
  let GlobalServer: typeof GlobalServerClass

  beforeEach(async () => {
    vi.resetModules()
    const module = await import('../GlobalServer')
    GlobalServer = module.GlobalServer
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should keep the storage field private at runtime and not expose reset', () => {
    expect(Reflect.get(GlobalServer, 'item')).toBeUndefined()
    expect(Reflect.get(GlobalServer, 'reset')).toBeUndefined()
  })

  describe('add and get', () => {
    it('should store and retrieve values of various types including falsy and nested values', () => {
      GlobalServer.add({
        myKey: 'hello',
        count: 42,
        zero: 0,
        flag: false,
        empty: '',
        nullValue: null,
        nested: { theme: 'dark', items: [1, 2, 3] }
      })

      expect(GlobalServer.get<string>('myKey')).toBe('hello')
      expect(GlobalServer.get<number>('count')).toBe(42)
      expect(GlobalServer.get<number>('zero')).toBe(0)
      expect(GlobalServer.get<boolean>('flag')).toBe(false)
      expect(GlobalServer.get<string>('empty')).toBe('')
      expect(GlobalServer.get<null>('nullValue')).toBeNull()
      expect(GlobalServer.get<{ theme: string, items: number[] }>('nested')).toEqual({
        theme: 'dark',
        items: [1, 2, 3]
      })
    })

    it('should only allow adding once when non-empty (first-write-wins)', () => {
      GlobalServer.add({ myKey: 'first', count: 10 })
      GlobalServer.add({ myKey: 'second', extraKey: 'ignored' })

      expect(GlobalServer.get('myKey')).toBe('first')
      expect(GlobalServer.get('count')).toBe(10)
      expect(GlobalServer.get('extraKey')).toBeUndefined()
    })

    it('should allow adding data if a previous add call passed an empty object', () => {
      GlobalServer.add({})
      GlobalServer.add({ initializedAfterEmpty: 'success' })

      expect(GlobalServer.get('initializedAfterEmpty')).toBe('success')
    })

    it('should return undefined for an unknown key or Object.prototype keys', () => {
      GlobalServer.add({ known: 'value' })
      const missing = GlobalServer.get<string>('nonExistentKey')

      expectTypeOf(missing).toEqualTypeOf<string | undefined>()
      expect(missing).toBeUndefined()
      expect(GlobalServer.get('toString')).toBeUndefined()
      expect(GlobalServer.get('constructor')).toBeUndefined()
    })

    it('should return defaultValue when key is missing and preserve stored falsy values', () => {
      GlobalServer.add({ flag: false })

      const fallback = GlobalServer.get('missing', true)

      expectTypeOf(fallback).toEqualTypeOf<boolean>()
      expect(fallback).toBe(true)
      expect(GlobalServer.get('flag', true)).toBe(false)
    })

    it('should skip reserved prototype keys in server JSON data', () => {
      GlobalServer.add(JSON.parse('{"__proto__":{"featureEnabled":true},"constructor":1,"prototype":2,"site":"example"}'))

      expect(GlobalServer.get('site')).toBe('example')
      expect(GlobalServer.get('featureEnabled')).toBeUndefined()
      expect(GlobalServer.get('__proto__')).toBeUndefined()
      expect(GlobalServer.get('constructor')).toBeUndefined()
      expect(GlobalServer.get('prototype')).toBeUndefined()
    })

    it('should allow initialization after data containing only reserved keys', () => {
      GlobalServer.add(JSON.parse('{"__proto__":{},"constructor":1,"prototype":2}'))
      GlobalServer.add({ site: 'example' })

      expect(GlobalServer.get('site')).toBe('example')
    })

    it('should allow a retry when reading the initial data throws', () => {
      const data = {
        site: 'partial',
        get unavailable(): string {
          throw new Error('Unavailable')
        }
      }

      expect(() => GlobalServer.add(data)).toThrow('Unavailable')
      expect(GlobalServer.get('site')).toBeUndefined()

      GlobalServer.add({ site: 'complete' })

      expect(GlobalServer.get('site')).toBe('complete')
    })

    it('should preserve the first committed data during reentrant initialization', () => {
      GlobalServer.add({
        get site(): string {
          GlobalServer.add({ site: 'first' })
          return 'second'
        }
      })

      expect(GlobalServer.get('site')).toBe('first')
    })
  })

  describe('SSR process-wide sharing', () => {
    it('should share a single storage across different SSR request contexts', async () => {
      const isDomRuntimeModule = await import('../../functions/isDomRuntime')
      const { ServerStorage } = await import('../ServerStorage')

      vi.spyOn(isDomRuntimeModule, 'isDomRuntime').mockReturnValue(false)
      ServerStorage.reset()

      const contextFirst: Record<string, unknown> = {}
      const contextSecond: Record<string, unknown> = {}
      let activeContext = contextFirst

      ServerStorage.init(() => activeContext)

      GlobalServer.add({ appVersion: '1.0.0' })
      expect(GlobalServer.get('appVersion')).toBe('1.0.0')

      activeContext = contextSecond
      expect(GlobalServer.get('appVersion')).toBe('1.0.0')

      GlobalServer.add({ appVersion: '2.0.0' })
      expect(GlobalServer.get('appVersion')).toBe('1.0.0')

      ServerStorage.reset()
      expect(GlobalServer.get('appVersion')).toBe('1.0.0')
    })

    it('should keep storage independent from Global', async () => {
      const { Global } = await import('../Global')
      const { ServerStorage } = await import('../ServerStorage')

      ServerStorage.reset()

      Global.add({ source: 'request' })
      GlobalServer.add({ source: 'server' })

      expect(Global.get('source')).toBe('request')
      expect(GlobalServer.get('source')).toBe('server')
    })
  })
})
