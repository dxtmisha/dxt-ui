import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest'

import { CmsFile } from '../CmsFile'

describe('CmsFile', () => {
  afterEach(() => {
    CmsFile.reset()
    vi.restoreAllMocks()
  })

  describe('Default no-op behavior when listeners are omitted', () => {
    it('does nothing and returns empty results when no listeners are configured', async () => {
      const addResult = await CmsFile.add('avatar-content', 'user:avatar')
      const getResult = await CmsFile.get('avatars/1.png', 'user:avatar')
      const removeResult = await CmsFile.remove('avatars/1.png', 'user:avatar')

      expectTypeOf(addResult).toEqualTypeOf<string | undefined>()
      expectTypeOf(getResult).toEqualTypeOf<string | undefined>()
      expectTypeOf(removeResult).toEqualTypeOf<boolean>()

      expect(addResult).toBeUndefined()
      expect(getResult).toBeUndefined()
      expect(removeResult).toBe(false)
    })
  })

  describe('Pluggable external listeners (init, group handling & reset)', () => {
    it('delegates add, get, and remove to registered listeners with normalized optional group', async () => {
      const addListener = vi.fn(async (_file: unknown, group?: string) => (
        group ? `/uploads/${group}/file.png` : '/uploads/file.png'
      ))
      const removeListener = vi.fn(async () => true)
      const getListener = vi.fn((file: unknown, group?: string) => (
        `https://cdn.example.com/${group ?? 'default'}/${String(file)}`
      ))

      const initReturn = CmsFile.init(addListener, removeListener, getListener)
      expect(initReturn).toBe(CmsFile)

      const blob = new Blob(['avatar-bytes'], { type: 'image/png' })
      expect(await CmsFile.add(blob, '  user:avatar  ')).toBe('/uploads/user:avatar/file.png')
      expect(addListener).toHaveBeenCalledWith(blob, 'user:avatar')

      expect(await CmsFile.add(new Uint8Array([1, 2, 3]), '   ')).toBe('/uploads/file.png')
      expect(addListener).toHaveBeenLastCalledWith(expect.any(Uint8Array), undefined)

      expect(await CmsFile.get('avatar.png', 'user:avatar')).toBe('https://cdn.example.com/user:avatar/avatar.png')
      expect(getListener).toHaveBeenCalledWith('avatar.png', 'user:avatar')

      expect(await CmsFile.remove('/uploads/user:avatar/file.png', 'user:avatar')).toBe(true)
      expect(removeListener).toHaveBeenCalledWith('/uploads/user:avatar/file.png', 'user:avatar')

      CmsFile.reset()
      expect(await CmsFile.add(blob, 'user:avatar')).toBeUndefined()
      expect(await CmsFile.get('avatar.png', 'user:avatar')).toBeUndefined()
      expect(await CmsFile.remove('/uploads/user:avatar/file.png')).toBe(false)
    })

    it('supports void/false return values from removeListener and partial listener setup', async () => {
      const voidRemove = vi.fn(() => undefined)
      CmsFile.init(undefined, voidRemove)

      expect(await CmsFile.add('file-data', 'user:avatar')).toBeUndefined()
      expect(await CmsFile.remove('file-id')).toBe(true)

      const falseRemove = vi.fn(async () => false)
      CmsFile.init(undefined, falseRemove)
      expect(await CmsFile.remove('missing-id')).toBe(false)
    })
  })

  describe('Empty input & empty output boundaries', () => {
    it('skips calling listeners when file argument is empty/nullish and normalizes empty return strings to undefined', async () => {
      const addListener = vi.fn(() => '')
      const removeListener = vi.fn(() => true)
      const getListener = vi.fn(() => '')

      CmsFile.init(addListener, removeListener, getListener)

      expect(await CmsFile.add(undefined, 'user:avatar')).toBeUndefined()
      expect(await CmsFile.add(null, 'user:avatar')).toBeUndefined()
      expect(await CmsFile.add('', 'user:avatar')).toBeUndefined()
      expect(await CmsFile.get(undefined)).toBeUndefined()
      expect(await CmsFile.get(null)).toBeUndefined()
      expect(await CmsFile.get('')).toBeUndefined()
      expect(await CmsFile.remove(undefined)).toBe(false)
      expect(await CmsFile.remove(null)).toBe(false)
      expect(await CmsFile.remove('')).toBe(false)

      expect(addListener).not.toHaveBeenCalled()
      expect(removeListener).not.toHaveBeenCalled()
      expect(getListener).not.toHaveBeenCalled()

      expect(await CmsFile.add('valid-payload', 'user:avatar')).toBeUndefined()
      expect(await CmsFile.get('valid-id')).toBeUndefined()
      expect(addListener).toHaveBeenCalledTimes(1)
      expect(getListener).toHaveBeenCalledTimes(1)
    })
  })
})
