import { afterEach, beforeEach, describe, expect, expectTypeOf, it } from 'vitest'
import { ErrorCenter, ErrorCenterError, ErrorCenterThrow } from '@dxtmisha/functional-basic'

import type { CmsProviderBaseOptions } from '../../../types/cmsProviderTypes'
import { CmsProviderAbstract } from '../CmsProviderAbstract'

const TEST_ERROR_GROUP = 'cms-test-provider'
const SECOND_ERROR_GROUP = 'cms-second-provider'

class TestProvider extends CmsProviderAbstract {
  protected readonly errorGroup: string

  constructor(options: CmsProviderBaseOptions = {}, errorGroup: string = TEST_ERROR_GROUP) {
    super(options)
    this.errorGroup = errorGroup
  }

  exposePrefix(): string {
    return this.prefix
  }

  exposeIsNotFoundError(error: unknown): boolean {
    return this.isNotFoundError(error)
  }

  exposeGetBasePrefix(): string {
    return this.getBasePrefix()
  }

  exposeGetRequiredConfigValue(value: unknown, message: string): string {
    return this.getRequiredConfigValue(value, message)
  }

  exposeBuildScopedKey(item: string, group?: string | null): string {
    return this.buildScopedKey(item, group)
  }

  exposeEncodeSegment(segment: string): string {
    return this.encodeSegment(segment)
  }

  exposeHandleError(code: string, error: unknown): never {
    return this.handleError(code, error)
  }

  exposeLoadSdk<TModule>(
    importer: () => Promise<TModule>,
    packageName: string
  ): Promise<TModule> {
    return this.loadSdk(importer, packageName)
  }

  exposeNormalizePrefix(prefix?: unknown): string {
    return this.normalizePrefix(prefix)
  }
}

describe('CmsProviderAbstract', () => {
  beforeEach(() => {
    ErrorCenter.addList([
      {
        group: TEST_ERROR_GROUP,
        code: 'config',
        label: 'Test provider configuration error',
        message: 'Invalid test provider configuration.'
      },
      {
        group: TEST_ERROR_GROUP,
        code: 'operation',
        label: 'Test provider operation error',
        message: 'Test provider operation failed.'
      },
      {
        group: SECOND_ERROR_GROUP,
        code: 'config',
        label: 'Second provider configuration error',
        message: 'Invalid second provider configuration.'
      }
    ])
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  describe('Standard functional requirements (Happy path & Usage scenarios)', () => {
    it('normalizes prefix on construction, formats base prefix, and isolates provider instances', () => {
      const options: CmsProviderBaseOptions = { prefix: ' /cms//media/./../uploads/ ' }
      const primary = new TestProvider(options)
      const secondary = new TestProvider({ prefix: 'tenant-b/assets' }, SECOND_ERROR_GROUP)
      const plain = new TestProvider()

      expectTypeOf(primary).toExtend<CmsProviderAbstract>()
      expect(primary.exposePrefix()).toBe('cms/media/uploads')
      expect(primary.exposeGetBasePrefix()).toBe('cms/media/uploads/')

      expect(secondary.exposePrefix()).toBe('tenant-b/assets')
      expect(secondary.exposeGetBasePrefix()).toBe('tenant-b/assets/')

      expect(plain.exposePrefix()).toBe('')
      expect(plain.exposeGetBasePrefix()).toBe('')
    })

    it('builds scoped keys under root/ or g/<group>/ with optional prefix', () => {
      const prefixed = new TestProvider({ prefix: 'cms/app' })
      const plain = new TestProvider()

      expect(prefixed.exposeBuildScopedKey('avatar.png')).toBe('cms/app/root/avatar.png')
      expect(prefixed.exposeBuildScopedKey('avatar.png', 'user:avatar')).toBe('cms/app/g/user%3Aavatar/avatar.png')
      expect(plain.exposeBuildScopedKey('item.json')).toBe('root/item.json')
      expect(plain.exposeBuildScopedKey('item.json', 'auth:rate-limit')).toBe('g/auth%3Arate-limit/item.json')
    })

    it('validates and trims required string configuration values and loads optional SDK modules', async () => {
      const provider = new TestProvider()
      const fakeModule = { client: 'ready' }

      expect(provider.exposeGetRequiredConfigValue('  my-bucket  ', 'Bucket is required.')).toBe('my-bucket')
      await expect(provider.exposeLoadSdk(async () => fakeModule, '@example/sdk')).resolves.toBe(fakeModule)
    })
  })

  describe('Empty, whitespace-only, nullish, and permissive inputs', () => {
    it('normalizes empty, whitespace-only, nullish, and non-string prefixes to empty string', () => {
      const provider = new TestProvider({ prefix: '///./..///' })

      expect(provider.exposePrefix()).toBe('')
      expect(provider.exposeGetBasePrefix()).toBe('')

      for (const emptyInput of [undefined, null, '', '   ', '\t\n', '///', '  /  /  ', 0, false, 123, {}]) {
        expect(provider.exposeNormalizePrefix(emptyInput)).toBe('')
      }
    })

    it('falls back to root/ in buildScopedKey when group is omitted, null, or empty string', () => {
      const provider = new TestProvider({ prefix: 'cms' })

      expect(provider.exposeBuildScopedKey('file.bin', undefined)).toBe('cms/root/file.bin')
      expect(provider.exposeBuildScopedKey('file.bin', null)).toBe('cms/root/file.bin')
      expect(provider.exposeBuildScopedKey('file.bin', '')).toBe('cms/root/file.bin')
    })

    it('rejects empty, whitespace-only, falsy, and non-string required config values', () => {
      const provider = new TestProvider()
      const captured: Array<{ group?: string, code: string, message?: string }> = []

      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code, message: cause.message })
      })

      for (const invalidValue of ['', '   ', '\t\n', undefined, null, 0, false, 123, {}]) {
        expect(() => provider.exposeGetRequiredConfigValue(invalidValue, 'Bucket is required.')).toThrow(ErrorCenterError)
      }

      expect(captured).toHaveLength(9)
      expect(captured.every(item => (
        item.group === TEST_ERROR_GROUP
        && item.code === 'config'
        && item.message === 'Bucket is required.'
      ))).toBe(true)
    })
  })

  describe('Security boundaries, path traversal protection, and ErrorCenter routing', () => {
    it('strips POSIX/Windows traversal segments and NUL bytes from prefixes', () => {
      const provider = new TestProvider()

      expect(provider.exposeNormalizePrefix('\\cms\\..\\media\\.\\uploads\\')).toBe('cms/media/uploads')
      expect(provider.exposeNormalizePrefix('cms/bad\0segment/safe')).toBe('cms/safe')
      expect(provider.exposeNormalizePrefix('..\\..\\secret\\..')).toBe('secret')
    })

    it('encodes path segments safely without dot-segment collisions', () => {
      const provider = new TestProvider()

      expect(provider.exposeEncodeSegment('.')).toBe('%2E')
      expect(provider.exposeEncodeSegment('..')).toBe('%2E%2E')
      expect(provider.exposeEncodeSegment('%2E')).toBe('%252E')
      expect(provider.exposeEncodeSegment('%2E%2E')).toBe('%252E%252E')
      expect(provider.exposeEncodeSegment('a/b c')).toBe('a%2Fb%20c')
      expect(provider.exposeBuildScopedKey('item.json', '..')).toBe('g/%2E%2E/item.json')
      expect(provider.exposeBuildScopedKey('item.json', '%2E%2E')).toBe('g/%252E%252E/item.json')
    })

    it('recognizes standard HTTP 404, S3/R2, and GCS not-found error shapes and rejects non-404 values', () => {
      const provider = new TestProvider()
      const s3Error = Object.assign(new Error('Missing'), { name: 'NoSuchKey' })
      const gcsError = Object.assign(new Error('Missing'), { code: 404 })

      expect(provider.exposeIsNotFoundError({ status: 404 })).toBe(true)
      expect(provider.exposeIsNotFoundError({ statusCode: 404 })).toBe(true)
      expect(provider.exposeIsNotFoundError({ code: 404 })).toBe(true)
      expect(provider.exposeIsNotFoundError({ code: 'NoSuchKey' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ code: 'NotFound' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ name: 'NoSuchKey' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ name: 'NotFound' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ name: 'NotFoundError' })).toBe(true)
      expect(provider.exposeIsNotFoundError({ $metadata: { httpStatusCode: 404 } })).toBe(true)
      expect(provider.exposeIsNotFoundError(s3Error)).toBe(true)
      expect(provider.exposeIsNotFoundError(gcsError)).toBe(true)

      expect(provider.exposeIsNotFoundError(null)).toBe(false)
      expect(provider.exposeIsNotFoundError(undefined)).toBe(false)
      expect(provider.exposeIsNotFoundError('NotFound')).toBe(false)
      expect(provider.exposeIsNotFoundError(404)).toBe(false)
      expect(provider.exposeIsNotFoundError([404])).toBe(false)
      expect(provider.exposeIsNotFoundError({ status: 500 })).toBe(false)
      expect(provider.exposeIsNotFoundError({ $metadata: { httpStatusCode: 403 } })).toBe(false)
      expect(provider.exposeIsNotFoundError({ $metadata: null })).toBe(false)
      expect(provider.exposeIsNotFoundError(new Error('Network failure'))).toBe(false)
    })

    it('routes missing SDK import failures and operational errors through ErrorCenterThrow with subclass errorGroup', async () => {
      const provider = new TestProvider()
      const secondProvider = new TestProvider({}, SECOND_ERROR_GROUP)
      const captured: Array<{ group?: string, code: string, message?: string }> = []

      ErrorCenter.addCallback((cause) => {
        captured.push({ group: cause.group, code: cause.code, message: cause.message })
      })

      await expect(
        provider.exposeLoadSdk(async () => {
          throw new Error('Cannot find package')
        }, '@example/missing-sdk')
      ).rejects.toThrow(ErrorCenterError)

      expect(() => provider.exposeHandleError('operation', new Error('Boom'))).toThrow(ErrorCenterError)
      expect(() => secondProvider.exposeGetRequiredConfigValue('', 'Missing key')).toThrow(ErrorCenterError)

      // Existing ErrorCenterError passed to handleError is rethrown without duplicate wrapping
      let existingError: unknown
      try {
        ErrorCenterThrow.on({ group: TEST_ERROR_GROUP, code: 'config', message: 'Original cause' })
      } catch (error) {
        existingError = error
      }

      expect(() => provider.exposeHandleError('operation', existingError)).toThrow(existingError as Error)

      expect(captured).toHaveLength(4)
      expect(captured[0]?.group).toBe(TEST_ERROR_GROUP)
      expect(captured[0]?.code).toBe('config')
      expect(captured[0]?.message).toContain('@example/missing-sdk')
      expect(captured[1]).toMatchObject({ group: TEST_ERROR_GROUP, code: 'operation' })
      expect(captured[2]).toMatchObject({ group: SECOND_ERROR_GROUP, code: 'config' })
      expect(captured[3]).toMatchObject({ group: TEST_ERROR_GROUP, code: 'config', message: 'Original cause' })
    })
  })

  describe('Multilingual and Unicode inputs', () => {
    it('handles Cyrillic, Vietnamese diacritics, CJK, and multi-byte Emoji in prefixes, groups, and segments', () => {
      const provider = new TestProvider({ prefix: 'данные/tiếng-Việt/日本語/🚀' })

      expect(provider.exposePrefix()).toBe('данные/tiếng-Việt/日本語/🚀')
      expect(provider.exposeGetBasePrefix()).toBe('данные/tiếng-Việt/日本語/🚀/')
      expect(provider.exposeEncodeSegment('Привет/Nguyễn/你好/🔥')).toBe(encodeURIComponent('Привет/Nguyễn/你好/🔥'))
      expect(provider.exposeBuildScopedKey('file.png', 'группа:tiếng Việt:👨‍👩‍👧‍👦')).toBe(
        `данные/tiếng-Việt/日本語/🚀/g/${encodeURIComponent('группа:tiếng Việt:👨‍👩‍👧‍👦')}/file.png`
      )
    })
  })
})
