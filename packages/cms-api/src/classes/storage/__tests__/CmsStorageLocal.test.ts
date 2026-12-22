import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { CmsStorage } from '../../CmsStorage'
import { CmsStorageAbstract } from '../../abstract/CmsStorageAbstract'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_STORAGE_ERROR_GROUP } from '../../../media/errors/cmsStorageErrorCauseList'
import type { CmsStorageProvider } from '../../../types/cmsStorageTypes'
import { CmsStorageLocal } from '../CmsStorageLocal'

class InspectableLocalStorage extends CmsStorageLocal {
  exposeDirectory(): string {
    return this.directory
  }

  exposeResolveSafePath(relativeKey: string): string {
    return this.resolveSafePath(path, relativeKey)
  }

  exposeIsNotFoundError(error: unknown): boolean {
    return this.isNotFoundError(error)
  }

  exposeGetModules() {
    return this.getModules()
  }
}

describe('CmsStorageLocal', () => {
  const tempDirectories: string[] = []

  const createTempDirectory = async (): Promise<string> => {
    const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'cms-storage-local-'))
    tempDirectories.push(directory)
    return directory
  }

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
  })

  afterEach(async () => {
    CmsStorage.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
    vi.useRealTimers()

    while (tempDirectories.length > 0) {
      const directory = tempDirectories.pop()
      if (directory) {
        await fs.rm(directory, { recursive: true, force: true })
      }
    }
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('extends CmsStorageAbstract, stores JSON files in nested folders, and integrates with CmsStorage.init()', async () => {
      const rootDirectory = await createTempDirectory()
      const storage = new InspectableLocalStorage({
        directory: `  ${rootDirectory}  `,
        prefix: 'cms/cache'
      })

      expect(storage).toBeInstanceOf(CmsStorageAbstract)
      expectTypeOf(storage).toExtend<CmsStorageProvider>()
      expect(storage.exposeDirectory()).toBe(rootDirectory)

      const initOptions = storage.toInitOptions()
      CmsStorage.init(
        initOptions.get,
        initOptions.set,
        initOptions.remove,
        initOptions.clear
      )

      await CmsStorage.set('login:admin', { attempts: 3 }, 60_000, 'auth:rate-limit')
      await CmsStorage.set('global-flag', false)
      await CmsStorage.set('zero-count', 0, undefined, 'root')
      await CmsStorage.set('empty-text', '')
      await CmsStorage.set('nullable', null)

      // Verify exact nested folder & file layout on disk
      const groupedFile = path.join(rootDirectory, 'cms', 'cache', 'g', 'auth%3Arate-limit', 'login%3Aadmin.json')
      const rootFile = path.join(rootDirectory, 'cms', 'cache', 'root', 'global-flag.json')
      const literalRootGroupFile = path.join(rootDirectory, 'cms', 'cache', 'g', 'root', 'zero-count.json')

      expect(JSON.parse(await fs.readFile(groupedFile, 'utf8')).value).toEqual({ attempts: 3 })
      expect(JSON.parse(await fs.readFile(rootFile, 'utf8')).value).toBe(false)
      expect(JSON.parse(await fs.readFile(literalRootGroupFile, 'utf8')).value).toBe(0)

      expect(await CmsStorage.get<{ attempts: number }>('login:admin', 'auth:rate-limit')).toEqual({ attempts: 3 })
      expect(await CmsStorage.get<boolean>('global-flag')).toBe(false)
      expect(await CmsStorage.get<number>('zero-count', 'root')).toBe(0)
      expect(await CmsStorage.get<string>('empty-text')).toBe('')
      expect(await CmsStorage.get<null>('nullable')).toBeNull()

      // Clear group 'root' removes only g/root folder, leaving ungrouped root/ intact
      await CmsStorage.clear('root')
      expect(await CmsStorage.get('zero-count', 'root')).toBeUndefined()
      expect(await CmsStorage.get('global-flag')).toBe(false)

      // Remove single grouped file
      await CmsStorage.remove('login:admin', 'auth:rate-limit')
      expect(await CmsStorage.get('login:admin', 'auth:rate-limit')).toBeUndefined()

      // Clear entire prefix removes only cms/cache folder
      await CmsStorage.clear()
      expect(await CmsStorage.get('global-flag')).toBeUndefined()
      await expect(fs.access(path.join(rootDirectory, 'cms', 'cache'))).rejects.toThrow()
    })

    it('isolates sibling prefixes and preserves unrelated files in root directory when clearing without prefix', async () => {
      const rootDirectory = await createTempDirectory()
      const unrelatedFile = path.join(rootDirectory, 'keep.txt')
      await fs.writeFile(unrelatedFile, 'do-not-delete', 'utf8')

      const prefixedA = new CmsStorageLocal({ directory: rootDirectory, prefix: 'tenant-a' })
      const prefixedB = new CmsStorageLocal({ directory: rootDirectory, prefix: 'tenant-b' })
      const unprefixed = new CmsStorageLocal({ directory: rootDirectory })

      await prefixedA.set('k', 'a')
      await prefixedB.set('k', 'b')
      await unprefixed.set('k', 'root-val')
      await unprefixed.set('k', 'group-val', undefined, 'grp')

      // Clearing tenant-a must not affect tenant-b
      await prefixedA.clear()
      expect(await prefixedA.get('k')).toBeUndefined()
      expect(await prefixedB.get('k')).toBe('b')

      // Clearing unprefixed removes g/ and root/ while preserving unrelated files and sibling prefixes
      await unprefixed.clear()
      expect(await unprefixed.get('k')).toBeUndefined()
      expect(await unprefixed.get('k', 'grp')).toBeUndefined()
      expect(await fs.readFile(unrelatedFile, 'utf8')).toBe('do-not-delete')
      expect(await prefixedB.get('k')).toBe('b')
    })

    it('writes atomically under concurrent updates without leaving temporary files behind', async () => {
      const rootDirectory = await createTempDirectory()
      const storageA = new CmsStorageLocal({ directory: rootDirectory })
      const storageB = new CmsStorageLocal({ directory: rootDirectory })

      await Promise.all([
        storageA.set('shared', { step: 1 }),
        storageB.set('shared', { step: 2 }),
        storageA.set('shared', { step: 3 }),
        storageB.set('shared', { step: 4 })
      ])

      const loaded = await storageA.get<{ step: number }>('shared')
      expect(loaded).toBeDefined()
      expect([1, 2, 3, 4]).toContain(loaded?.step)

      const files = await fs.readdir(path.join(rootDirectory, 'root'))
      expect(files).toEqual(['shared.json'])
    })

    it('claims entries atomically under concurrent consume() calls without leaving claim files', async () => {
      const rootDirectory = await createTempDirectory()
      const storageA = new CmsStorageLocal({ directory: rootDirectory })
      const storageB = new CmsStorageLocal({ directory: rootDirectory })

      await storageA.set('one-time', { token: 'abc' }, 60_000, 'auth:reset')

      const results = await Promise.all([
        storageA.consume<{ token: string }>('one-time', 'auth:reset'),
        storageB.consume<{ token: string }>('one-time', 'auth:reset'),
        storageA.consume<{ token: string }>('one-time', 'auth:reset')
      ])

      expect(results.filter(item => item !== undefined)).toEqual([{ token: 'abc' }])
      expect(await storageA.get('one-time', 'auth:reset')).toBeUndefined()

      const groupDirectory = path.join(rootDirectory, 'g', 'auth%3Areset')
      expect(await fs.readdir(groupDirectory)).toEqual([])
    })
  })

  describe('Boundary values, TTL expiration, and missing or corrupted files', () => {
    it('enforces TTL expiration and lazily removes expired JSON files from disk', async () => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2026-12-08T12:00:00.000Z'))

      const rootDirectory = await createTempDirectory()
      const storage = new CmsStorageLocal({ directory: rootDirectory })
      const filePath = path.join(rootDirectory, 'g', 'otp', 'code.json')

      await storage.set('code', '123456', 5_000, 'otp')

      vi.advanceTimersByTime(4_999)
      expect(await storage.get('code', 'otp')).toBe('123456')

      vi.advanceTimersByTime(1)
      expect(await storage.get('code', 'otp')).toBeUndefined()
      await expect(fs.access(filePath)).rejects.toThrow()
    })

    it('returns undefined for missing or corrupted files and ignores missing files on remove()', async () => {
      const rootDirectory = await createTempDirectory()
      const storage = new CmsStorageLocal({ directory: rootDirectory })

      expect(await storage.get('non-existent')).toBeUndefined()
      await expect(storage.remove('non-existent', 'missing-group')).resolves.toBeUndefined()
      await expect(storage.clear('missing-group')).resolves.toBeUndefined()

      // Corrupted JSON file on disk
      const rootFolder = path.join(rootDirectory, 'root')
      await fs.mkdir(rootFolder, { recursive: true })
      await fs.writeFile(path.join(rootFolder, 'broken.json'), '{not-valid-json', 'utf8')
      expect(await storage.get('broken')).toBeUndefined()
    })
  })

  describe('Configuration validation, path traversal containment, and ErrorCenter routing', () => {
    it('validates directory option on construction and routes missing values to ErrorCenterThrow', () => {
      const captured: Array<{ group?: string, code: string }> = []
      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      expect(() => new CmsStorageLocal({ directory: '' })).toThrow(ErrorCenterError)
      expect(() => new CmsStorageLocal({ directory: '   ' })).toThrow(ErrorCenterError)
      expect(captured).toEqual([
        { group: CMS_STORAGE_ERROR_GROUP, code: 'config' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'config' }
      ])
    })

    it('prevents path traversal across prefix, group, key, and direct resolveSafePath() calls', async () => {
      const rootDirectory = await createTempDirectory()
      const storage = new InspectableLocalStorage({
        directory: rootDirectory,
        prefix: '/cms/../cache/./v1/'
      })

      // Encoded traversal inputs stay strictly inside rootDirectory
      await storage.set('../secret', 'safe-root')
      await storage.set('..', 'safe-dotdot', undefined, '..')
      expect(await storage.get('../secret')).toBe('safe-root')
      expect(await storage.get('..', '..')).toBe('safe-dotdot')

      // Direct path escape and NUL-byte attempts are blocked by resolveSafePath()
      expect(() => storage.exposeResolveSafePath('')).toThrow()
      expect(() => storage.exposeResolveSafePath('..')).toThrow()
      expect(() => storage.exposeResolveSafePath('../escape.json')).toThrow()
      expect(() => storage.exposeResolveSafePath('a/../../escape.json')).toThrow()
      expect(() => storage.exposeResolveSafePath('root/bad\0key.json')).toThrow()
    })

    it('detects ENOENT/ENOTDIR as not-found and routes unexpected filesystem failures through ErrorCenterThrow', async () => {
      const rootDirectory = await createTempDirectory()
      const storage = new InspectableLocalStorage({ directory: rootDirectory })

      expect(storage.exposeIsNotFoundError({ code: 'ENOENT' })).toBe(true)
      expect(storage.exposeIsNotFoundError({ code: 'ENOTDIR' })).toBe(true)
      expect(storage.exposeIsNotFoundError({ code: 'EACCES' })).toBe(false)

      const captured: Array<{ group?: string, code: string }> = []
      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      // Create a directory at the exact target file path to trigger EISDIR on read/write/remove
      const collidingDir = path.join(rootDirectory, 'root', 'collision.json')
      await fs.mkdir(collidingDir, { recursive: true })

      await expect(storage.get('collision')).rejects.toThrow(ErrorCenterError)
      await expect(storage.set('collision', 'v')).rejects.toThrow(ErrorCenterError)
      await expect(storage.remove('collision')).rejects.toThrow(ErrorCenterError)

      // Simulate rm failure on clear()
      const modules = await storage.exposeGetModules()
      vi.spyOn(
        storage as unknown as { getModules: () => Promise<typeof modules> },
        'getModules'
      ).mockResolvedValueOnce({
        fs: {
          ...modules.fs,
          rm: vi.fn().mockRejectedValueOnce(new Error('Permission denied'))
        },
        path: modules.path
      })
      await expect(storage.clear('grp')).rejects.toThrow(ErrorCenterError)

      // Failed atomic write must clean up its temporary file
      const rootEntries = await fs.readdir(path.join(rootDirectory, 'root'))
      expect(rootEntries).toEqual(['collision.json'])

      expect(captured).toEqual([
        { group: CMS_STORAGE_ERROR_GROUP, code: 'read' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'write' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'remove' },
        { group: CMS_STORAGE_ERROR_GROUP, code: 'clear' }
      ])
    })

    it('clears cached modulesPromise on load failure so subsequent attempts can retry', async () => {
      const rootDirectory = await createTempDirectory()
      const storage = new InspectableLocalStorage({ directory: rootDirectory })
      const loadSpy = vi.spyOn(
        storage as unknown as { loadSdk: () => Promise<unknown> },
        'loadSdk'
      )

      loadSpy.mockRejectedValueOnce(new Error('Module load failed'))
      await expect(storage.exposeGetModules()).rejects.toThrow('Module load failed')

      loadSpy.mockRestore()
      const loaded = await storage.exposeGetModules()
      expect(loaded.fs).toBeDefined()
      expect(loaded.path).toBeDefined()
    })
  })

  describe('Multilingual and Unicode inputs', () => {
    it('stores and reads Cyrillic, Vietnamese diacritics, CJK, and Emoji keys, groups, and payloads', async () => {
      const rootDirectory = await createTempDirectory()
      const storage = new CmsStorageLocal({
        directory: rootDirectory,
        prefix: 'данные'
      })

      const payload = {
        ru: 'Привет Мир',
        vi: 'Học tiếng Việt — Nguyễn',
        cjk: '你好 世界 こんにちは',
        emoji: '🚀 🔥 👨‍👩‍👧‍👦'
      }

      await storage.set('ключ:tiếng-Việt:🚀', payload, undefined, 'группа:日本語')
      expect(await storage.get('ключ:tiếng-Việt:🚀', 'группа:日本語')).toEqual(payload)

      await storage.clear('группа:日本語')
      expect(await storage.get('ключ:tiếng-Việt:🚀', 'группа:日本語')).toBeUndefined()
    })
  })
})
