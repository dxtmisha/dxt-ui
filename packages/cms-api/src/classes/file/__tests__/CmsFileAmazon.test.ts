import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client
} from '@aws-sdk/client-s3'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { CmsFile } from '../../CmsFile'
import { CmsFileAbstract } from '../../abstract/CmsFileAbstract'
import { CmsProviderAbstract } from '../../abstract/CmsProviderAbstract'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_FILE_ERROR_GROUP } from '../../../media/errors/cmsFileErrorCauseList'
import type { CmsFileInitOptions, CmsFileProvider } from '../../../types/cmsFileTypes'
import { CmsFileAmazon } from '../CmsFileAmazon'

class InspectableFileAmazon extends CmsFileAmazon {
  failSdkOnce: boolean = false

  exposeGetClient(): Promise<S3Client> {
    return this.getClient()
  }

  exposeGetSdk() {
    return this.getSdk()
  }

  protected override loadSdk<TModule>(
    importer: () => Promise<TModule>,
    packageName: string
  ): Promise<TModule> {
    if (this.failSdkOnce) {
      this.failSdkOnce = false
      return super.loadSdk(() => Promise.reject(new Error('Transient SDK failure')), packageName)
    }

    return super.loadSdk(importer, packageName)
  }
}

describe('CmsFileAmazon', () => {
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
    it('uploads binary files, resolves publicUrl, deletes objects, and integrates with CmsFile.init()', async () => {
      const sendMock = vi.fn().mockResolvedValue({})
      const client = { send: sendMock } as unknown as S3Client
      const provider = new CmsFileAmazon({
        bucket: '  media-bucket  ',
        prefix: ' /cms//media/ ',
        publicUrl: 'https://cdn.example.com///',
        client
      })

      expect(provider).toBeInstanceOf(CmsFileAbstract)
      expect(provider).toBeInstanceOf(CmsProviderAbstract)
      expectTypeOf(provider).toExtend<CmsFileProvider>()

      const initOptions = provider.toInitOptions()
      expectTypeOf(initOptions).toEqualTypeOf<Required<CmsFileInitOptions>>()
      CmsFile.init(initOptions.add, initOptions.remove, initOptions.get)

      const bytes = new Uint8Array([1, 2, 3, 4])
      const blob = new Blob([bytes], { type: 'image/webp' })
      const fileKey = await CmsFile.add(blob, 'user:avatar')
      expect(fileKey).toMatch(/^cms\/media\/g\/user%3Aavatar\/.+\.webp$/)

      const putCommand = sendMock.mock.calls[0]?.[0] as PutObjectCommand
      expect(putCommand).toBeInstanceOf(PutObjectCommand)
      expect(putCommand.input.Bucket).toBe('media-bucket')
      expect(putCommand.input.Key).toBe(fileKey)
      expect(putCommand.input.ContentType).toBe('image/webp')
      expect(putCommand.input.Body).toEqual(bytes)

      expect(await CmsFile.get(fileKey!)).toBe(`https://cdn.example.com/${fileKey}`)

      // Remove by public URL strips publicUrl and sends DeleteObjectCommand
      expect(await CmsFile.remove(`https://cdn.example.com/${fileKey}`)).toBe(true)
      const deleteCommand = sendMock.mock.calls[1]?.[0] as DeleteObjectCommand
      expect(deleteCommand).toBeInstanceOf(DeleteObjectCommand)
      expect(deleteCommand.input.Bucket).toBe('media-bucket')
      expect(deleteCommand.input.Key).toBe(fileKey)
    })

    it('creates a single shared lazy S3Client under concurrent calls and retries getSdk() after failure', async () => {
      const lazyProvider = new InspectableFileAmazon({
        bucket: 'lazy-bucket',
        clientConfig: { region: 'ap-southeast-1' }
      })

      const [clientA, clientB] = await Promise.all([
        lazyProvider.exposeGetClient(),
        lazyProvider.exposeGetClient()
      ])
      expect(clientA).toBeInstanceOf(S3Client)
      expect(clientA).toBe(clientB)

      const retryingProvider = new InspectableFileAmazon({ bucket: 'retry-bucket' })
      retryingProvider.failSdkOnce = true

      await expect(retryingProvider.exposeGetSdk()).rejects.toThrow(ErrorCenterError)
      const recoveredSdk = await retryingProvider.exposeGetSdk()
      expect(recoveredSdk.S3Client).toBe(S3Client)
    })
  })

  describe('Empty, whitespace-only, nullish, and 404 handling', () => {
    it('ignores empty/invalid file inputs without invoking S3 client', async () => {
      const sendMock = vi.fn().mockResolvedValue({})
      const provider = new CmsFileAmazon({
        bucket: 'media-bucket',
        prefix: 'cms',
        client: { send: sendMock } as unknown as S3Client
      })

      expect(await provider.add(undefined)).toBeUndefined()
      expect(await provider.add(null)).toBeUndefined()
      expect(await provider.add('')).toBeUndefined()
      expect(await provider.get('')).toBeUndefined()
      expect(await provider.remove('')).toBe(false)
      expect(await provider.remove('https://external.example.com/a.png')).toBe(false)

      expect(sendMock).not.toHaveBeenCalled()
    })

    it('treats S3 404 / NoSuchKey / NotFound errors as idempotent success on remove()', async () => {
      const sendMock = vi.fn()
        .mockRejectedValueOnce({ name: 'NoSuchKey', $metadata: { httpStatusCode: 404 } })
        .mockRejectedValueOnce({ code: 'NotFound' })
        .mockRejectedValueOnce({ statusCode: 404 })

      const provider = new CmsFileAmazon({
        bucket: 'media-bucket',
        client: { send: sendMock } as unknown as S3Client
      })

      expect(await provider.remove('root/missing-1.png')).toBe(true)
      expect(await provider.remove('root/missing-2.png')).toBe(true)
      expect(await provider.remove('root/missing-3.png')).toBe(true)
      expect(sendMock).toHaveBeenCalledTimes(3)
    })
  })

  describe('Security boundaries, validation, and ErrorCenter routing', () => {
    it('validates required bucket configuration and blocks cross-prefix/traversal keys before hitting S3', async () => {
      const sendMock = vi.fn().mockResolvedValue({})
      const captured: Array<{ group?: string, code: string }> = []

      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      expect(() => new CmsFileAmazon({ bucket: '' })).toThrow(ErrorCenterError)
      expect(() => new CmsFileAmazon({ bucket: '   ' })).toThrow(ErrorCenterError)

      const provider = new CmsFileAmazon({
        bucket: 'shared-bucket',
        prefix: 'tenant-a',
        client: { send: sendMock } as unknown as S3Client
      })

      expect(await provider.remove('tenant-b/root/secret.png')).toBe(false)
      expect(await provider.remove('../escape.png')).toBe(false)
      expect(await provider.remove('tenant-a/root/bad\0key.png')).toBe(false)
      expect(sendMock).not.toHaveBeenCalled()

      expect(captured).toEqual([
        { group: CMS_FILE_ERROR_GROUP, code: 'config' },
        { group: CMS_FILE_ERROR_GROUP, code: 'config' }
      ])
    })

    it('routes non-404 S3 upload and delete errors through ErrorCenterThrow', async () => {
      const sendMock = vi.fn()
        .mockRejectedValueOnce(new Error('AccessDenied'))
        .mockRejectedValueOnce(Object.assign(new Error('InternalError'), { $metadata: { httpStatusCode: 500 } }))

      const captured: Array<{ group?: string, code: string }> = []
      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      const provider = new CmsFileAmazon({
        bucket: 'media-bucket',
        client: { send: sendMock } as unknown as S3Client
      })

      await expect(provider.add('hello')).rejects.toThrow(ErrorCenterError)
      await expect(provider.remove('root/file.txt')).rejects.toThrow(ErrorCenterError)

      expect(captured).toEqual([
        { group: CMS_FILE_ERROR_GROUP, code: 'add' },
        { group: CMS_FILE_ERROR_GROUP, code: 'remove' }
      ])
    })
  })

  describe('Multilingual and Unicode inputs', () => {
    it('uploads and deletes files with Cyrillic, Vietnamese, CJK, and Emoji prefixes and groups', async () => {
      const sendMock = vi.fn().mockResolvedValue({})
      const provider = new CmsFileAmazon({
        bucket: 'media-bucket',
        prefix: 'файлы/tiếng-Việt',
        publicUrl: 'https://cdn.example.com',
        client: { send: sendMock } as unknown as S3Client
      })

      const key = await provider.add('Привет Nguyễn 你好 🚀', 'группа:日本語')
      expect(key).toBeDefined()
      expect(key!.startsWith(`файлы/tiếng-Việt/g/${encodeURIComponent('группа:日本語')}/`)).toBe(true)

      const putCommand = sendMock.mock.calls[0]?.[0] as PutObjectCommand
      expect(putCommand.input.Key).toBe(key)
      expect(await provider.get(key!)).toBe(`https://cdn.example.com/${key}`)
      expect(await provider.remove(key!)).toBe(true)
    })
  })
})
