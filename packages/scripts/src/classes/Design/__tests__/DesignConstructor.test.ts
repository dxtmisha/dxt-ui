import { afterEach, describe, expect, it, vi } from 'vitest'
import { DesignConstructor } from '../DesignConstructor'
import { DesignConstructors } from '../DesignConstructors'
import { FileSystem } from '@dxtmisha/config'
import { PropertiesCache } from '../../Properties/PropertiesCache'

describe('DesignConstructor and DesignConstructors', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    PropertiesCache.clear()
  })

  it('initializes DesignConstructor with command name and options', () => {
    vi.spyOn(FileSystem, 'getRoot').mockReturnValue('.')
    const constructor = new DesignConstructor('Button', { variant: 'solid' })

    expect(constructor).toBeDefined()
  })

  it('runs individual constructor when name is provided to DesignConstructors', async () => {
    const makeSpy = vi.spyOn(DesignConstructor.prototype, 'make').mockImplementation(async () => { })
    vi.spyOn(FileSystem, 'readDir').mockReturnValue(['Button'])
    vi.spyOn(FileSystem, 'write').mockImplementation(() => { })
    vi.spyOn(FileSystem, 'writeByPath').mockImplementation(() => { })

    const constructors = new DesignConstructors('Button')
    await constructors.make()

    expect(makeSpy).toHaveBeenCalled()
  })

  it('runs all discovered components when no name is provided to DesignConstructors', async () => {
    const makeSpy = vi.spyOn(DesignConstructor.prototype, 'make').mockImplementation(async () => { })
    vi.spyOn(FileSystem, 'readDir').mockReturnValue(['Button', 'Input', 'Card'])
    vi.spyOn(FileSystem, 'write').mockImplementation(() => { })
    vi.spyOn(FileSystem, 'writeByPath').mockImplementation(() => { })

    const constructors = new DesignConstructors()
    await constructors.make()

    expect(makeSpy).toHaveBeenCalledTimes(3)
  })
})
