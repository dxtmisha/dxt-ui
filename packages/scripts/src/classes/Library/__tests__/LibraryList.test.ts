import { afterEach, describe, expect, it, vi } from 'vitest'
import { LibraryList } from '../LibraryList'
import { LibraryItems } from '../LibraryItems'
import { PropertiesConfig } from '@dxtmisha/config'
import { FileSystem } from '@dxtmisha/config'

class TestLibraryList extends LibraryList {
  public testGetDesigns() {
    return this.getDesigns()
  }

  public testGetReg(names: string[], only?: boolean) {
    return this.getReg(names, only)
  }

  public testGetRegName(names: string[]) {
    return this.getRegName(names)
  }

  public testGetVars() {
    return this.getVars()
  }

  public testGetVarsReg() {
    return this.getVarsReg()
  }

  public testGetComponents() {
    return this.getComponents()
  }
}

describe('LibraryList', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('collects design names and alternative design names', () => {
    vi.spyOn(PropertiesConfig, 'getDesignName').mockReturnValue('c2')
    vi.spyOn(PropertiesConfig, 'getDesignAlternativeName').mockReturnValue(['dxt'])

    const items = new LibraryItems()
    const list = new TestLibraryList(items)

    expect(list.testGetDesigns()).toEqual(['c2', 'dxt'])
  })

  it('generates component regular expressions correctly', () => {
    vi.spyOn(PropertiesConfig, 'getDesignName').mockReturnValue('dxt')
    vi.spyOn(PropertiesConfig, 'getDesignAlternativeName').mockReturnValue([])

    const items = new LibraryItems()
    const list = new TestLibraryList(items)

    const reg = list.testGetReg(['button', 'user-badge'], true)
    expect(reg).toContain('dxt')
    expect(reg).toContain('button')
    expect(list.testGetRegName(['input-phone-dial-code'])).toBe('input-?phone-?dial-?code')
  })

  it('extracts CSS variables and creates vars regular expression', () => {
    vi.spyOn(PropertiesConfig, 'getDesignName').mockReturnValue('dxt')
    vi.spyOn(PropertiesConfig, 'getProjectName').mockReturnValue('ui')
    vi.spyOn(FileSystem, 'readFileOnly').mockReturnValue(`
      :root {
        --dxt-button-color: #fff;
        --dxt-badge-bg: #000;
        --other-var: 123;
      }
    `)

    const items = new LibraryItems()
    const list = new TestLibraryList(items)

    const vars = list.testGetVars()
    expect(vars).toContain('button-color')
    expect(vars).toContain('badge-bg')

    const varsReg = list.testGetVarsReg()
    expect(varsReg).toContain('button-color')
  })

  it('creates design.ts overview file on make()', () => {
    const items = new LibraryItems()
    const writeSpy = vi.spyOn(items, 'write').mockImplementation(() => {})

    const list = new LibraryList(items)
    list.make()

    expect(writeSpy).toHaveBeenCalledWith(
      expect.anything(),
      expect.arrayContaining([
        expect.stringContaining('export const designName'),
        expect.stringContaining('export const componentsList')
      ])
    )
  })

  it('writes the design description as a safe string literal', () => {
    vi.spyOn(PropertiesConfig, 'getDesignDescription').mockReturnValue('Team\'s "UI"')

    const items = new LibraryItems()
    const writeSpy = vi.spyOn(items, 'write').mockImplementation(() => {})

    new LibraryList(items).make()

    expect(writeSpy.mock.calls[0]?.[1]).toContain('export const designDescription: string = \'Team\\\'s "UI"\'')
  })

  it.each([
    ['an external address', 'https://example.com/logo.png?size=2', '\'https://example.com/logo.png?size=2\''],
    ['no image', '', '\'\'']
  ])('writes the design image for %s', (_title, image, literal) => {
    vi.spyOn(PropertiesConfig, 'getDesignImage').mockReturnValue(image)

    const items = new LibraryItems()
    const writeSpy = vi.spyOn(items, 'write').mockImplementation(() => {})

    new LibraryList(items).make()

    expect(writeSpy.mock.calls[0]?.[1]).toContain(`export const designImage: string = ${literal}`)
  })
})
