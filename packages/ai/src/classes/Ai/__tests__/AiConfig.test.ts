import { describe, expect, it, vi } from 'vitest'
import { AiConfig } from '../AiConfig'

describe('AiConfig', () => {
  it('manages config, key, model, provider name, nested options, details, and invalidation callbacks', () => {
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
    expect(config.getOptions()).toEqual({
      temperature: 0.3
    })
    expect(config.getDetails()).toBe(' (temperature: 0.3)')

    config.setModel('grok-4')
    expect(onInvalidate).toHaveBeenNthCalledWith(1, false)
    expect(config.getModel()).toBe('grok-4')

    config.setKey('key-2')
    expect(onInvalidate).toHaveBeenNthCalledWith(2, true)
    expect(config.getKey()).toBe('key-2')

    config.setProvider('anthropic')
    expect(onInvalidate).toHaveBeenNthCalledWith(3, true)
    expect(config.getProvider()).toBe('anthropic')

    config.setOptions({ temperature: 0.7 })
    expect(onInvalidate).toHaveBeenNthCalledWith(4, true)
    expect(config.getOptions()).toEqual({ temperature: 0.7 })

    config.set({ provider: 'openai', key: 'key-3', model: 'gpt-4o' })
    expect(onInvalidate).toHaveBeenNthCalledWith(5, true)
    expect(config.get()).toEqual({ provider: 'openai', key: 'key-3', model: 'gpt-4o', options: {} })
    expect(config.isCompress()).toBe(false)
    expect(config.getCompress()).toEqual({})

    config.setCompress({ maxSize: 800, mime: 'image/jpeg' })
    expect(onInvalidate).toHaveBeenNthCalledWith(6, false)
    expect(config.isCompress()).toBe(true)
    expect(config.getCompress()).toEqual({ maxSize: 800, mime: 'image/jpeg' })

    config.setCompress({ mime: 'image/webp' })
    expect(config.getCompress()).toEqual({ mime: 'image/webp' })

    config.setCompress(false)
    expect(onInvalidate).toHaveBeenNthCalledWith(8, false)
    expect(config.isCompress()).toBe(false)
    expect(config.getCompress()).toEqual({})

    expect(config.getMaxRetries()).toBe(0)
    config.setMaxRetries(3)
    expect(onInvalidate).toHaveBeenNthCalledWith(9, false)
    expect(config.getMaxRetries()).toBe(3)
    config.setMaxRetries(-2)
    expect(config.getMaxRetries()).toBe(0)

    expect(config.isLogger()).toBe(true)
    expect(config.getLogger()).toBe(true)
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
    expect(onInvalidate).toHaveBeenNthCalledWith(13, true)
    expect(config.getBaseURL()).toBe('https://custom.example.com')

    config.setHeaders({ Authorization: 'Bearer 123' })
    expect(onInvalidate).toHaveBeenNthCalledWith(14, true)
    expect(config.getHeaders()).toEqual({ Authorization: 'Bearer 123' })

    expect(config.getId()).toBeUndefined()
    config.setId('tenant-a')
    expect(onInvalidate).toHaveBeenNthCalledWith(15, true)
    expect(config.getId()).toBe('tenant-a')
  })
})
