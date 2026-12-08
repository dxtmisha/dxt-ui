import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { Storage } from '@google-cloud/storage'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { CmsFile } from '../../CmsFile'
import { CmsFileAbstract } from '../../abstract/CmsFileAbstract'
import { CmsProviderAbstract } from '../../abstract/CmsProviderAbstract'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_FILE_ERROR_GROUP } from '../../../media/errors/cmsFileErrorCauseList'
import type { CmsFileInitOptions, CmsFileProvider } from '../../../types/cmsFileTypes'
import { CmsFileGoogle } from '../CmsFileGoogle'

class InspectableFileGoogle extends CmsFileGoogle {
  exposeGetClient(): Promise<Storage> {
    return this.getClient()
  }
}

describe('CmsFileGoogle', () => {
  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    CmsFile.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('uploads binary files, preserves sliced Buffer bytes, resolves publicUrl, and integrates with CmsFile.init()', async () => {
      const saveMock = vi.fn().mockResolvedValue(undefined)
      const deleteMock = vi.fn().mockResolvedValue([{}])
      const fileMock = vi.fn(() => ({
        save: saveMock,
        delete: deleteMock
      }))
      const bucketMock = vi.fn(() => ({
        file: fileMock
      }))

      const provider = new CmsFileGoogle({
        bucket: '  gcs-files  ',
        prefix: ' /media//assets/ ',
        publicUrl: 'https://storage.googleapis.com/gcs-files///',
        client: { bucket: bucketMock } as unknown as Storage
      })

      expect(provider).toBeInstanceOf(CmsFileAbstract)
      expect(provider).toBeInstanceOf(CmsProviderAbstract)
      expectTypeOf(provider).toExtend<CmsFileProvider>()

      const initOptions = provider.toInitOptions()
      expectTypeOf(initOptions).toEqualTypeOf<Required<CmsFileInitOptions>>()
      CmsFile.init(initOptions.add, initOptions.remove, initOptions.get)

      const fileKey = await CmsFile.add(new Blob([new Uint8Array([5, 6])], { type: 'image/jpeg' }), 'user:avatar')
      expect(fileKey).toMatch(/^media\/assets\/g\/user%3Aavatar\/.+\.jpg$/)
      expect(bucketMock).toHaveBeenCalledWith('gcs-files')
      expect(fileMock).toHaveBeenCalledWith(fileKey)
      expect(saveMock).toHaveBeenCalledWith(Buffer.from([5, 6]), { contentType: 'image/jpeg' })
      expect(await CmsFile.get(fileKey!)).toBe(`https://storage.googleapis.com/gcs-files/${fileKey}`)

      // Sliced Uint8Array preserves exact byteOffset & byteLength
      const fullBuffer = new Uint8Array([10, 20, 30, 40, 50]).buffer
      const sliceKey = await CmsFile.add(new Uint8Array(fullBuffer, 1, 3))
      expect(sliceKey).toMatch(/^media\/assets\/root\//)
      expect(saveMock).toHaveBeenLastCalledWith(Buffer.from([20, 30, 40]), { contentType: 'application/octet-stream' })

      // Remove via publicUrl strips publicUrl and deletes with ignoreNotFound: true
      expect(await CmsFile.remove(`https://storage.googleapis.com/gcs-files/${fileKey}`)).toBe(true)
      expect(deleteMock).toHaveBeenCalledWith({ ignoreNotFound: true })
    })

    it('creates a single shared lazy Storage client under concurrent calls', async () => {
      const lazyProvider = new InspectableFileGoogle({
        bucket: 'lazy-gcs',
        storageOptions: { projectId: 'test-project' }
      })

      const [clientA, clientB] = await Promise.all([
        lazyProvider.exposeGetClient(),
        lazyProvider.exposeGetClient()
      ])
      expect(clientA).toBeInstanceOf(Storage)
      expect(clientA).toBe(clientB)
    })
  })

  describe('Empty, whitespace-only, nullish, and 404 handling', () => {
    it('ignores empty/invalid inputs and third-party URLs without invoking GCS client', async () => {
      const bucketMock = vi.fn()
      const provider = new CmsFileGoogle({
        bucket: 'gcs-files',
        client: { bucket: bucketMock } as unknown as Storage
      })

      expect(await provider.add(undefined)).toBeUndefined()
      expect(await provider.add(null)).toBeUndefined()
      expect(await provider.add('')).toBeUndefined()
      expect(await provider.get('')).toBeUndefined()
      expect(await provider.remove('')).toBe(false)
      expect(await provider.remove('https://external.example.com/file.png')).toBe(false)

      expect(bucketMock).not.toHaveBeenCalled()
    })

    it('treats GCS 404 / NotFound errors as idempotent success on remove()', async () => {
      const deleteMock = vi.fn()
        .mockRejectedValueOnce({ code: 404 })
        .mockRejectedValueOnce({ name: 'NotFoundError' })
      const provider = new CmsFileGoogle({
        bucket: 'gcs-files',
        client: {
          bucket: vi.fn(() => ({
            file: vi.fn(() => ({
              save: vi.fn(),
              delete: deleteMock
            }))
          }))
        } as unknown as Storage
      })

      expect(await provider.remove('root/missing-1.png')).toBe(true)
      expect(await provider.remove('root/missing-2.png')).toBe(true)
      expect(deleteMock).toHaveBeenCalledTimes(2)
    })
  })

  describe('Security boundaries, validation, and ErrorCenter routing', () => {
    it('validates required bucket and blocks cross-prefix and traversal keys before hitting GCS', async () => {
      const bucketMock = vi.fn()
      const captured: Array<{ group?: string, code: string }> = []

      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      expect(() => new CmsFileGoogle({ bucket: '' })).toThrow(ErrorCenterError)
      expect(() => new CmsFileGoogle({ bucket: '   ' })).toThrow(ErrorCenterError)

      const provider = new CmsFileGoogle({
        bucket: 'gcs-files',
        prefix: 'tenant-a',
        client: { bucket: bucketMock } as unknown as Storage
      })

      expect(await provider.remove('tenant-b/root/secret.png')).toBe(false)
      expect(await provider.remove('../escape.png')).toBe(false)
      expect(await provider.remove('tenant-a/root/bad\0key.png')).toBe(false)
      expect(bucketMock).not.toHaveBeenCalled()

      expect(captured).toEqual([
        { group: CMS_FILE_ERROR_GROUP, code: 'config' },
        { group: CMS_FILE_ERROR_GROUP, code: 'config' }
      ])
    })

    it('routes non-404 GCS upload and delete errors through ErrorCenterThrow', async () => {
      const captured: Array<{ group?: string, code: string }> = []
      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      const failing = new CmsFileGoogle({
        bucket: 'gcs-files',
        client: {
          bucket: vi.fn(() => ({
            file: vi.fn(() => ({
              save: vi.fn().mockRejectedValueOnce(new Error('Upload failed')),
              delete: vi.fn().mockRejectedValueOnce(Object.assign(new Error('Forbidden'), { code: 403 }))
            }))
          }))
        } as unknown as Storage
      })

      await expect(failing.add('hello')).rejects.toThrow(ErrorCenterError)
      await expect(failing.remove('root/file.txt')).rejects.toThrow(ErrorCenterError)

      expect(captured).toEqual([
        { group: CMS_FILE_ERROR_GROUP, code: 'add' },
        { group: CMS_FILE_ERROR_GROUP, code: 'remove' }
      ])
    })
  })

  describe('Multilingual and Unicode inputs', () => {
    it('supports Cyrillic, Vietnamese, CJK, and Emoji prefixes, groups, and payloads', async () => {
      const saveMock = vi.fn().mockResolvedValue(undefined)
      const deleteMock = vi.fn().mockResolvedValue([{}])
      const fileMock = vi.fn(() => ({
        save: saveMock,
        delete: deleteMock
      }))

      const provider = new CmsFileGoogle({
        bucket: 'gcs-files',
        prefix: 'файлы/tiếng-Việt',
        publicUrl: 'https://storage.googleapis.com/gcs-files',
        client: {
          bucket: vi.fn(() => ({ file: fileMock }))
        } as unknown as Storage
      })

      const key = await provider.add('Привет Nguyễn 你好 🚀', 'группа:日本語')
      expect(key).toBeDefined()
      expect(key!.startsWith(`файлы/tiếng-Việt/g/${encodeURIComponent('группа:日本語')}/`)).toBe(true)
      expect(fileMock).toHaveBeenCalledWith(key)
      expect(await provider.get(key!)).toBe(`https://storage.googleapis.com/gcs-files/${key}`)
      expect(await provider.remove(key!)).toBe(true)
    })
  })
})
