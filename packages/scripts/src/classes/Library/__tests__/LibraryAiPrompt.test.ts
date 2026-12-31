import { afterEach, describe, expect, it, vi } from 'vitest'
import { LibraryAiPrompt } from '../LibraryAiPrompt'
import { LibraryAiPromptItem } from '../LibraryAiPromptItem'
import { PropertiesConfig } from '@dxtmisha/config'
import { FileSystem, type FileSystemPath } from '@dxtmisha/config'

class TestLibraryAiPromptItem extends LibraryAiPromptItem {
  public testGetDescription() {
    return this.getDescription()
  }

  public testGetInfo() {
    return this.getInfo()
  }

  public testGetDeveloper() {
    return this.getDeveloper()
  }

  public testGetTypes() {
    return this.getTypes()
  }
}

describe('LibraryAiPrompt and LibraryAiPromptItem', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  describe('LibraryAiPromptItem', () => {
    it('returns dir array and checks existence of prompt files', () => {
      const item = new TestLibraryAiPromptItem(['packages', 'scripts'])
      expect(item.getDir()).toEqual(['packages', 'scripts'])

      vi.spyOn(FileSystem, 'is').mockReturnValue(false)
      expect(item.isPrompt()).toBe(false)
    })

    it('formats description and info sections when files exist', () => {
      const item = new TestLibraryAiPromptItem(['packages', 'scripts'])

      vi.spyOn(FileSystem, 'is').mockReturnValue(true)
      vi.spyOn(FileSystem, 'readFileOnly').mockReturnValue('Custom package description')

      const description = item.testGetDescription()
      expect(description).toContain('## Package Description & Module Overview')
      expect(description).toContain('Custom package description')

      const info = item.testGetInfo()
      expect(info).toContain('## Package Core Information')
    })

    it('formats developer rules and types sections', () => {
      const item = new TestLibraryAiPromptItem(['packages', 'scripts'])

      vi.spyOn(FileSystem, 'is').mockReturnValue(true)
      vi.spyOn(FileSystem, 'isDir').mockReturnValue(true)
      vi.spyOn(FileSystem, 'readFile').mockReturnValue({ name: '@dxtmisha/scripts' })
      const copySpy = vi.spyOn(FileSystem, 'copy').mockImplementation(() => {})

      const developer = item.testGetDeveloper()
      expect(developer).toContain('## Developer Rules')
      expect(developer).toContain('packages/scripts/ai-developer.md')

      const types = item.testGetTypes()
      expect(types).toContain('## Package Type Definitions')
      expect(types).toContain('ai-packages-types/dxtmisha-scripts/ai-types.md')
      expect(copySpy).toHaveBeenCalledWith(['ai-packages-types', 'dxtmisha-scripts', 'ai-types.md'], ['packages', 'scripts', 'ai-types.md'])
    })

    it('combines all sections into unified prompt string in make()', () => {
      const item = new LibraryAiPromptItem(['packages', 'scripts'])

      vi.spyOn(FileSystem, 'is').mockReturnValue(true)
      vi.spyOn(FileSystem, 'isDir').mockReturnValue(true)
      vi.spyOn(FileSystem, 'readFile').mockReturnValue({ name: '@dxtmisha/scripts' })
      vi.spyOn(FileSystem, 'readFileOnly').mockReturnValue('Section content')
      vi.spyOn(FileSystem, 'readDir').mockReturnValue(['screen.png'])
      vi.spyOn(FileSystem, 'copy').mockImplementation(() => {})

      const result = item.make()
      expect(result).toBeDefined()
      expect(result).toContain('@dxtmisha/scripts')
      expect(result).toContain('Section content')
    })
  })

  describe('LibraryAiPrompt', () => {
    it('initializes and provides prompt templates', () => {
      const prompt = new LibraryAiPrompt()
      expect(prompt).toBeDefined()
    })

    it('conditionally includes or excludes Vue prompt based on isVue constructor flag', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testGetVuePrompt() {
          return this.getVuePrompt()
        }
      }

      const promptDefault = new TestLibraryAiPrompt()
      expect(promptDefault.testGetVuePrompt()).toEqual([])

      const promptWithVue = new TestLibraryAiPrompt([], false, true)
      expect(promptWithVue.testGetVuePrompt()).toHaveLength(1)
      expect(promptWithVue.testGetVuePrompt()[0]).toContain('## Vue Component Implementation Rules')

      const promptWithoutVue = new TestLibraryAiPrompt([], false, false)
      expect(promptWithoutVue.testGetVuePrompt()).toEqual([])
    })

    it('includes repository root in getList when root prompt exists', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testGetList() {
          return this.getList()
        }
      }

      vi.spyOn(FileSystem, 'readDir').mockReturnValue([])
      vi.spyOn(FileSystem, 'is').mockImplementation((path: FileSystemPath) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        return pathString === 'ai-types.md' || pathString === 'package.json'
      })
      vi.spyOn(FileSystem, 'isDir').mockReturnValue(true)
      vi.spyOn(FileSystem, 'readFile').mockReturnValue({ name: '@dxtmisha/root-pkg' })

      const prompt = new TestLibraryAiPrompt()
      const list = prompt.testGetList()

      expect(list.length).toBeGreaterThanOrEqual(1)
      expect(list[0]?.getDir()).toEqual([])
      expect(list[0]?.getProjectName()).toBe('@dxtmisha/root-pkg')
    })

    it('excludes libraries configured in PropertiesConfig.promptExclude from getList', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testGetList() {
          return this.getList()
        }
      }

      vi.spyOn(PropertiesConfig, 'getPromptExclude').mockReturnValue(['@dxtmisha/excluded-pkg'])
      vi.spyOn(FileSystem, 'readDir').mockReturnValue([])
      vi.spyOn(FileSystem, 'is').mockImplementation((path: FileSystemPath) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        return pathString === 'ai-types.md' || pathString === 'package.json'
      })
      vi.spyOn(FileSystem, 'isDir').mockReturnValue(true)
      vi.spyOn(FileSystem, 'readFile').mockReturnValue({ name: '@dxtmisha/excluded-pkg' })

      const prompt = new TestLibraryAiPrompt()
      const list = prompt.testGetList()

      expect(list.length).toBe(0)
    })

    it('correctly matches excluded libraries by exact library name in isExclude', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testIsExclude(item: LibraryAiPromptItem) {
          return this.isExclude(item)
        }
      }

      const prompt = new TestLibraryAiPrompt()
      const itemStyles = new LibraryAiPromptItem(['packages', 'styles'])
      const itemFunctional = new LibraryAiPromptItem(['packages', 'functional'])

      vi.spyOn(FileSystem, 'readFile').mockImplementation((path: FileSystemPath) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        if (pathString.includes('styles')) {
          return { name: '@dxtmisha/styles' }
        }
        if (pathString.includes('functional')) {
          return { name: '@dxtmisha/functional' }
        }
        return undefined
      })

      vi.spyOn(PropertiesConfig, 'getPromptExclude').mockReturnValue(['@dxtmisha/styles'])
      expect(prompt.testIsExclude(itemStyles)).toBe(true)
      expect(prompt.testIsExclude(itemFunctional)).toBe(false)
    })

    it('correctly matches included libraries in isExclude when promptInclude is configured', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testIsExclude(item: LibraryAiPromptItem) {
          return this.isExclude(item)
        }
      }

      const prompt = new TestLibraryAiPrompt()
      const itemStyles = new LibraryAiPromptItem(['packages', 'styles'])
      const itemFunctional = new LibraryAiPromptItem(['packages', 'functional'])

      vi.spyOn(FileSystem, 'readFile').mockImplementation((path: FileSystemPath) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        if (pathString.includes('styles')) {
          return { name: '@dxtmisha/styles' }
        }
        if (pathString.includes('functional')) {
          return { name: '@dxtmisha/functional' }
        }
        return undefined
      })

      vi.spyOn(PropertiesConfig, 'getPromptInclude').mockReturnValue(['@dxtmisha/styles'])
      expect(prompt.testIsExclude(itemStyles)).toBe(false)
      expect(prompt.testIsExclude(itemFunctional)).toBe(true)
    })

    it('collects package names from root package.json in getPackageNames', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testGetPackageNames() {
          return this.getPackageNames()
        }
      }

      vi.spyOn(FileSystem, 'readFile').mockReturnValue({
        name: 'dxt-ui',
        dependencies: {
          '@dxtmisha/styles': '^1.0.0',
          '@dxtmisha/functional': '^1.0.0'
        },
        devDependencies: {
          '@dxtmisha/d1': '^1.0.0'
        },
        peerDependencies: {
          vue: '^3.0.0'
        },
        optionalDependencies: {
          '@dxtmisha/zip': '^1.0.0'
        }
      })

      const prompt = new TestLibraryAiPrompt()
      const names = prompt.testGetPackageNames()

      expect(names.has('dxt-ui')).toBe(true)
      expect(names.has('@dxtmisha/styles')).toBe(true)
      expect(names.has('@dxtmisha/functional')).toBe(true)
      expect(names.has('@dxtmisha/d1')).toBe(true)
      expect(names.has('vue')).toBe(true)
      expect(names.has('@dxtmisha/zip')).toBe(true)
      expect(names.has('@dxtmisha/unrelated')).toBe(false)
    })

    it('checks isInPackage correctly for root and subpackages', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testIsInPackage(item: LibraryAiPromptItem) {
          return this.isInPackage(item)
        }
      }

      vi.spyOn(FileSystem, 'readFile').mockImplementation((path: FileSystemPath) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        if (pathString === 'package.json') {
          return {
            name: 'dxt-ui',
            dependencies: {
              '@dxtmisha/styles': '^1.0.0'
            }
          }
        }
        if (pathString.includes('styles')) {
          return { name: '@dxtmisha/styles' }
        }
        if (pathString.includes('other')) {
          return { name: '@dxtmisha/other' }
        }
        return undefined
      })

      const prompt = new TestLibraryAiPrompt()
      const rootItem = new LibraryAiPromptItem([])
      const stylesItem = new LibraryAiPromptItem(['packages', 'styles'])
      const otherItem = new LibraryAiPromptItem(['packages', 'other'])
      const unknownItem = new LibraryAiPromptItem(['packages', 'unknown'])

      expect(prompt.testIsInPackage(rootItem)).toBe(true)
      expect(prompt.testIsInPackage(stylesItem)).toBe(true)
      expect(prompt.testIsInPackage(otherItem)).toBe(false)
      expect(prompt.testIsInPackage(unknownItem)).toBe(false)
    })

    it('excludes packages not in package.json when PropertiesConfig.isPromptPackageOnly is true', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testIsExclude(item: LibraryAiPromptItem) {
          return this.isExclude(item)
        }
      }

      vi.spyOn(PropertiesConfig, 'getPromptExclude').mockReturnValue([])
      vi.spyOn(PropertiesConfig, 'isPromptPackageOnly').mockReturnValue(true)
      vi.spyOn(FileSystem, 'readFile').mockImplementation((path: FileSystemPath) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        if (pathString === 'package.json') {
          return {
            name: 'dxt-ui',
            dependencies: {
              '@dxtmisha/styles': '^1.0.0'
            }
          }
        }
        if (pathString.includes('styles')) {
          return { name: '@dxtmisha/styles' }
        }
        if (pathString.includes('unlisted')) {
          return { name: '@dxtmisha/unlisted' }
        }
        return undefined
      })

      const prompt = new TestLibraryAiPrompt()
      const itemStyles = new LibraryAiPromptItem(['packages', 'styles'])
      const itemUnlisted = new LibraryAiPromptItem(['packages', 'unlisted'])

      expect(prompt.testIsExclude(itemStyles)).toBe(false)
      expect(prompt.testIsExclude(itemUnlisted)).toBe(true)
    })

    it('filters out non-package.json packages in getList when promptPackageOnly is true', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testGetList() {
          return this.getList()
        }
      }

      vi.spyOn(PropertiesConfig, 'getPromptExclude').mockReturnValue([])
      vi.spyOn(PropertiesConfig, 'isPromptPackageOnly').mockReturnValue(true)
      vi.spyOn(FileSystem, 'is').mockImplementation((path: FileSystemPath) => {
        const pathString = typeof path === 'string' ? path : path.join('/')
        return pathString === 'package.json' || pathString.endsWith('ai-types.md')
      })
      vi.spyOn(FileSystem, 'isDir').mockImplementation((path: FileSystemPath) => {
        const pathString = typeof path === 'string' ? path : path.join('/')
        return !pathString.endsWith('.md') && !pathString.endsWith('.json')
      })
      vi.spyOn(FileSystem, 'readDir').mockImplementation((path: FileSystemPath) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        if (pathString === 'node_modules') {
          return ['@dxtmisha']
        }
        if (pathString === 'node_modules/@dxtmisha') {
          return ['styles', 'unlisted']
        }
        if (pathString === 'node_modules/@dxtmisha/styles') {
          return ['package.json', 'ai-types.md']
        }
        if (pathString === 'node_modules/@dxtmisha/unlisted') {
          return ['package.json', 'ai-types.md']
        }
        return []
      })
      vi.spyOn(FileSystem, 'readFile').mockImplementation((path: FileSystemPath) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        if (pathString === 'package.json') {
          return {
            name: 'dxt-ui',
            dependencies: {
              '@dxtmisha/styles': '^1.0.0'
            }
          }
        }
        if (pathString.includes('styles')) {
          return { name: '@dxtmisha/styles' }
        }
        if (pathString.includes('unlisted')) {
          return { name: '@dxtmisha/unlisted' }
        }
        return undefined
      })

      const prompt = new TestLibraryAiPrompt(['node_modules'])
      const list = prompt.testGetList()

      const projectNames = list.map(item => item.getProjectName())
      expect(projectNames).toContain('@dxtmisha/styles')
      expect(projectNames).not.toContain('@dxtmisha/unlisted')
    })

    it('filters list to only included packages in getList when promptInclude is specified', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testGetList() {
          return this.getList()
        }
      }

      vi.spyOn(PropertiesConfig, 'getPromptInclude').mockReturnValue(['@dxtmisha/styles'])
      vi.spyOn(FileSystem, 'is').mockImplementation((path: FileSystemPath) => {
        const pathString = typeof path === 'string' ? path : path.join('/')
        return pathString === 'package.json' || pathString.endsWith('ai-types.md')
      })
      vi.spyOn(FileSystem, 'isDir').mockImplementation((path: FileSystemPath) => {
        const pathString = typeof path === 'string' ? path : path.join('/')
        return !pathString.endsWith('.md') && !pathString.endsWith('.json')
      })
      vi.spyOn(FileSystem, 'readDir').mockImplementation((path: FileSystemPath) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        if (pathString === 'node_modules') {
          return ['@dxtmisha']
        }
        if (pathString === 'node_modules/@dxtmisha') {
          return ['styles', 'functional']
        }
        if (pathString === 'node_modules/@dxtmisha/styles') {
          return ['package.json', 'ai-types.md']
        }
        if (pathString === 'node_modules/@dxtmisha/functional') {
          return ['package.json', 'ai-types.md']
        }
        return []
      })
      vi.spyOn(FileSystem, 'readFile').mockImplementation((path: FileSystemPath) => {
        const pathString = Array.isArray(path) ? path.join('/') : path
        if (pathString.includes('styles')) {
          return { name: '@dxtmisha/styles' }
        }
        if (pathString.includes('functional')) {
          return { name: '@dxtmisha/functional' }
        }
        return undefined
      })

      const prompt = new TestLibraryAiPrompt(['node_modules'])
      const list = prompt.testGetList()

      const projectNames = list.map(item => item.getProjectName())
      expect(projectNames).toContain('@dxtmisha/styles')
      expect(projectNames).not.toContain('@dxtmisha/functional')
    })

    it('adds created files to .gitignore on initGitIgnore', () => {
      class TestLibraryAiPrompt extends LibraryAiPrompt {
        public testInitGitIgnore() {
          this.initGitIgnore()
        }
      }

      vi.spyOn(FileSystem, 'readFileOnly').mockReturnValue('')
      const writeSpy = vi.spyOn(FileSystem, 'writeByPath').mockImplementation(() => {})

      const promptMcp = new TestLibraryAiPrompt([], true)
      promptMcp.testInitGitIgnore()

      expect(writeSpy).toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('# AI Resources'),
        false
      )
      expect(writeSpy).toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-prompt.md'),
        false
      )
      expect(writeSpy).toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-packages-types'),
        false
      )
      expect(writeSpy).toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-role.md'),
        false
      )
      expect(writeSpy).toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-mcp-all-resources.json'),
        false
      )
      expect(writeSpy).toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-mcp-all-resources.ts'),
        false
      )
      expect(writeSpy).not.toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-mcp-resources.json'),
        false
      )

      writeSpy.mockClear()

      const promptNoMcp = new TestLibraryAiPrompt([], false)
      promptNoMcp.testInitGitIgnore()

      expect(writeSpy).toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-prompt.md'),
        false
      )
      expect(writeSpy).toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-packages-types'),
        false
      )
      expect(writeSpy).toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-role.md'),
        false
      )
      expect(writeSpy).not.toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-mcp-all-resources.json'),
        false
      )
      expect(writeSpy).not.toHaveBeenCalledWith(
        '.gitignore',
        expect.stringContaining('ai-mcp-all-resources.ts'),
        false
      )
    })

    it('cleans up and recreates types directory in make()', () => {
      const removeDirSpy = vi.spyOn(FileSystem, 'removeDir').mockImplementation(() => {})
      const createDirSpy = vi.spyOn(FileSystem, 'createDir').mockImplementation(() => {})
      vi.spyOn(FileSystem, 'readDir').mockReturnValue([])
      vi.spyOn(FileSystem, 'is').mockReturnValue(false)
      vi.spyOn(FileSystem, 'writeByPath').mockImplementation(() => {})
      vi.spyOn(FileSystem, 'readFileOnly').mockReturnValue('')

      const prompt = new LibraryAiPrompt()
      prompt.make()

      expect(removeDirSpy).toHaveBeenCalledWith('ai-packages-types')
      expect(createDirSpy).toHaveBeenCalledWith('ai-packages-types')
    })

    it('includes ai-prompts section in make() when getPrompts returns content', () => {
      vi.spyOn(FileSystem, 'removeDir').mockImplementation(() => {})
      vi.spyOn(FileSystem, 'createDir').mockImplementation(() => {})
      vi.spyOn(FileSystem, 'readDir').mockReturnValue([])
      vi.spyOn(FileSystem, 'is').mockReturnValue(false)
      const writeSpy = vi.spyOn(FileSystem, 'writeByPath').mockImplementation(() => {})
      vi.spyOn(FileSystem, 'readFileOnly').mockReturnValue('')

      class TestLibraryAiPrompt extends LibraryAiPrompt {
        protected override getPrompts(): string | undefined {
          return '# Prompts\n## Mandatory Rules\n- \'ai-prompts/jdoc.md\': JSDoc standard'
        }
      }

      const prompt = new TestLibraryAiPrompt()
      prompt.make()

      expect(writeSpy).toHaveBeenCalledWith(
        'ai-prompt.md',
        expect.stringContaining('# Prompts\n## Mandatory Rules\n- \'ai-prompts/jdoc.md\': JSDoc standard')
      )
    })
  })

  describe('LibraryAiPromptItem for repository root', () => {
    it('formats paths correctly without leading slash when dir is empty', () => {
      const rootItem = new TestLibraryAiPromptItem([])
      expect(rootItem.getDir()).toEqual([])

      vi.spyOn(FileSystem, 'is').mockReturnValue(true)
      vi.spyOn(FileSystem, 'isDir').mockReturnValue(true)
      vi.spyOn(FileSystem, 'readFile').mockReturnValue({ name: '@dxtmisha/root-pkg' })
      vi.spyOn(FileSystem, 'readFileOnly').mockReturnValue('Root description with ./ai-resources/test')
      vi.spyOn(FileSystem, 'readDir').mockReturnValue(['root-screenshot.webp'])
      vi.spyOn(FileSystem, 'copy').mockImplementation(() => {})

      expect(rootItem.testGetDeveloper()).toContain('\'ai-developer.md\'')
      expect(rootItem.testGetTypes()).toContain('ai-packages-types/dxtmisha-root-pkg/ai-types.md')

      const result = rootItem.make()
      expect(result).toBeDefined()
      expect(result).toContain('# @dxtmisha/root-pkg')
      expect(result).toContain('The project is located at: \'.\'.')
    })
  })
})
