import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { AiConfig } from '../AiConfig'
import type {
  AiCallOptions,
  AiConfigOptions,
  AiImageCompressOptions,
  AiLoggerOption
} from '../../../types/aiTypes'

describe('AiConfig', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path, getters, setters, and invalidation)', () => {
    it('initializes with default values when constructed without arguments', () => {
      const config = new AiConfig()

      expect(config.isCompress()).toBe(false)
      expect(config.isLogger()).toBe(true)
      expect(config.get()).toEqual({ options: {} })
      expect(config.getBaseURL()).toBeUndefined()
      expect(config.getCompress()).toEqual({})
      expect(config.getDetails()).toBe('')
      expect(config.getHeaders()).toBeUndefined()
      expect(config.getId()).toBeUndefined()
      expect(config.getKey()).toBeUndefined()
      expect(config.getLogger()).toBe(true)
      expect(config.getMaxRetries()).toBe(0)
      expect(config.getModel()).toBeUndefined()
      expect(config.getOptions()).toEqual({})
      expect(config.getProvider()).toBeUndefined()
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('manages config fields, fluent chaining, and resetClient invalidation flags', () => {
      const onInvalidate = vi.fn()

      const config = new AiConfig(
        {
          provider: 'xai',
          key: 'key-1',
          model: 'grok-3',
          baseURL: 'https://api.example.com',
          headers: { 'x-test': '1' },
          options: {
            temperature: 0.3
          }
        },
        onInvalidate
      )

      expect(config.getProvider()).toBe('xai')
      expect(config.getKey()).toBe('key-1')
      expect(config.getModel()).toBe('grok-3')
      expect(config.getBaseURL()).toBe('https://api.example.com')
      expect(config.getHeaders()).toEqual({ 'x-test': '1' })
      expect(config.getOptions()).toEqual({ temperature: 0.3 })
      expect(config.getDetails()).toBe(' (temperature: 0.3)')

      expect(config.setModel('grok-4')).toBe(config)
      expect(onInvalidate).toHaveBeenNthCalledWith(1, false)
      expect(config.getModel()).toBe('grok-4')

      expect(config.setKey('key-2')).toBe(config)
      expect(onInvalidate).toHaveBeenNthCalledWith(2, true)
      expect(config.getKey()).toBe('key-2')

      expect(config.setProvider('anthropic')).toBe(config)
      expect(onInvalidate).toHaveBeenNthCalledWith(3, true)
      expect(config.getProvider()).toBe('anthropic')

      expect(config.setOptions({ temperature: 0.7 })).toBe(config)
      expect(onInvalidate).toHaveBeenNthCalledWith(4, true)
      expect(config.getOptions()).toEqual({ temperature: 0.7 })

      expect(config.set({ provider: 'openai', key: 'key-3', model: 'gpt-4o' })).toBe(config)
      expect(onInvalidate).toHaveBeenNthCalledWith(5, true)
      expect(config.get()).toEqual({ provider: 'openai', key: 'key-3', model: 'gpt-4o', options: {} })
      expect(config.isCompress()).toBe(false)
      expect(config.getCompress()).toEqual({})

      expect(config.setCompress({ maxSize: 800, mime: 'image/jpeg' })).toBe(config)
      expect(onInvalidate).toHaveBeenNthCalledWith(6, false)
      expect(config.isCompress()).toBe(true)
      expect(config.getCompress()).toEqual({ maxSize: 800, mime: 'image/jpeg' })

      config.setCompress({ mime: 'image/webp' })
      expect(onInvalidate).toHaveBeenNthCalledWith(7, false)
      expect(config.getCompress()).toEqual({ mime: 'image/webp' })

      config.setCompress(false)
      expect(onInvalidate).toHaveBeenNthCalledWith(8, false)
      expect(config.isCompress()).toBe(false)
      expect(config.getCompress()).toEqual({})

      config.setMaxRetries(3)
      expect(onInvalidate).toHaveBeenNthCalledWith(9, false)
      expect(config.getMaxRetries()).toBe(3)

      config.setLogger(false)
      expect(onInvalidate).toHaveBeenNthCalledWith(10, false)
      expect(config.isLogger()).toBe(false)
      expect(config.getLogger()).toBe(false)

      const customLogger = vi.fn()
      config.setLogger(customLogger)
      expect(onInvalidate).toHaveBeenNthCalledWith(11, false)
      expect(config.isLogger()).toBe(true)
      expect(config.getLogger()).toBe(customLogger)

      config.setBaseURL('https://custom.example.com')
      expect(onInvalidate).toHaveBeenNthCalledWith(12, true)
      expect(config.getBaseURL()).toBe('https://custom.example.com')

      config.setHeaders({ Authorization: 'Bearer 123' })
      expect(onInvalidate).toHaveBeenNthCalledWith(13, true)
      expect(config.getHeaders()).toEqual({ Authorization: 'Bearer 123' })

      config.setId('tenant-a')
      expect(onInvalidate).toHaveBeenNthCalledWith(14, true)
      expect(config.getId()).toBe('tenant-a')

      expect(config.setTimeoutMs(5000)).toBe(config)
      expect(onInvalidate).toHaveBeenNthCalledWith(15, false)
      expect(config.getTimeoutMs()).toBe(5000)
    })

    it('supports clearing optional fields via setters and default arguments', () => {
      const config = new AiConfig({
        id: 'tenant-1',
        provider: 'openai',
        key: 'secret',
        model: 'gpt-4o',
        baseURL: 'https://api.example.com',
        headers: { 'x-a': '1' },
        options: { temperature: 0.5 },
        compress: false,
        logger: false,
        timeoutMs: 3000
      })

      config
        .setId()
        .setProvider()
        .setKey()
        .setModel()
        .setBaseURL()
        .setHeaders()
        .setOptions()
        .setCompress()
        .setLogger()
        .setMaxRetries(4)
        .setMaxRetries()
        .setTimeoutMs()

      expect(config.getId()).toBeUndefined()
      expect(config.getProvider()).toBeUndefined()
      expect(config.getKey()).toBeUndefined()
      expect(config.getModel()).toBeUndefined()
      expect(config.getBaseURL()).toBeUndefined()
      expect(config.getHeaders()).toBeUndefined()
      expect(config.getOptions()).toEqual({})
      expect(config.isCompress()).toBe(true)
      expect(config.getCompress()).toEqual({})
      expect(config.isLogger()).toBe(true)
      expect(config.getLogger()).toBe(true)
      expect(config.getMaxRetries()).toBe(0)
      expect(config.getTimeoutMs()).toBeUndefined()

      config.set()
      expect(config.get()).toEqual({ options: {} })
    })

    it('exposes exact return types for getters', () => {
      const config = new AiConfig()

      expectTypeOf(config.get()).toEqualTypeOf<AiConfigOptions>()
      expectTypeOf(config.getCompress()).toEqualTypeOf<AiImageCompressOptions>()
      expectTypeOf(config.getOptions()).toEqualTypeOf<AiCallOptions>()
      expectTypeOf(config.getLogger()).toEqualTypeOf<AiLoggerOption>()
      expectTypeOf(config.getMaxRetries()).toEqualTypeOf<number>()
      expectTypeOf(config.getTimeoutMs()).toEqualTypeOf<number | undefined>()
      expectTypeOf(config.getDetails()).toEqualTypeOf<string>()
    })
  })

  describe('Boundary values, numeric extremes, and diagnostic details formatting', () => {
    it('normalizes maxRetries for 0, fractional, negative, NaN, and Infinity values', () => {
      const config = new AiConfig()

      config.setMaxRetries(0)
      expect(config.getMaxRetries()).toBe(0)

      config.setMaxRetries(2.9)
      expect(config.getMaxRetries()).toBe(2)

      config.setMaxRetries(-5)
      expect(config.getMaxRetries()).toBe(0)

      config.setMaxRetries(Number.NaN)
      expect(config.getMaxRetries()).toBe(0)

      config.setMaxRetries(Number.POSITIVE_INFINITY)
      expect(config.getMaxRetries()).toBe(0)

      config.setMaxRetries(Number.NEGATIVE_INFINITY)
      expect(config.getMaxRetries()).toBe(0)
    })

    it('normalizes timeoutMs for 0, fractional, negative, NaN, and Infinity values', () => {
      const config = new AiConfig()

      config.setTimeoutMs(0)
      expect(config.getTimeoutMs()).toBeUndefined()

      config.setTimeoutMs(0.9)
      expect(config.getTimeoutMs()).toBeUndefined()

      config.setTimeoutMs(1)
      expect(config.getTimeoutMs()).toBe(1)

      config.setTimeoutMs(1500.9)
      expect(config.getTimeoutMs()).toBe(1500)

      config.setTimeoutMs(-100)
      expect(config.getTimeoutMs()).toBeUndefined()

      config.setTimeoutMs(Number.NaN)
      expect(config.getTimeoutMs()).toBeUndefined()

      config.setTimeoutMs(Number.POSITIVE_INFINITY)
      expect(config.getTimeoutMs()).toBeUndefined()

      config.setTimeoutMs(Number.NEGATIVE_INFINITY)
      expect(config.getTimeoutMs()).toBeUndefined()
    })

    it('formats getDetails() with falsy values, nested objects, skipped undefined entries, and circular references', () => {
      const config = new AiConfig({
        options: {
          temperature: 0,
          seed: undefined,
          providerOptions: { antigravity: { cwd: '/tmp' } }
        }
      })

      expect(config.getDetails()).toBe(' (temperature: 0, providerOptions: {"antigravity":{"cwd":"/tmp"}})')

      config.setOptions({ temperature: undefined })
      expect(config.getDetails()).toBe('')

      const circular: Record<string, unknown> = {}
      circular.self = circular
      config.setOptions({ providerOptions: circular as AiCallOptions['providerOptions'] })
      expect(config.getDetails()).toBe(' (providerOptions: [object Object])')
    })

    it('never exposes key or headers in getDetails() and preserves Unicode values', () => {
      const config = new AiConfig({
        key: 'sk-super-secret-token',
        headers: { Authorization: 'Bearer secret-header' },
        options: {
          stopSequences: ['Конец', 'Kết thúc 🚀'],
          providerOptions: {
            custom: { label: 'Привет, tiếng Việt' }
          }
        }
      })

      const details = config.getDetails()

      expect(details).not.toContain('sk-super-secret-token')
      expect(details).not.toContain('secret-header')
      expect(details).not.toContain('Authorization')
      expect(details).toContain('stopSequences: ["Конец","Kết thúc 🚀"]')
      expect(details).toContain('Привет, tiếng Việt')
    })

    it('treats compress: true in constructor as enabled with empty options object', () => {
      const config = new AiConfig({ compress: true })

      expect(config.isCompress()).toBe(true)
      expect(config.getCompress()).toEqual({})
    })
  })

  describe('Immutability and instance isolation', () => {
    it('isolates internal state from external mutations of input and returned objects', () => {
      const sourceHeaders: Record<string, string> = { 'x-a': '1' }
      const sourceCompress: AiImageCompressOptions = { maxSize: 1024, mime: 'image/webp' }
      const sourceOptions: AiCallOptions = { temperature: 0.4 }
      const sourceConfig: AiConfigOptions = {
        provider: 'openai',
        headers: sourceHeaders,
        compress: sourceCompress,
        options: sourceOptions
      }

      const config = new AiConfig(sourceConfig)

      sourceConfig.provider = 'mutated'
      sourceHeaders['x-a'] = '999'
      sourceCompress.maxSize = 100
      sourceOptions.temperature = 1

      expect(config.getProvider()).toBe('openai')
      expect(config.getHeaders()).toEqual({ 'x-a': '1' })
      expect(config.getCompress()).toEqual({ maxSize: 1024, mime: 'image/webp' })
      expect(config.getOptions()).toEqual({ temperature: 0.4 })

      const snapshot = config.get()
      snapshot.provider = 'changed'
      if (snapshot.headers) {
        snapshot.headers['x-a'] = 'mutated'
      }
      if (snapshot.options) {
        snapshot.options.temperature = 0.9
      }

      expect(config.getProvider()).toBe('openai')
      expect(config.getHeaders()).toEqual({ 'x-a': '1' })
      expect(config.getOptions()).toEqual({ temperature: 0.4 })

      const returnedHeaders = config.getHeaders()
      if (returnedHeaders) {
        returnedHeaders['x-a'] = 'mutated-via-getter'
      }
      const returnedCompress = config.getCompress()
      returnedCompress.maxSize = 42

      expect(config.getHeaders()).toEqual({ 'x-a': '1' })
      expect(config.getCompress()).toEqual({ maxSize: 1024, mime: 'image/webp' })

      const setterHeaders: Record<string, string> = { 'x-b': '2' }
      const setterCompress: AiImageCompressOptions = { maxSize: 640, mime: 'image/jpeg' }
      const setterOptions: AiCallOptions = { temperature: 0.2, stopSequences: ['END'] }

      config
        .setHeaders(setterHeaders)
        .setCompress(setterCompress)
        .setOptions(setterOptions)

      setterHeaders['x-b'] = 'mutated-after-set'
      setterCompress.maxSize = 10
      setterOptions.temperature = 0.99
      setterOptions.stopSequences?.push('MUTATED')

      expect(config.getHeaders()).toEqual({ 'x-b': '2' })
      expect(config.getCompress()).toEqual({ maxSize: 640, mime: 'image/jpeg' })
      expect(config.getOptions()).toEqual({ temperature: 0.2, stopSequences: ['END'] })
    })

    it('isolates nested options.stopSequences and options.providerOptions while preserving AbortSignal', () => {
      const controller = new AbortController()
      const stopSequences = ['STOP_1']
      const providerOptions: NonNullable<AiCallOptions['providerOptions']> = {
        openai: { user: 'u1' }
      }

      const config = new AiConfig({
        options: {
          abortSignal: controller.signal,
          stopSequences,
          providerOptions
        }
      })

      stopSequences.push('MUTATED')
      providerOptions.anthropic = { cacheControl: { type: 'ephemeral' } }

      const readOptions = config.getOptions()
      expect(readOptions.abortSignal).toBe(controller.signal)
      expect(readOptions.stopSequences).toEqual(['STOP_1'])
      expect(readOptions.providerOptions).toEqual({ openai: { user: 'u1' } })

      readOptions.stopSequences?.push('EXTERNAL')
      if (readOptions.providerOptions) {
        readOptions.providerOptions.google = { safety: 'off' }
      }

      expect(config.getOptions().stopSequences).toEqual(['STOP_1'])
      expect(config.getOptions().providerOptions).toEqual({ openai: { user: 'u1' } })
    })

    it('keeps separate AiConfig instances completely isolated', () => {
      const first = new AiConfig({ provider: 'openai', model: 'gpt-4o' })
      const second = new AiConfig({ provider: 'anthropic', model: 'claude-3-7-sonnet' })

      first.setModel('gpt-4.1')

      expect(first.getModel()).toBe('gpt-4.1')
      expect(second.getModel()).toBe('claude-3-7-sonnet')
      expect(second.getProvider()).toBe('anthropic')
    })
  })
})
