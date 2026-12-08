import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { DeleteObjectCommand, PutObjectCommand, type S3Client, type S3ClientConfig } from '@aws-sdk/client-s3'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { CmsFile } from '../../CmsFile'
import { CmsFileAbstract } from '../../abstract/CmsFileAbstract'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_FILE_ERROR_GROUP } from '../../../media/errors/cmsFileErrorCauseList'
import type { CmsFileInitOptions, CmsFileProvider } from '../../../types/cmsFileTypes'
import { CmsFileAmazon } from '../CmsFileAmazon'
import { CmsFileCloudflareR2 } from '../CmsFileCloudflareR2'

class InspectableFileR2 extends CmsFileCloudflareR2 {
  exposeClientConfig(): S3ClientConfig | undefined {
    return this.clientConfig
  }
}

describe('CmsFileCloudflareR2', () => {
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
    it('extends CmsFileAmazon, resolves R2 endpoint/region/credentials, and integrates with CmsFile.init()', async () => {
      const provider = new InspectableFileR2({
        bucket: 'r2-files',
        accountId: '  cf-acc-123  ',
        accessKeyId: '  key-1  ',
        secretAccessKey: '  secret-1  ',
        publicUrl: 'https://assets.example.com'
      })

      expect(provider).toBeInstanceOf(CmsFileAmazon)
      expect(provider).toBeInstanceOf(CmsFileAbstract)
      expectTypeOf(provider).toExtend<CmsFileProvider>()

      const initOptions = provider.toInitOptions()
      expectTypeOf(initOptions).toEqualTypeOf<Required<CmsFileInitOptions>>()

      expect(provider.exposeClientConfig()).toEqual({
        region: 'auto',
        endpoint: 'https://cf-acc-123.r2.cloudflarestorage.com',
        credentials: {
          accessKeyId: 'key-1',
          secretAccessKey: 'secret-1'
        }
      })

      const sendMock = vi.fn().mockResolvedValue({})
      const active = new CmsFileCloudflareR2({
        bucket: 'r2-files',
        prefix: 'media',
        publicUrl: 'https://assets.example.com///',
        client: { send: sendMock } as unknown as S3Client
      })

      const activeOptions = active.toInitOptions()
      CmsFile.init(activeOptions.add, activeOptions.remove, activeOptions.get)

      const fileKey = await CmsFile.add(new Blob(['img'], { type: 'image/png' }), 'user:avatar')
      expect(fileKey).toMatch(/^media\/g\/user%3Aavatar\/.+\.png$/)
      expect(sendMock.mock.calls[0]?.[0]).toBeInstanceOf(PutObjectCommand)
      expect(await CmsFile.get(fileKey!)).toBe(`https://assets.example.com/${fileKey}`)

      expect(await CmsFile.remove(`https://assets.example.com/${fileKey}`)).toBe(true)
      expect(sendMock.mock.calls[1]?.[0]).toBeInstanceOf(DeleteObjectCommand)
    })

    it('honors custom clientConfig endpoint/region/credentials and does not mutate caller options', () => {
      const customCredentials = { accessKeyId: 'explicit-id', secretAccessKey: 'explicit-secret' }
      const originalClientConfig: S3ClientConfig = {
        endpoint: '  https://custom.r2.internal  ',
        region: '  weur  ',
        credentials: customCredentials,
        forcePathStyle: true
      }
      const configSnapshot = { ...originalClientConfig }

      const provider = new InspectableFileR2({
        bucket: 'r2-files',
        accessKeyId: 'ignored-id',
        secretAccessKey: 'ignored-secret',
        clientConfig: originalClientConfig
      })

      expect(provider.exposeClientConfig()).toEqual({
        endpoint: 'https://custom.r2.internal',
        region: 'weur',
        credentials: customCredentials,
        forcePathStyle: true
      })
      expect(originalClientConfig).toEqual(configSnapshot)
    })
  })

  describe('Empty, whitespace-only, partial credentials, and client defaults', () => {
    it('falls back to region auto for blank region, omits incomplete credentials, and skips accountId when client is supplied', () => {
      const partialCredsProvider = new InspectableFileR2({
        bucket: 'r2-files',
        accountId: 'acc-1',
        accessKeyId: 'only-key',
        secretAccessKey: '   ',
        clientConfig: { region: '   ' }
      })

      expect(partialCredsProvider.exposeClientConfig()).toEqual({
        region: 'auto',
        endpoint: 'https://acc-1.r2.cloudflarestorage.com'
      })

      const preConfigured = new InspectableFileR2({
        bucket: 'r2-files',
        client: { send: vi.fn() } as unknown as S3Client
      })
      expect(preConfigured.exposeClientConfig()).toEqual({})
    })
  })

  describe('Security boundaries, hostname injection prevention, and ErrorCenter routing', () => {
    it('validates bucket, requires accountId/endpoint/client, and blocks invalid hostname characters', () => {
      const captured: Array<{ group?: string, code: string }> = []
      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      expect(() => new CmsFileCloudflareR2({ bucket: '', accountId: 'valid-acc' })).toThrow(ErrorCenterError)
      expect(() => new CmsFileCloudflareR2({ bucket: 'r2-files' })).toThrow(ErrorCenterError)
      expect(() => new CmsFileCloudflareR2({ bucket: 'r2-files', accountId: '   ' })).toThrow(ErrorCenterError)

      for (const badAccountId of ['evil.com#', 'evil.com/path', 'acc@evil.com', 'acc.sub', 'acc id']) {
        expect(() => new CmsFileCloudflareR2({
          bucket: 'r2-files',
          accountId: badAccountId
        })).toThrow(ErrorCenterError)
      }

      expect(captured).toHaveLength(8)
      expect(captured.every(item => item.group === CMS_FILE_ERROR_GROUP && item.code === 'config')).toBe(true)
    })

    it('enforces prefix isolation and ignores 404 on remove()', async () => {
      const sendMock = vi.fn().mockRejectedValueOnce({ name: 'NoSuchKey', $metadata: { httpStatusCode: 404 } })
      const provider = new CmsFileCloudflareR2({
        bucket: 'r2-files',
        prefix: 'tenant-a',
        client: { send: sendMock } as unknown as S3Client
      })

      expect(await provider.remove('tenant-b/root/secret.png')).toBe(false)
      expect(sendMock).not.toHaveBeenCalled()

      expect(await provider.remove('tenant-a/root/missing.png')).toBe(true)
      expect(sendMock).toHaveBeenCalledTimes(1)
    })
  })

  describe('Multilingual and Unicode inputs', () => {
    it('supports Cyrillic, Vietnamese, CJK, and Emoji prefixes and groups', async () => {
      const sendMock = vi.fn().mockResolvedValue({})
      const provider = new CmsFileCloudflareR2({
        bucket: 'r2-files',
        prefix: 'медиа/tiếng-Việt',
        publicUrl: 'https://assets.example.com',
        client: { send: sendMock } as unknown as S3Client
      })

      const key = await provider.add('Привет Nguyễn 你好 🚀', 'аватары:日本語')
      expect(key).toBeDefined()
      expect(key!.startsWith(`медиа/tiếng-Việt/g/${encodeURIComponent('аватары:日本語')}/`)).toBe(true)
      expect(await provider.get(key!)).toBe(`https://assets.example.com/${key}`)
    })
  })
})
