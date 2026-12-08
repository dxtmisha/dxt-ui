import { afterEach, beforeEach, describe, expect, expectTypeOf, it, vi } from 'vitest'
import { ErrorCenter, ErrorCenterError } from '@dxtmisha/functional-basic'

import { CmsFile } from '../../CmsFile'
import { registerCmsErrorCauses } from '../../../functions/registerCmsErrorCauses'
import { CMS_FILE_ERROR_GROUP } from '../../../media/errors/cmsFileErrorCauseList'
import type { CmsFileInitOptions, CmsFileProvider, CmsFileValue } from '../../../types/cmsFileTypes'
import { CmsFileAbstract } from '../CmsFileAbstract'

class InMemoryFileProvider extends CmsFileAbstract {
  readonly files = new Map<string, { bytes: Uint8Array, contentType: string }>()
  readonly deleteCalls: string[] = []
  readonly writeCalls: string[] = []
  failOn?: 'add' | 'remove' | 'get'
  customUrlPrefix?: string

  protected async writeFileRaw(
    fileKey: string,
    bytes: Uint8Array,
    contentType: string
  ): Promise<void> {
    this.writeCalls.push(fileKey)

    if (this.failOn === 'add') {
      throw new Error('Upload failed')
    }

    this.files.set(fileKey, { bytes, contentType })
  }

  protected async deleteFileRaw(fileKey: string): Promise<void> {
    this.deleteCalls.push(fileKey)

    if (this.failOn === 'remove') {
      throw new Error('Delete failed')
    }

    this.files.delete(fileKey)
  }

  protected override async resolveUrl(fileKey: string): Promise<string> {
    if (this.failOn === 'get') {
      throw new Error('Sign failed')
    }

    if (this.customUrlPrefix) {
      return `${this.customUrlPrefix}/${fileKey}?sig=test`
    }

    return super.resolveUrl(fileKey)
  }

  exposeExtractExtension(fileName?: unknown, contentType?: unknown): string {
    return this.extractExtension(fileName, contentType)
  }

  exposeNormalizePublicUrl(publicUrl?: unknown): string {
    return this.normalizePublicUrl(publicUrl)
  }

  exposeIsNotFoundError(error: unknown): boolean {
    return this.isNotFoundError(error)
  }

  exposeGetRequiredConfigValue(value: unknown, message: string): string {
    return this.getRequiredConfigValue(value, message)
  }

  exposeLoadSdk<TModule>(importer: () => Promise<TModule>, packageName: string): Promise<TModule> {
    return this.loadSdk(importer, packageName)
  }
}

describe('CmsFileAbstract', () => {
  beforeEach(() => {
    registerCmsErrorCauses()
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    CmsFile.reset()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('implements CmsFileProvider, binds handlers, resolves publicUrl, and integrates with CmsFile.init()', async () => {
      const provider = new InMemoryFileProvider({
        prefix: ' /media//uploads/ ',
        publicUrl: 'https://cdn.example.com///'
      })

      expectTypeOf(provider).toExtend<CmsFileProvider>()
      const initOptions = provider.toInitOptions()
      expectTypeOf(initOptions).toEqualTypeOf<Required<CmsFileInitOptions>>()

      // Detached handlers preserve `this` binding
      const { add, get, remove } = initOptions
      CmsFile.init(add, remove, get)

      const pngBytes = new Uint8Array([137, 80, 78, 71])
      const pngFile = new File([pngBytes], 'Avatar.PNG', { type: 'image/png' })
      const storedPng = await CmsFile.add(pngFile, 'user:avatar')

      expect(storedPng).toMatch(/^media\/uploads\/g\/user%3Aavatar\/.+\.png$/)
      expect(provider.files.get(storedPng!)?.contentType).toBe('image/png')
      expect(provider.files.get(storedPng!)?.bytes).toEqual(pngBytes)
      expect(await CmsFile.get(storedPng!)).toBe(`https://cdn.example.com/${storedPng}`)

      // Bare filename resolution with and without group
      expect(await get('avatar.png', 'user:avatar')).toBe('https://cdn.example.com/media/uploads/g/user%3Aavatar/avatar.png')
      expect(await get('plain.txt')).toBe('https://cdn.example.com/media/uploads/root/plain.txt')

      // Remove by publicUrl strips publicUrl prefix and deletes stored file
      expect(await CmsFile.remove(`https://cdn.example.com/${storedPng}`)).toBe(true)
      expect(provider.files.has(storedPng!)).toBe(false)

      // External third-party URLs (including lookalike domains) are preserved on get() and ignored on remove()
      expect(await CmsFile.get('https://lh3.googleusercontent.com/avatar.png')).toBe('https://lh3.googleusercontent.com/avatar.png')
      expect(await CmsFile.get('https://cdn.example.com.evil.com/avatar.png')).toBe('https://cdn.example.com.evil.com/avatar.png')
      expect(await CmsFile.remove('https://lh3.googleusercontent.com/avatar.png')).toBe(false)
      expect(await CmsFile.remove('https://cdn.example.com.evil.com/avatar.png')).toBe(false)
    })

    it('normalizes Blob, ArrayBuffer, sliced ArrayBufferView, plain text, descriptors, and plain JSON objects', async () => {
      const provider = new InMemoryFileProvider()

      // Blob without type defaults to application/octet-stream
      const rawBlobKey = await provider.add(new Blob([new Uint8Array([7, 8])]))
      expect(provider.files.get(rawBlobKey!)?.contentType).toBe('application/octet-stream')
      expect(provider.files.get(rawBlobKey!)?.bytes).toEqual(new Uint8Array([7, 8]))

      // ArrayBuffer & sliced Uint8Array (respecting byteOffset and byteLength)
      const fullBuffer = new Uint8Array([10, 20, 30, 40, 50]).buffer
      const bufKey = await provider.add(fullBuffer)
      expect(provider.files.get(bufKey!)?.bytes).toEqual(new Uint8Array([10, 20, 30, 40, 50]))

      const slicedView = new Uint8Array(fullBuffer, 1, 3)
      const viewKey = await provider.add(slicedView)
      expect(provider.files.get(viewKey!)?.bytes).toEqual(new Uint8Array([20, 30, 40]))

      // Descriptor variants: data/filename/contentType, content/name/mimeType, buffer/type, file
      const descDataKey = await provider.add({
        data: new Uint8Array([9, 8]),
        filename: 'photo.JPEG',
        contentType: 'image/jpeg'
      }, 'gallery')
      expect(descDataKey).toMatch(/^g\/gallery\/.+\.jpeg$/)
      expect(provider.files.get(descDataKey!)?.contentType).toBe('image/jpeg')

      const descContentKey = await provider.add({
        content: 'hello world',
        name: 'readme.md',
        mimeType: 'text/markdown'
      })
      expect(descContentKey).toMatch(/^root\/.+\.md$/)
      expect(provider.files.get(descContentKey!)?.contentType).toBe('text/markdown')

      const descBufferKey = await provider.add({
        buffer: new Uint8Array([1, 2]),
        type: 'application/pdf'
      })
      expect(descBufferKey).toMatch(/\.pdf$/)
      expect(provider.files.get(descBufferKey!)?.contentType).toBe('application/pdf')

      const descFileKey = await provider.add({
        file: new Blob([new Uint8Array([4, 5])], { type: 'image/gif' })
      })
      expect(descFileKey).toMatch(/\.gif$/)
      expect(provider.files.get(descFileKey!)?.contentType).toBe('image/gif')

      // Plain object serialized as JSON
      const jsonKey = await provider.add({ meta: 'ok', count: 2 })
      expect(jsonKey).toMatch(/\.json$/)
      expect(provider.files.get(jsonKey!)?.contentType).toBe('application/json')
      expect(new TextDecoder().decode(provider.files.get(jsonKey!)?.bytes)).toBe('{"meta":"ok","count":2}')
    })

    it('parses RFC 2397 data URLs with Base64, MIME parameters, percent-encoding, and minimal headers', async () => {
      const provider = new InMemoryFileProvider()
      const decoder = new TextDecoder()

      // Standard Base64 image data URL
      const webpKey = await provider.add('data:image/webp;base64,UklGRg==', 'user:avatar')
      expect(webpKey).toMatch(/\.webp$/)
      expect(provider.files.get(webpKey!)?.contentType).toBe('image/webp')

      // Base64 with charset parameter
      const paramBase64Key = await provider.add('data:text/plain;charset=utf-8;base64,SGVsbG8=')
      expect(paramBase64Key).toMatch(/\.txt$/)
      expect(provider.files.get(paramBase64Key!)?.contentType).toBe('text/plain; charset=utf-8')
      expect(decoder.decode(provider.files.get(paramBase64Key!)?.bytes)).toBe('Hello')

      // Case-insensitive scheme and ;BASE64 with extra parameter
      const upperDataKey = await provider.add('DATA:image/png;name=avatar.png;BASE64,iVBORw==')
      expect(upperDataKey).toMatch(/\.png$/)
      expect(provider.files.get(upperDataKey!)?.contentType).toBe('image/png; name=avatar.png')

      // Percent-encoded UTF-8 data URL with charset parameter
      const urlEncodedKey = await provider.add('data:text/plain;charset=utf-8,Hello%20World%21')
      expect(urlEncodedKey).toMatch(/\.txt$/)
      expect(decoder.decode(provider.files.get(urlEncodedKey!)?.bytes)).toBe('Hello World!')

      // Minimal RFC 2397 data URLs
      const minimalTextKey = await provider.add('data:,raw%20data')
      expect(provider.files.get(minimalTextKey!)?.contentType).toBe('application/octet-stream')
      expect(decoder.decode(provider.files.get(minimalTextKey!)?.bytes)).toBe('raw data')

      const minimalBase64Key = await provider.add('data:;base64,SGVsbG8=')
      expect(provider.files.get(minimalBase64Key!)?.contentType).toBe('application/octet-stream')
      expect(decoder.decode(provider.files.get(minimalBase64Key!)?.bytes)).toBe('Hello')

      // Plain string starting with "data:" without comma falls back to text/plain
      const plainTextKey = await provider.add('data: just a plain label')
      expect(plainTextKey).toMatch(/\.txt$/)
      expect(provider.files.get(plainTextKey!)?.contentType).toBe('text/plain; charset=utf-8')
      expect(decoder.decode(provider.files.get(plainTextKey!)?.bytes)).toBe('data: just a plain label')
    })

    it('supports async resolveUrl overrides, isolates instances, and falls back when crypto.randomUUID is absent', async () => {
      const signedProvider = new InMemoryFileProvider({ prefix: 'private' })
      signedProvider.customUrlPrefix = 'https://signed.example.com'

      const plainProvider = new InMemoryFileProvider({ prefix: 'public' })

      vi.stubGlobal('crypto', {})
      const keyA = await signedProvider.add('alpha')
      const keyB = await signedProvider.add('beta')

      expect(keyA).not.toBe(keyB)
      expect(await signedProvider.get(keyA!)).toBe(`https://signed.example.com/${keyA}?sig=test`)
      expect(plainProvider.files.size).toBe(0)
      expect(await plainProvider.get(keyA!)).toBeUndefined()
    })
  })

  describe('Empty, whitespace-only, nullish, and permissive inputs', () => {
    it('returns undefined/false for empty, whitespace, nullish, and non-string inputs without calling backend', async () => {
      const provider = new InMemoryFileProvider({ publicUrl: '   ' })

      expect(await provider.add(undefined)).toBeUndefined()
      expect(await provider.add(null)).toBeUndefined()
      expect(await provider.add('')).toBeUndefined()

      for (const invalidId of [undefined, null, '', '   ', '\t\n', 0, false, 123, {}]) {
        expect(await provider.get(invalidId)).toBeUndefined()
        expect(await provider.remove(invalidId)).toBe(false)
      }

      expect(provider.writeCalls).toEqual([])
      expect(provider.deleteCalls).toEqual([])
    })

    it('handles permissive helper inputs in extractExtension and normalizePublicUrl', () => {
      const provider = new InMemoryFileProvider()

      expect(provider.exposeExtractExtension('avatar.PNG', undefined)).toBe('.png')
      expect(provider.exposeExtractExtension('no-ext', 'image/svg+xml; charset=utf-8')).toBe('.svg')
      expect(provider.exposeExtractExtension('bad.ext!', 'application/unknown')).toBe('')
      expect(provider.exposeExtractExtension('too.verylongextension', undefined)).toBe('')
      expect(provider.exposeExtractExtension(null, null)).toBe('')
      expect(provider.exposeExtractExtension(123, 456)).toBe('')

      expect(provider.exposeNormalizePublicUrl('  /media///  ')).toBe('/media')
      expect(provider.exposeNormalizePublicUrl(undefined)).toBe('')
      expect(provider.exposeNormalizePublicUrl(null)).toBe('')
      expect(provider.exposeNormalizePublicUrl(123)).toBe('')
    })
  })

  describe('Security boundaries, cross-prefix isolation, path traversal, and ErrorCenter routing', () => {
    it('enforces prefix containment and blocks POSIX/Windows path traversal and NUL bytes', async () => {
      const tenantA = new InMemoryFileProvider({
        prefix: '/tenant-a/../files/./',
        publicUrl: 'https://cdn.example.com'
      })

      // Seed an out-of-prefix key directly in the underlying shared store
      tenantA.files.set('tenant-b/root/secret.png', { bytes: new Uint8Array([1]), contentType: 'image/png' })
      tenantA.files.set('tenant-a/files-other/root/secret.png', { bytes: new Uint8Array([2]), contentType: 'image/png' })

      // Cross-prefix keys and exact prefix folder must be rejected on both get() and remove()
      for (const blockedPath of [
        'tenant-b/root/secret.png',
        'https://cdn.example.com/tenant-b/root/secret.png',
        'tenant-a/files-other/root/secret.png',
        'tenant-a/files/',
        '../escape.png',
        '..\\escape.png',
        'tenant-a/files/../secret.png',
        'tenant-a/files/./secret.png',
        'tenant-a/files\\..\\secret.png',
        'https://cdn.example.com/../secret.png',
        'tenant-a/files/root/bad\0key.png'
      ]) {
        expect(await tenantA.get(blockedPath)).toBeUndefined()
        expect(await tenantA.remove(blockedPath)).toBe(false)
      }

      expect(tenantA.deleteCalls).toEqual([])
      expect(tenantA.files.has('tenant-b/root/secret.png')).toBe(true)

      // Dot-segment groups are collision-free
      const dotGroupKey = await tenantA.add('hello', '..')
      const literalEncodedGroupKey = await tenantA.add('hello', '%2E%2E')
      expect(dotGroupKey).toMatch(/^tenant-a\/files\/g\/%2E%2E\/.+\.txt$/)
      expect(literalEncodedGroupKey).toMatch(/^tenant-a\/files\/g\/%252E%252E\/.+\.txt$/)
    })

    it('routes backend, signing, serialization, payload, and config errors through ErrorCenterThrow', async () => {
      const provider = new InMemoryFileProvider()
      const captured: Array<{ group?: string, code: string }> = []

      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code })
      })

      const savedKey = await provider.add('valid')

      provider.failOn = 'add'
      await expect(provider.add('data')).rejects.toThrow(ErrorCenterError)

      provider.failOn = 'remove'
      await expect(provider.remove(savedKey!)).rejects.toThrow(ErrorCenterError)

      provider.failOn = 'get'
      await expect(provider.get(savedKey!)).rejects.toThrow(ErrorCenterError)

      provider.failOn = undefined

      // Unsupported payload type & non-serializable circular object
      await expect(provider.add(123 as unknown as CmsFileValue)).rejects.toThrow(ErrorCenterError)
      const circular: Record<string, unknown> = {}
      circular.data = circular
      await expect(provider.add(circular)).rejects.toThrow(ErrorCenterError)

      // Invalid Base64 data URL
      await expect(provider.add('data:image/png;base64,!!!invalid!!!')).rejects.toThrow(ErrorCenterError)

      // Inherited config & SDK helpers
      expect(provider.exposeIsNotFoundError({ status: 404 })).toBe(true)
      expect(provider.exposeGetRequiredConfigValue('  bucket  ', 'Missing')).toBe('bucket')
      expect(() => provider.exposeGetRequiredConfigValue('   ', 'Missing')).toThrow(ErrorCenterError)
      await expect(
        provider.exposeLoadSdk(() => Promise.reject(new Error('Missing')), '@aws-sdk/client-s3')
      ).rejects.toThrow(ErrorCenterError)

      expect(captured).toEqual([
        { group: CMS_FILE_ERROR_GROUP, code: 'add' },
        { group: CMS_FILE_ERROR_GROUP, code: 'remove' },
        { group: CMS_FILE_ERROR_GROUP, code: 'get' },
        { group: CMS_FILE_ERROR_GROUP, code: 'add' },
        { group: CMS_FILE_ERROR_GROUP, code: 'add' },
        { group: CMS_FILE_ERROR_GROUP, code: 'add' },
        { group: CMS_FILE_ERROR_GROUP, code: 'config' },
        { group: CMS_FILE_ERROR_GROUP, code: 'config' }
      ])
    })
  })

  describe('Multilingual and Unicode inputs', () => {
    it('handles Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji in prefixes, groups, and payloads', async () => {
      const provider = new InMemoryFileProvider({
        prefix: 'файлы/tiếng-Việt',
        publicUrl: 'https://cdn.example.com'
      })

      const text = 'Привет Мир — Học tiếng Việt — 你好 🚀 👨‍👩‍👧‍👦'
      const key = await provider.add(text, 'аватары:Nguyễn:日本語')

      expect(key).toBeDefined()
      expect(key!.startsWith(`файлы/tiếng-Việt/g/${encodeURIComponent('аватары:Nguyễn:日本語')}/`)).toBe(true)
      expect(new TextDecoder().decode(provider.files.get(key!)?.bytes)).toBe(text)
      expect(await provider.get(key!)).toBe(`https://cdn.example.com/${key}`)

      // Unicode UTF-8 percent-encoded data URL
      const encodedDataUrl = `data:text/plain;charset=utf-8,${encodeURIComponent(text)}`
      const dataUrlKey = await provider.add(encodedDataUrl)
      expect(new TextDecoder().decode(provider.files.get(dataUrlKey!)?.bytes)).toBe(text)
    })
  })
})
