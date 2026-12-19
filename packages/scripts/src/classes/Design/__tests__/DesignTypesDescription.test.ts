import { afterEach, describe, expect, it, vi } from 'vitest'
import { FileSystem } from '@dxtmisha/config'
import { DesignTypesAi } from '../DesignTypesAi'
import { DesignTypesDescription } from '../DesignTypesDescription'
import { DesignTypesMakeAbstract } from '../DesignTypesMakeAbstract'
import { DesignTypesPromptsAbstract } from '../DesignTypesPromptsAbstract'

class MockMake extends DesignTypesMakeAbstract {
  getFullContent() {
    return 'export type X = 1;'
  }

  getFullJsContent() {
    return 'export const x = 1;'
  }

  async make() {
    return this
  }

  makeSave() {
    return this
  }
}

class MockPrompts extends DesignTypesPromptsAbstract {
  getCacheList() {
    return []
  }

  async toAiPrompts() {
    return 'Prompt rules'
  }

  async make() {
    return this
  }
}

describe('DesignTypesDescription', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  const ai = new DesignTypesAi('dist')
  const makeTypes = new MockMake(ai)
  const prompts = new MockPrompts('ai-resources', ai)
  const description = new DesignTypesDescription(ai, makeTypes, prompts)

  it('checks if description file exists with is()', () => {
    vi.spyOn(FileSystem, 'is').mockReturnValue(true)
    expect(description.is()).toBe(true)

    vi.spyOn(FileSystem, 'is').mockReturnValue(false)
    expect(description.is()).toBe(false)
  })

  it('checks if cached description file exists with isCache()', () => {
    const isSpy = vi.spyOn(FileSystem, 'is').mockReturnValue(true)
    expect(description.isCache()).toBe(true)
    expect(isSpy).toHaveBeenCalledWith(['ai-types-list', 'ai-description.md'])

    isSpy.mockReturnValue(false)
    expect(description.isCache()).toBe(false)
  })

  it('returns empty string initially for getFullDescription()', () => {
    expect(description.getFullDescription()).toBe('')
  })

  it('saves description to both ai-description.md and ai-types-list cache on make()', async () => {
    vi.spyOn(ai, 'toAi').mockResolvedValue('AI overview')
    const writeSpy = vi.spyOn(FileSystem, 'writeByPath').mockImplementation(() => {})

    await description.make()

    expect(description.getFullDescription()).toBe('AI overview\nPrompt rules')
    expect(writeSpy).toHaveBeenCalledWith('ai-description.md', 'AI overview\nPrompt rules')
    expect(writeSpy).toHaveBeenCalledWith(['ai-types-list', 'ai-description.md'], 'AI overview\nPrompt rules')
  })

  it('restores description from ai-types-list cache on makeSave() without calling AI', () => {
    const toAiSpy = vi.spyOn(ai, 'toAi')
    vi.spyOn(FileSystem, 'readFileOnly').mockReturnValue('Cached description')
    const writeSpy = vi.spyOn(FileSystem, 'writeByPath').mockImplementation(() => {})

    description.makeSave()

    expect(toAiSpy).not.toHaveBeenCalled()
    expect(description.getFullDescription()).toBe('Cached description')
    expect(writeSpy).toHaveBeenCalledWith('ai-description.md', 'Cached description')
  })

  it('warns and skips writing when cache is missing on makeSave()', () => {
    vi.spyOn(FileSystem, 'readFileOnly').mockReturnValue(undefined)
    const writeSpy = vi.spyOn(FileSystem, 'writeByPath').mockImplementation(() => {})
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})

    description.makeSave()

    expect(warnSpy).toHaveBeenCalled()
    expect(writeSpy).not.toHaveBeenCalled()
  })
})
