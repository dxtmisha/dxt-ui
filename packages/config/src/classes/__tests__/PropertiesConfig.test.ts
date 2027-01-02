import { afterEach, describe, expect, it, vi } from 'vitest'
import { PropertiesConfig } from '../PropertiesConfig'
import { FileSystem } from '../FileSystem'

class TestPropertiesConfig extends PropertiesConfig {
  static testGetLocalPath<T extends string | readonly string[]>(path: T) {
    return this.getLocalPath(path)
  }

  static testGetExtends(file: string, dir: string[] = []) {
    return this.getExtends(file, dir)
  }

  static testLoadConfig() {
    return this.loadConfig()
  }
}

describe('PropertiesConfig', () => {
  afterEach(() => {
    ;(PropertiesConfig as unknown as { config: undefined }).config = undefined
    vi.restoreAllMocks()
  })

  it('returns valid default configuration values', () => {
    vi.spyOn(FileSystem, 'is').mockReturnValue(false)

    expect(typeof PropertiesConfig.getProjectName()).toBe('string')
    expect(typeof PropertiesConfig.getDesignName()).toBe('string')
    expect(typeof PropertiesConfig.getSeparator()).toBe('string')
    expect(typeof PropertiesConfig.getSeparatorBasicName()).toBe('string')
    expect(typeof PropertiesConfig.getSeparatorLimit()).toBe('number')
    expect(typeof PropertiesConfig.getWikiLanguage()).toBe('string')
    expect(typeof PropertiesConfig.getAiType()).toBe('string')
    expect(PropertiesConfig.getTypesWithoutVue()).toBeUndefined()
    expect(PropertiesConfig.isTypesWithoutVue()).toBe(false)
    expect(PropertiesConfig.getTypesPaths()).toBeUndefined()
    expect(PropertiesConfig.getTypesMatch()).toBeUndefined()
    expect(PropertiesConfig.getTypesExclude()).toBeUndefined()
    expect(PropertiesConfig.getTypesTemporaryDirectory()).toBe('ai-types-temp')
    expect(PropertiesConfig.getDistDir()).toBe('dist')
    expect(PropertiesConfig.getAiResourcesDir()).toBe('ai-resources')
    expect(PropertiesConfig.getPromptScanDepth()).toBe(6)
    expect(PropertiesConfig.getPromptExclude()).toEqual([])
    expect(PropertiesConfig.getPromptInclude()).toEqual([])
    expect(PropertiesConfig.getPromptPackageOnly()).toBeUndefined()
    expect(PropertiesConfig.isPromptPackageOnly()).toBe(false)
    expect(typeof PropertiesConfig.getAiTypesConcurrency()).toBe('number')
    expect(PropertiesConfig.getAiTypesConcurrency()).toBe(8)
    expect(PropertiesConfig.getAiConfig()).toEqual({})
    expect(PropertiesConfig.getAiKey()).toBe('')
    expect(PropertiesConfig.getAiModel()).toBe('')
    expect(PropertiesConfig.getDesignAlternativeName()).toBeUndefined()
    expect(PropertiesConfig.getFigmaToken()).toBe('')
    expect(PropertiesConfig.getPackagePrefix()).toBeUndefined()
  })

  describe('getDesignImage', () => {
    it('returns the address from config or an empty string', () => {
      const configTarget = PropertiesConfig as unknown as { config: { image?: string } }

      configTarget.config = { image: 'https://example.com/logo.png' }
      expect(PropertiesConfig.getDesignImage()).toBe('https://example.com/logo.png')

      configTarget.config = {}
      expect(PropertiesConfig.getDesignImage()).toBe('')
    })
  })

  describe('getPromptExclude', () => {
    it('returns array from config or wraps single string', () => {
      const configTarget = PropertiesConfig as any

      configTarget.config = { promptExclude: ['pkg1', 'pkg2'] }
      expect(PropertiesConfig.getPromptExclude()).toEqual(['pkg1', 'pkg2'])

      configTarget.config = { promptExclude: 'single-pkg' }
      expect(PropertiesConfig.getPromptExclude()).toEqual(['single-pkg'])

      configTarget.config = undefined
      expect(PropertiesConfig.getPromptExclude()).toEqual([])
    })
  })

  describe('getPromptInclude', () => {
    it('returns array from config or wraps single string', () => {
      const configTarget = PropertiesConfig as any

      configTarget.config = { promptInclude: ['pkg1', 'pkg2'] }
      expect(PropertiesConfig.getPromptInclude()).toEqual(['pkg1', 'pkg2'])

      configTarget.config = { promptInclude: 'single-pkg' }
      expect(PropertiesConfig.getPromptInclude()).toEqual(['single-pkg'])

      configTarget.config = undefined
      expect(PropertiesConfig.getPromptInclude()).toEqual([])
    })
  })

  describe('promptPackageOnly', () => {
    it('returns boolean value and evaluates isPromptPackageOnly correctly', () => {
      const configTarget = PropertiesConfig as any

      configTarget.config = { promptPackageOnly: true }
      expect(PropertiesConfig.getPromptPackageOnly()).toBe(true)
      expect(PropertiesConfig.isPromptPackageOnly()).toBe(true)

      configTarget.config = { promptPackageOnly: false }
      expect(PropertiesConfig.getPromptPackageOnly()).toBe(false)
      expect(PropertiesConfig.isPromptPackageOnly()).toBe(false)

      configTarget.config = undefined
      expect(PropertiesConfig.getPromptPackageOnly()).toBeUndefined()
      expect(PropertiesConfig.isPromptPackageOnly()).toBe(false)
    })
  })

  describe('getLocalPath', () => {
    it('appends .local before the file extension for string paths', () => {
      expect(TestPropertiesConfig.testGetLocalPath('design.config.json')).toBe('design.config.local.json')
      expect(TestPropertiesConfig.testGetLocalPath('../../design.config.json')).toBe('../../design.config.local.json')
    })

    it('appends .local to the filename if there is no extension', () => {
      expect(TestPropertiesConfig.testGetLocalPath('config')).toBe('config.local')
    })

    it('correctly transforms array of path segments', () => {
      expect(TestPropertiesConfig.testGetLocalPath([])).toEqual([])
      expect(TestPropertiesConfig.testGetLocalPath(['design.config.json'])).toEqual(['design.config.local.json'])
      expect(TestPropertiesConfig.testGetLocalPath(['..', '..', 'design.config.json'])).toEqual(['..', '..', 'design.config.local.json'])
    })
  })

  describe('getExtends with local override', () => {
    it('merges base and local configs with priority to local', () => {
      vi.spyOn(FileSystem, 'readFile').mockImplementation((path: any) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        if (pathString.includes('design.config.local.json')) {
          return {
            figmaToken: 'local-token',
            aiKey: 'local-key'
          } as any
        }
        if (pathString.includes('design.config.json')) {
          return {
            project: 'Ui',
            name: 'ui',
            figmaToken: 'base-token'
          } as any
        }
        return undefined
      })

      const config = TestPropertiesConfig.testGetExtends('design.config.json')
      expect(config).toEqual({
        project: 'Ui',
        name: 'ui',
        figmaToken: 'local-token',
        aiKey: 'local-key'
      })
    })

    it('recursively merges parent extends and applies local overrides', () => {
      vi.spyOn(FileSystem, 'readFile').mockImplementation((path: any) => {
        const pathString = Array.isArray(path) ? path.join('/') : path

        if (pathString.includes('parent.config.local.json')) {
          return {
            separator: '-'
          } as any
        }
        if (pathString.includes('parent.config.json')) {
          return {
            project: 'BaseProject',
            name: 'base-name',
            separator: '/'
          } as any
        }
        if (pathString.includes('child.config.local.json')) {
          return {
            name: 'child-local-name'
          } as any
        }
        if (pathString.includes('child.config.json')) {
          return {
            extends: 'parent.config.json',
            name: 'child-base-name'
          } as any
        }

        return undefined
      })

      const config = TestPropertiesConfig.testGetExtends('child.config.json')
      expect(config).toEqual({
        project: 'BaseProject',
        extends: 'parent.config.json',
        name: 'child-local-name',
        separator: '-'
      })
    })
  })

  describe('loadConfig', () => {
    it('loads and merges design.config.json and design.config.local.json when found', () => {
      vi.spyOn(FileSystem, 'is').mockImplementation((path) => {
        const pathString = Array.isArray(path) ? path.join('/') : String(path)
        return pathString === 'design.config.json' || pathString === 'design.config.local.json'
      })
      vi.spyOn(FileSystem, 'readFile').mockImplementation((path) => {
        const pathString = Array.isArray(path) ? path.join('/') : String(path)
        if (pathString === 'design.config.local.json') {
          return { aiModel: 'custom-model' } as any
        }
        if (pathString === 'design.config.json') {
          return { project: 'Demo', aiModel: 'base-model' } as any
        }
        return undefined
      })

      expect(TestPropertiesConfig.testLoadConfig()).toEqual({
        project: 'Demo',
        aiModel: 'custom-model'
      })
    })

    it('returns empty object when no configuration file exists', () => {
      vi.spyOn(FileSystem, 'is').mockReturnValue(false)
      expect(TestPropertiesConfig.testLoadConfig()).toEqual({})
    })
  })
})
