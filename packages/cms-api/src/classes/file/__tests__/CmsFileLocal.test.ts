import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { CmsFile } from '../../CmsFile'
import { CmsFileAbstract } from '../../abstract/CmsFileAbstract'
import { CmsProviderAbstract } from '../../abstract/CmsProviderAbstract'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_FILE_ERROR_GROUP } from '../../../media/errors/cmsFileErrorCauseList'
import type { CmsFileInitOptions, CmsFileProvider } from '../../../types/cmsFileTypes'
import { CmsFileLocal } from '../CmsFileLocal'

class InspectableLocalFile extends CmsFileLocal {
  failModulesOnce: boolean = false

  exposeResolveSafePath(relativeKey: string): string {
    return this.resolveSafePath(path, relativeKey)
  }

  exposeGetModules() {
    return this.getModules()
  }

  exposeIsNotFoundError(error: unknown): boolean {
    return this.isNotFoundError(error)
  }

  protected override loadSdk<TModule>(
    importer: () => Promise<TModule>,
    packageName: string
  ): Promise<TModule> {
    if (this.failModulesOnce) {
      this.failModulesOnce = false
      return super.loadSdk(() => Promise.reject(new Error('Transient fs load error')), packageName)
    }

    return super.loadSdk(importer, packageName)
  }
}

describe('CmsFileLocal', () => {
  const tempDirectories: string[] = []

  const createTempDirectory = async (): Promise<string> => {
    const directory = await fs.mkdtemp(path.join(os.tmpdir(), 'cms-file-local-'))
    tempDirectories.push(directory)
    return directory
  }

  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
  })

  afterEach(async () => {
    CmsFile.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()

    while (tempDirectories.length > 0) {
      const directory = tempDirectories.pop()
      if (directory) {
        await fs.rm(directory, { recursive: true, force: true })
      }
    }
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('stores, resolves, and deletes binary files in local folders and integrates with CmsFile.init()', async () => {
      const rootDirectory = await createTempDirectory()
      const provider = new CmsFileLocal({
        directory: `  ${rootDirectory}  `,
        prefix: ' /uploads//media/ ',
        publicUrl: '/media///'
      })

      expect(provider).toBeInstanceOf(CmsFileAbstract)
      expect(provider).toBeInstanceOf(CmsProviderAbstract)
      expectTypeOf(provider).toExtend<CmsFileProvider>()

      const initOptions = provider.toInitOptions()
      expectTypeOf(initOptions).toEqualTypeOf<Required<CmsFileInitOptions>>()
      CmsFile.init(initOptions.add, initOptions.remove, initOptions.get)

      const bytes = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])
      const avatarFile = new File([bytes], 'avatar.png', { type: 'image/png' })

      const fileKey = await CmsFile.add(avatarFile, 'user:avatar')
      expect(fileKey).toMatch(/^uploads\/media\/g\/user%3Aavatar\/.+\.png$/)

      const diskPath = path.join(rootDirectory, ...fileKey!.split('/'))
      const savedBytes = await fs.readFile(diskPath)
      expect(new Uint8Array(savedBytes)).toEqual(bytes)

      // No leftover .tmp files in target directory
      const directoryEntries = await fs.readdir(path.dirname(diskPath))
      expect(directoryEntries.some(name => name.endsWith('.tmp'))).toBe(false)

      expect(await CmsFile.get(fileKey!)).toBe(`/media/${fileKey}`)

      // Removing by publicUrl deletes file from disk and is idempotent on repeated removal
      expect(await CmsFile.remove(`/media/${fileKey}`)).toBe(true)
      await expect(fs.access(diskPath)).rejects.toThrow()
      expect(await CmsFile.remove(fileKey!)).toBe(true)
    })

    it('handles concurrent atomic writes without collisions and recovers getModules() after failure', async () => {
      const rootDirectory = await createTempDirectory()
      const provider = new InspectableLocalFile({ directory: rootDirectory, prefix: 'concurrent' })

      const keys = await Promise.all([
        provider.add(new Uint8Array([1, 1]), 'batch'),
        provider.add(new Uint8Array([2, 2]), 'batch'),
        provider.add(new Uint8Array([3, 3]), 'batch'),
        provider.add(new Uint8Array([4, 4]), 'batch')
      ])

      expect(new Set(keys).size).toBe(4)

      for (let index = 0, length = keys.length; index < length; index++) {
        const key = keys[index]!
        const content = await fs.readFile(path.join(rootDirectory, ...key.split('/')))
        expect(new Uint8Array(content)).toEqual(new Uint8Array([index + 1, index + 1]))
      }

      // Recover getModules() after transient rejection
      const retryingProvider = new InspectableLocalFile({ directory: rootDirectory })
      retryingProvider.failModulesOnce = true

      await expect(retryingProvider.exposeGetModules()).rejects.toThrow(ErrorCenterError)
      const [modulesA, modulesB] = await Promise.all([
        retryingProvider.exposeGetModules(),
        retryingProvider.exposeGetModules()
      ])
      expect(modulesA).toBe(modulesB)
      expect(modulesA.fs).toBeDefined()
      expect(modulesA.path).toBeDefined()
    })
  })

  describe('Empty, whitespace-only, nullish, and missing-file handling', () => {
    it('ignores empty/invalid inputs and external URLs without creating folders on disk', async () => {
      const rootDirectory = await createTempDirectory()
      const provider = new InspectableLocalFile({ directory: rootDirectory, prefix: 'app' })

      expect(await provider.add(undefined)).toBeUndefined()
      expect(await provider.add(null)).toBeUndefined()
      expect(await provider.add('')).toBeUndefined()
      expect(await provider.get('')).toBeUndefined()
      expect(await provider.remove('')).toBe(false)
      expect(await provider.remove('https://external.example.com/a.png')).toBe(false)

      expect(await fs.readdir(rootDirectory)).toEqual([])
      expect(provider.exposeIsNotFoundError({ code: 'ENOENT' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ code: 'ENOTDIR' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ code: 'EACCES' })).toBe(false)
    })
  })

  describe('Security boundaries, containment, atomic cleanup, and ErrorCenter routing', () => {
    it('validates directory, blocks path traversal / NUL bytes / cross-prefix deletion, and routes fs errors', async () => {
      const captured: Array<{ group?: string, code: string }> = []
      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      expect(() => new CmsFileLocal({ directory: '' })).toThrow(ErrorCenterError)
      expect(() => new CmsFileLocal({ directory: '   ' })).toThrow(ErrorCenterError)

      const rootDirectory = await createTempDirectory()
      const tenantA = new InspectableLocalFile({ directory: rootDirectory, prefix: 'tenant-a' })

      expect(() => tenantA.exposeResolveSafePath('')).toThrow()
      expect(() => tenantA.exposeResolveSafePath('..')).toThrow()
      expect(() => tenantA.exposeResolveSafePath('../escape.png')).toThrow()
      expect(() => tenantA.exposeResolveSafePath('..\\escape.png')).toThrow()
      expect(() => tenantA.exposeResolveSafePath('root/bad\0file.png')).toThrow()

      // Seed a file under tenant-b and verify tenant-a cannot delete it
      const tenantBFile = path.join(rootDirectory, 'tenant-b', 'root', 'secret.png')
      await fs.mkdir(path.dirname(tenantBFile), { recursive: true })
      await fs.writeFile(tenantBFile, new Uint8Array([9, 9]))

      expect(await tenantA.remove('tenant-b/root/secret.png')).toBe(false)
      await expect(fs.access(tenantBFile)).resolves.toBeUndefined()

      // Directory collision triggers EISDIR on remove -> ErrorCenterThrow('remove')
      const collidingDir = path.join(rootDirectory, 'tenant-a', 'root', 'dir.png')
      await fs.mkdir(collidingDir, { recursive: true })
      await expect(tenantA.remove('tenant-a/root/dir.png')).rejects.toThrow(ErrorCenterError)

      // Failed rename cleans up temporary .tmp file and routes through ErrorCenterThrow('add')
      const modules = await tenantA.exposeGetModules()
      vi.spyOn(tenantA, 'exposeGetModules')
      vi.spyOn(tenantA as unknown as { getModules: () => Promise<typeof modules> }, 'getModules')
        .mockResolvedValue({
          fs: {
            ...modules.fs,
            rename: vi.fn().mockRejectedValueOnce(new Error('Rename failed'))
          },
          path: modules.path
        })

      await expect(tenantA.add('temp-data')).rejects.toThrow(ErrorCenterError)
      const rootFolderEntries = await fs.readdir(path.join(rootDirectory, 'tenant-a', 'root'))
      expect(rootFolderEntries.some(name => name.endsWith('.tmp'))).toBe(false)

      expect(captured).toEqual([
        { group: CMS_FILE_ERROR_GROUP, code: 'config' },
        { group: CMS_FILE_ERROR_GROUP, code: 'config' },
        { group: CMS_FILE_ERROR_GROUP, code: 'remove' },
        { group: CMS_FILE_ERROR_GROUP, code: 'add' }
      ])
    })
  })

  describe('Multilingual and Unicode inputs', () => {
    it('persists and removes files with Cyrillic, Vietnamese, CJK, and Emoji prefixes, groups, and content', async () => {
      const rootDirectory = await createTempDirectory()
      const provider = new CmsFileLocal({
        directory: rootDirectory,
        prefix: 'файлы/tiếng-Việt',
        publicUrl: '/media'
      })

      const text = 'Привет Мир — Học tiếng Việt — 你好 🚀 👨‍👩‍👧‍👦'
      const key = await provider.add(text, 'аватары:Nguyễn:日本語')

      expect(key).toBeDefined()
      const diskPath = path.join(rootDirectory, ...key!.split('/'))
      const savedText = await fs.readFile(diskPath, 'utf8')
      expect(savedText).toBe(text)
      expect(await provider.get(key!)).toBe(`/media/${key}`)

      expect(await provider.remove(key!)).toBe(true)
      await expect(fs.access(diskPath)).rejects.toThrow()
    })
  })
})
