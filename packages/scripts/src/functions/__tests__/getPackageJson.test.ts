import { afterEach, describe, expect, it, vi } from 'vitest'
import { getPackageJson } from '../getPackageJson'
import { FileSystem } from '@dxtmisha/config'
import { UI_FILE_PACKAGE } from '../../config'

describe('getPackageJson', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('reads package.json from default root file when no path is provided', () => {
    const mockPackage = { name: '@dxtmisha/scripts', version: '1.0.0' }
    vi.spyOn(FileSystem, 'readFile').mockReturnValue(mockPackage as any)

    const result = getPackageJson()
    expect(result).toEqual(mockPackage)
    expect(FileSystem.readFile).toHaveBeenCalledWith(UI_FILE_PACKAGE)
  })

  it('reads package.json from directory path', () => {
    const mockPackage = { name: '@dxtmisha/core' }
    vi.spyOn(FileSystem, 'isDir').mockReturnValue(true)
    vi.spyOn(FileSystem, 'getPathFile').mockReturnValue(['packages', 'core', 'package.json'] as any)
    vi.spyOn(FileSystem, 'readFile').mockReturnValue(mockPackage as any)

    const result = getPackageJson(['packages', 'core'])
    expect(result).toEqual(mockPackage)
  })

  it('reads package.json directly when path points to a file', () => {
    const mockPackage = { name: '@dxtmisha/ui' }
    vi.spyOn(FileSystem, 'isDir').mockReturnValue(false)
    vi.spyOn(FileSystem, 'readFile').mockReturnValue(mockPackage as any)

    const result = getPackageJson('packages/ui/package.json')
    expect(result).toEqual(mockPackage)
    expect(FileSystem.readFile).toHaveBeenCalledWith('packages/ui/package.json')
  })
})
