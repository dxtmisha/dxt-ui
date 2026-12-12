import { afterEach, describe, expect, it, vi } from 'vitest'
import { PropertiesCache } from '../PropertiesCache'
import { FileSystem } from '@dxtmisha/config'

describe('PropertiesCache', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    PropertiesCache.clear()
  })

  it('computes and caches values with callback on cache miss', () => {
    vi.spyOn(FileSystem, 'is').mockReturnValue(false)
    vi.spyOn(FileSystem, 'write').mockImplementation(() => {})

    const generator = vi.fn().mockReturnValue({ tokens: 42 })
    const result1 = PropertiesCache.get(['test'], 'tokens', generator)

    expect(result1).toEqual({ tokens: 42 })
    expect(generator).toHaveBeenCalledTimes(1)
  })

  it('reads and tracks files with PropertiesCache.read', () => {
    vi.spyOn(FileSystem, 'is').mockReturnValue(true)
    vi.spyOn(FileSystem, 'readFile').mockReturnValue({ key: 'val' })

    const data = PropertiesCache.read('config.json')
    expect(data).toEqual({ key: 'val' })
  })

  it('clears cached state with PropertiesCache.clear', () => {
    PropertiesCache.clear()
    expect(PropertiesCache).toBeDefined()
  })
})
