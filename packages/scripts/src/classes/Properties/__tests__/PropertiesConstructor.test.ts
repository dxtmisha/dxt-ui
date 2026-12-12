import { afterEach, describe, expect, it, vi } from 'vitest'
import { FileSystem } from '@dxtmisha/config'
import { PropertiesConstructor } from '../PropertiesConstructor'

describe('PropertiesConstructor', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns the root project path when @dxtmisha modules directory is non-empty', () => {
    vi.spyOn(FileSystem, 'readDir').mockImplementation((path) => {
      if (String(path).endsWith('workspace/node_modules/@dxtmisha')) {
        return ['constructor']
      }
      return []
    })

    const result = PropertiesConstructor.getRootProject('/workspace/packages/app')
    expect(result).toBe('/workspace/node_modules/@dxtmisha')
  })

  it('returns undefined when @dxtmisha modules directory is not found within maxDepth', () => {
    vi.spyOn(FileSystem, 'readDir').mockReturnValue([])

    const result = PropertiesConstructor.getRootProject('/workspace/packages/app', 2)
    expect(result).toBeUndefined()
  })
})
